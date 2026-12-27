"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Heading } from "@/components/landing/ui/heading";
import { Block, PublicPage } from "@/components/site/public-page";
import { Container } from "@/components/landing/ui/container";
import { PlanCards } from "@/components/site/plan-cards";
import { PlanFinder } from "@/components/site/plan-finder";
import { useCheckout } from "@/components/site/use-checkout";
import { Button } from "@/components/ui/button";
import { StatusModal } from "@/components/ui/success-modal";
import { type Plan } from "@/lib/site.config";

const QUESTIONS = [
  { q: "Which currency am I charged in?", a: "Indian rupees. If your card is in another currency, your bank sets the exchange rate." },
  { q: "What happens if I cancel?", a: "Your plan stops renewing and stays active until the end of the period you've paid for. Then you move to Free." },
  { q: "What if I run out?", a: "Calls or messages pause until the 1st of next month. We never charge extra." },
  { q: "How do I pay?", a: "Through Razorpay's secure checkout. We never see or store your full card number." },
];

export default function PricingPage() {
  const { user, nuravyaUser } = useAuth();
  const { loading, notice, clearNotice, subscribe } = useCheckout();
  const currentPlan = user ? nuravyaUser?.plan ?? "free" : null;

  const actionLabel = (plan: Plan) => {
    if (loading === plan.id) return "Opening checkout...";
    if (currentPlan === plan.id) return "Your current plan";
    return plan.id === "free" ? "Start a free chat" : plan.cta.label;
  };

  const action = (plan: Plan) => (
    <Button size="lg" variant={plan.highlight ? "white" : "default"} className="w-full" disabled={loading !== null || currentPlan === plan.id} onClick={() => subscribe(plan.id)}>
      {actionLabel(plan)}
    </Button>
  );

  return (
    <PublicPage
      hero={
        <section className="bg-peach pb-20 pt-14 text-night md:pb-28 md:pt-40">
          <Container>
            <div className="mb-12 grid items-end gap-x-16 gap-y-5 md:mb-16 lg:grid-cols-[1.5fr_1fr]">
              <Heading as="h1" className="max-w-[16ch] md:text-[clamp(2.8rem,5.4vw,4.75rem)]">Chat for free. Pay when you want to talk.</Heading>
              <p className="max-w-[42ch] text-lg leading-relaxed md:text-xl">Core and Pro add voice calls and more messages. Prices are in rupees, billed monthly.</p>
            </div>
            <PlanCards current={currentPlan} action={action} />
          </Container>
        </section>
      }
    >
      <Block className="bg-[#DCE6F8]"><PlanFinder action={action} /></Block>

      <Block>
        <Heading className="max-w-[16ch]">Before you pay.</Heading>
        <dl className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
          {QUESTIONS.map((item) => (
            <div key={item.q}>
              <dt className="text-2xl font-semibold">{item.q}</dt>
              <dd className="mt-3 max-w-[48ch] text-lg leading-relaxed text-night/80">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <StatusModal isOpen={notice !== null} onClose={clearNotice} title={notice?.title ?? ""} message={notice?.message ?? ""} variant={notice?.variant} />
    </PublicPage>
  );
}
