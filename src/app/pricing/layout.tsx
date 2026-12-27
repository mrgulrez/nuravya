import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Nuravya AI",
  description: "Text chat is free. Core and Pro add live voice calls. Compare plans and see what you are billed.",
};

export default function PricingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
