import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Nuravya AI",
  description: "Send Nuravya a question, an idea or a bug report.",
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
