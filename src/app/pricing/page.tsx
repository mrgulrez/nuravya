"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Heading } from "@/components/landing/ui/heading";
import { Block, PublicPage } from "@/components/site/public-page";
import { PlanCards } from "@/components/site/plan-cards";
import { useCheckout } from "@/components/site/use-checkout";
import { Button } from "@/components/ui/button";
import { StatusModal } from "@/components/ui/success-modal";
import { PLANS, type Plan } from "@/lib/site.config";

const COMPARE: readonly { label: string; value: (plan: Plan) => string }[] = [
  { label: "Text messages a month", value: (plan) => plan.textMessages.toLocaleString("en-IN") },
  { label: "Voice minutes a month", value: (plan) => (plan.voiceMinutes ? String(plan.voiceMinutes) : "None") },
  { label: "Goals, reminders and journal", value: () => "Yes" },
  { label: "Mood insights", value: (plan) => (plan.id === "free" ? "No" : "Yes") },
  { label: "Ready-made voices", value: (plan) => ({ free: "2", core: "5", pro: "6" })[plan.id] },
  { label: "Create a voice from a clip", value: (plan) => (plan.id === "free" ? "No" : "Yes") },
];

const QUESTIONS = [
  { q: "Which currency am I charged in?", a: "Indian rupees. If your card is in another currency, your bank sets the exchange rate." },
  { q: "What happens if I cancel?", a: "Your plan stops renewing and stays active until the end of the period you've paid for. Then you move to Free." },
  { q: "What if I run out of voice minutes?", a: "Calls pause until next month. You can keep chatting by text." },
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

  return (
    <PublicPage
      title="Chat for free. Pay when you want to talk."
      description="Every plan includes text chat, goals and a journal. Core and Pro add live voice calls and more room."
    >
      <Block>
        <PlanCards
          current={currentPlan}
          action={(plan) => (
            <Button
              size="lg"
              variant={plan.highlight ? "white" : "default"}
              className="w-full"
              disabled={loading !== null || currentPlan === plan.id}
              onClick={() => subscribe(plan.id)}
            >
              {actionLabel(plan)}
            </Button>
          )}
        />
      </Block>

      <Block className="bg-[#DCE6F8]">
        <Heading className="max-w-[16ch]">Side by side.</Heading>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-lg">
            <thead>
              <tr>
                <th scope="col" className="pb-5"><span className="sr-only">What you get</span></th>
                {PLANS.map((plan) => <th key={plan.id} scope="col" className="pb-5 font-semibold">{plan.shortName}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((row) => (
                <tr key={row.label} className="border-t border-hour/25">
                  <th scope="row" className="py-5 pr-6 font-normal text-night/80">{row.label}</th>
                  {PLANS.map((plan) => <td key={plan.id} className="py-5 pr-4 font-semibold">{row.value(plan)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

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
