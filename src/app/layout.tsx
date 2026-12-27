import type { Metadata } from "next";
import { landingFont } from "@/components/landing/font";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { CapacitorManager } from "@/components/layout/capacitor-manager";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nuravya.com"),
  title: "Nuravya AI — A Calmer Place to Think and Feel Heard",
  description: "A voice-first AI companion for reflection, planning, and everyday conversation, with account-scoped memory and clear privacy boundaries.",
  keywords: ["AI companion", "voice AI", "reflection", "planning", "daily check-ins", "private AI", "AI memory"],
  authors: [{ name: "Gulrez Alam" }],
  creator: "Gulrez Alam",
  publisher: "Nuravya AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Nuravya AI — A Calmer Place to Think and Feel Heard",
    description: "Reflection, planning, and everyday conversation with account-scoped memory and clear privacy boundaries.",
    url: "https://nuravya.com",
    siteName: "Nuravya AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuravya AI — A Calmer Place to Think and Feel Heard",
    description: "A voice-first AI companion for reflection, planning, and everyday conversation.",
    creator: "@nuravyaai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
};

import { AuthProvider } from "@/components/auth/auth-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={landingFont.variable} suppressHydrationWarning>
      <body
        className={cn(
          "font-sans antialiased bg-day text-night relative"
        )}
      >
        <AuthProvider>
          <CapacitorManager />
          <Navbar />
          {/* Status bar blur overlay for mobile notch/battery visibility */}
          <div className="status-bar-overlay md:hidden"></div>

          {/* Main content wrapper */}
          <div className="pb-24 md:pb-0">
            <PageWrapper>
              {children}
            </PageWrapper>
          </div>
          <BottomNav />
        </AuthProvider>
      </body>
    </html>
  );
}
