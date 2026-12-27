import type { Metadata } from "next";
import { landingFont } from "@/components/landing/font";
import "@/components/landing/landing.css";
import { Characters } from "@/components/landing/sections/characters";
import { Closing } from "@/components/landing/sections/closing";
import { Hero } from "@/components/landing/sections/hero";
import { Manifesto } from "@/components/landing/sections/manifesto";
import { Memory } from "@/components/landing/sections/memory";
import { Moments } from "@/components/landing/sections/moments";
import { OwnVoice } from "@/components/landing/sections/own-voice";
import { Plans } from "@/components/landing/sections/plans";
import { Privacy } from "@/components/landing/sections/privacy";
import { Questions } from "@/components/landing/sections/questions";
import { Studio } from "@/components/landing/sections/studio";
import { Wearable } from "@/components/landing/sections/wearable";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <main className={cn(landingFont.variable, "landing")}>
        <Hero />
        <Manifesto />
        <Memory />
        <Characters />
        <Studio />
        <OwnVoice />
        <Moments />
        <Wearable />
        <Privacy />
        <Plans />
        <Questions />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
