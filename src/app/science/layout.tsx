import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works | Nuravya AI",
  description: "What happens when you talk to Nuravya, what it can't do, and where to turn when you need a person.",
};

export default function ScienceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
