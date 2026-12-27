import Link from "next/link"
import { FullPhoto } from "@/components/site/full-photo"
import { WEARABLE } from "../content"
import { DeviceViewer } from "../interactive/device-viewer"
import { NotifyForm } from "../interactive/notify-form"
import { Container } from "../ui/container"

export function Wearable() {
    return (
        <div id="wearable" className="wearable scroll-mt-0 text-night">
            <FullPhoto product src="/images/pendant/desk.jpg" alt={WEARABLE.photos.desk.alt} title={WEARABLE.title} text={WEARABLE.description} focus="object-[42%_50%]">
                <p className="mt-4 max-w-[46ch] lg:max-w-[34ch]">{WEARABLE.photos.caption}</p>
            </FullPhoto>

            <section aria-label="The pendant up close" className="overflow-hidden py-20 md:py-28">
                <Container>
                    <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
                        <p className="max-w-[46ch] text-lg font-medium text-amber-700">{WEARABLE.status}</p>
                        <NotifyForm />
                    </div>
                    <div className="mt-10"><DeviceViewer /></div>
                </Container>
            </section>

            <FullPhoto product src="/images/pendant/night.jpg" {...WEARABLE.photos.night} focus="object-[53%_50%]" />
            <FullPhoto product src="/images/pendant/close.jpg" {...WEARABLE.photos.close} />

            <section className="py-20 md:py-28">
            <Container>
                <h3 className="landing-display max-w-[20ch] text-3xl md:text-4xl">{WEARABLE.waysTitle}</h3>
                <ul className="mt-8 grid gap-x-14 md:grid-cols-3">
                    {WEARABLE.ways.map((way) => (
                        <li key={way.title} className="border-t border-night/15 py-6">
                            <h4 className="text-xl font-semibold">{way.title}</h4>
                            <p className="mt-2 max-w-[38ch] leading-relaxed text-night/80">{way.text}</p>
                            {way.link && (
                                <Link href={way.link.href} className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                                    {way.link.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            </Container>
            </section>
        </div>
    )
}
