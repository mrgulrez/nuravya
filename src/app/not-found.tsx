import Link from "next/link"
import { PageIntro } from "@/components/site/page-intro"
import { Button } from "@/components/ui/button"

export default function NotFound() {
    return (
        <main className="flex flex-1 flex-col">
            <PageIntro className="flex-1" title="There's nothing here." description="This page may have moved, or the link has a typo.">
                <Button asChild size="lg"><Link href="/">Go to the home page</Link></Button>
                <Button asChild size="lg" variant="outline"><Link href="/contact">Tell us what&apos;s broken</Link></Button>
            </PageIntro>
        </main>
    )
}
