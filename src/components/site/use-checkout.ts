"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { apiPost } from "@/lib/api";
import { BRAND } from "@/lib/site.config";

type RazorpayResponse = {
  razorpay_payment_id: string;
  razorpay_subscription_id: string;
  razorpay_signature: string;
};

type RazorpayInstance = {
  open: () => void;
  on: (event: "payment.failed", handler: () => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

let razorpayLoader: Promise<void> | null = null;

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  if (razorpayLoader) return razorpayLoader;

  razorpayLoader = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    const script = existing ?? document.createElement("script");

    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => {
      script.remove();
      razorpayLoader = null;
      reject(new Error("Payment gateway could not be loaded"));
    }, { once: true });

    if (!existing) {
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  });

  return razorpayLoader;
}

function paymentErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (message.includes("503")) {
    return "This plan is temporarily unavailable. Please try again shortly.";
  }
  if (message.includes("401")) {
    return "Your sign-in session expired. Please sign in again and retry.";
  }
  if (message.includes("gateway could not be loaded")) {
    return "The secure payment window could not load. Check your connection and try again.";
  }
  return "We couldn't start the secure checkout. No payment was taken—please try again.";
}

/** Signs the visitor in if needed, then runs Razorpay checkout for a plan. */
export function useCheckout() {
  const { user, loginWithGoogle, refreshProfile } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    title: string;
    message: string;
    variant: "success" | "error";
  } | null>(null);

  // Load Razorpay script
  useEffect(() => {
    void loadRazorpay().catch(() => undefined);
  }, []);

  const handleSubscribe = async (plan: string) => {
    if (plan === "free") {
      router.push("/chat");
      return;
    }

    // Require login first
    if (!user) {
      try {
        await loginWithGoogle();
        setNotice({
          title: "You're signed in",
          message: "Choose your plan once more to open the secure checkout.",
          variant: "success",
        });
      } catch (error) {
        console.error("Sign-in before checkout failed:", error);
        setNotice({
          title: "Sign-in didn't complete",
          message: "Please finish signing in, then select your plan again.",
          variant: "error",
        });
        return;
      }
      return;
    }

    setLoading(plan);

    try {
      await loadRazorpay();

      // Create subscription via backend
      const data = await apiPost<{
        subscription_id: string;
        razorpay_key_id: string;
        plan: string;
        amount: number;
        currency: string;
        name: string;
      }>("/api/payments/create-subscription", { plan });

      if (!window.Razorpay) throw new Error("Payment gateway could not be loaded");

      // Open Razorpay Checkout
      const options = {
        key: data.razorpay_key_id,
        subscription_id: data.subscription_id,
        name: BRAND.name,
        description: data.name,
        image: "/icon.png",
        handler: async function (response: RazorpayResponse) {
          // Verify payment on backend
          try {
            const result = await apiPost<{ status: string; plan: string; message: string }>(
              "/api/payments/verify",
              {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_subscription_id: response.razorpay_subscription_id,
                razorpay_signature: response.razorpay_signature,
              }
            );

            if (result.status === "success") {
              await refreshProfile();
              router.push("/profile");
            }
          } catch (err) {
            console.error("Payment verification failed:", err);
            setNotice({
              title: "Payment needs verification",
              message: "Your payment response could not be verified yet. Please contact support before retrying.",
              variant: "error",
            });
          }
        },
        prefill: {
          email: user?.email || "",
          name: user?.displayName || "",
        },
        theme: {
          color: "#0F1D47",
        },
        modal: {
          ondismiss: () => setLoading(null),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        setLoading(null);
        setNotice({
          title: "Payment wasn't completed",
          message: "No subscription was activated. You can safely retry when you're ready.",
          variant: "error",
        });
      });
      rzp.open();
    } catch (err) {
      console.error("Subscription creation failed:", err);
      setNotice({
        title: "Checkout unavailable",
        message: paymentErrorMessage(err),
        variant: "error",
      });
    } finally {
      setLoading(null);
    }
  };

  return { loading, notice, clearNotice: () => setNotice(null), subscribe: handleSubscribe };
}
