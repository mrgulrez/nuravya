import Link from "next/link"
import { PlanCards } from "@/components/site/plan-cards"
import { Button } from "@/components/ui/button"
import { PLANS_COPY } from "../content"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Plans() {
    return (
        <section id="pricing" className="scroll-mt-20 py-24 md:py-32">
            <Container>
                <Heading className="max-w-[20ch]">{PLANS_COPY.title}</Heading>
                <div className="mt-14">
                    <PlanCards action={(plan) => (
                        <Button asChild size="lg" variant={plan.highlight ? "white" : "default"} className="w-full">
                            <Link href={plan.cta.href}>{plan.cta.label}</Link>
                        </Button>
                    )} />
                </div>
                <Link href={PLANS_COPY.link.href} className="mt-8 inline-flex min-h-11 items-center font-semibold text-night underline underline-offset-4">
                    {PLANS_COPY.link.label}
                </Link>
            </Container>
        </section>
    )
}
