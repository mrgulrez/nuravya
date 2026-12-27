"use client";

import { usePathname } from "next/navigation";
import { isPublicPage } from "@/lib/site-routes";
import { cn } from "@/lib/utils";

export function PageWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isFullBleed = isPublicPage(pathname) || pathname?.startsWith('/chat') || pathname?.startsWith('/admin');

    return (
        <div className={cn(
            "flex-grow flex flex-col min-h-screen",
            !isFullBleed && "pt-6 md:pt-20"
        )}>
            {children}
        </div>
    );
}
