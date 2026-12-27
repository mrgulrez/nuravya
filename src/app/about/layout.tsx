import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Nuravya AI",
  description: "Why Nuravya exists: people need to be heard. Meet the idea and the person behind it.",
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
