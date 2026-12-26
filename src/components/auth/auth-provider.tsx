"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
    onAuthStateChanged,
    signInWithPopup,
    signOut,
    User,
    signInWithCredential,
    GoogleAuthProvider,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import { PushNotifications } from '@capacitor/push-notifications';
import { apiFetch, apiPost, REVIEWER_SESSION_KEY } from "@/lib/api";

interface NuravyaUser {
    id: string;
    email: string;
    display_name: string | null;
    photo_url: string | null;
    plan: string;
    created_at: string;
    is_admin?: boolean;
    plan_started_at?: string | null;
    selected_character_id?: string | null;
}

/** The part of a signed-in identity the UI uses. Play reviewers have no Firebase user. */
export type SessionUser = Pick<User, "uid" | "email" | "displayName" | "photoURL">;

interface AuthContextType {
    user: SessionUser | null;
    nuravyaUser: NuravyaUser | null;
    loading: boolean;
    loginWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
    startReviewerSession: (token: string) => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<SessionUser | null>(null);
    const [nuravyaUser, setNuravyaUser] = useState<NuravyaUser | null>(null);
    const [loading, setLoading] = useState(true);

    // Sync with backend whenever Firebase user changes
    const syncWithBackend = async (): Promise<NuravyaUser | null> => {
        try {
            const res = await apiFetch("/api/users/sync", {
                method: "POST",
                body: JSON.stringify({}),
            });

            if (res.ok) {
                const data: NuravyaUser = await res.json();
                setNuravyaUser(data);
                return data;
            }
            console.warn("Backend user sync returned:", res.status);
        } catch (err) {
            console.warn("Backend user sync failed (backend might be offline):", err);
        }
        return null;
    };

    /** Restore a Play reviewer from their stored token, if there is a valid one. */
    const restoreReviewerSession = async (): Promise<boolean> => {
        if (!sessionStorage.getItem(REVIEWER_SESSION_KEY)) return false;
        const profile = await syncWithBackend();
        if (!profile) return false;
        setUser({
            uid: profile.id,
            email: profile.email,
            displayName: profile.display_name,
            photoURL: profile.photo_url,
        });
        return true;
    };

    const startReviewerSession = async (token: string) => {
        sessionStorage.setItem(REVIEWER_SESSION_KEY, token);
        if (!(await restoreReviewerSession())) {
            sessionStorage.removeItem(REVIEWER_SESSION_KEY);
            throw new Error("Reviewer session could not be started");
        }
    };

    const refreshProfile = async () => {
        if (user) {
            await syncWithBackend();
        }
    };

    const initializePushNotifications = async () => {
        if (!Capacitor.isNativePlatform()) return;

        try {
            // Request permissions if not granted
            let permStatus = await PushNotifications.checkPermissions();
            if (permStatus.receive === 'prompt') {
                permStatus = await PushNotifications.requestPermissions();
            }

            if (permStatus.receive !== 'granted') {
                console.warn("User denied push notifications");
                return;
            }

            // Register with Apple / Google to receive a token
            await PushNotifications.register();

            // Handle registration (token generation)
            await PushNotifications.addListener('registration', async (token) => {
                console.log("FCM registration succeeded");
                try {
                    await apiPost("/api/notifications/fcm-token", { token: token.value });
                } catch (e) {
                    console.error("Failed to sync FCM token with backend:", e);
                }
            });

            // Handle errors
            await PushNotifications.addListener('registrationError', (error) => {
                console.error("FCM Registration error:", error.error);
            });

            // Handle received notifications
            await PushNotifications.addListener('pushNotificationReceived', (notification) => {
                console.log("Push received:", notification);
                // Optional: Show local toast or reload data
            });

            // Handle tapping a notification
            await PushNotifications.addListener('pushNotificationActionPerformed', (action) => {
                console.log("Push action performed:", action);
                // Handle navigation based on action.notification.data
            });

        } catch (e) {
            console.error("Failed to init push notifications:", e);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                sessionStorage.removeItem(REVIEWER_SESSION_KEY);
                setUser(user);
                await syncWithBackend();
                await initializePushNotifications();
            } else if (!(await restoreReviewerSession())) {
                setUser(null);
                setNuravyaUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
        // Subscribe once; the handlers only use state setters and storage.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loginWithGoogle = async () => {
        try {
            if (Capacitor.isNativePlatform()) {
                console.log("Using Native Capacitor Firebase Auth");
                // Trigger Native Google Sign In popup (Android/iOS)
                const result = await FirebaseAuthentication.signInWithGoogle();

                if (result.credential?.idToken) {
                    // Send the native token to the Web SDK to link the session
                    const credential = GoogleAuthProvider.credential(result.credential.idToken);
                    await signInWithCredential(auth, credential);
                }
            } else {
                console.log("Using Web Firebase Auth");
                // Intercept window.open to force perfect centering of the Google Auth popup
                const originalOpen = window.open;
                window.open = function (url?: string | URL, target?: string, features?: string) {
                    void features;
                    const width = 500;
                    const height = 600;

                    // Handle multi-monitors to open on the active screen
                    const systemLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX;
                    const systemTop = window.screenTop !== undefined ? window.screenTop : window.screenY;

                    const clientWidth = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
                    const clientHeight = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;

                    const left = systemLeft + (clientWidth - width) / 2;
                    const top = systemTop + (clientHeight - height) / 2;

                    // Override the features string provided by Firebase
                    const centeredFeatures = `width=${width},height=${height},top=${top},left=${left},status=yes,scrollbars=yes`;
                    return originalOpen.call(window, url, target, centeredFeatures);
                };

                try {
                    // Standard Web Popup Flow for desktop browsers
                    await signInWithPopup(auth, googleProvider);
                } finally {
                    // Always restore the original window.open, even if the popup fails or is closed
                    window.open = originalOpen;
                }
            }

            // After successful auth, sync user is handled by onAuthStateChanged
        } catch (error: any) {
            console.error("Login failed:", error);
            alert(`Login Failed: ${error?.message || "Something went wrong"}`);
            throw error;
        }
    };

    const logout = async () => {
        try {
            if (Capacitor.isNativePlatform()) {
                await FirebaseAuthentication.signOut();
            }
            sessionStorage.removeItem(REVIEWER_SESSION_KEY);
            await signOut(auth);
            setUser(null);
            setNuravyaUser(null);
        } catch (error) {
            console.error("Logout failed:", error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, nuravyaUser, loading, loginWithGoogle, logout, startReviewerSession, refreshProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
