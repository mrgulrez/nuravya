import Image from "next/image"
import Link from "next/link"
import { WEARABLE } from "../content"
import { DeviceViewer } from "../interactive/device-viewer"
import { NotifyForm } from "../interactive/notify-form"
import { Container } from "../ui/container"
import { Heading } from "../ui/heading"

export function Wearable() {
    return (
        <section id="wearable" className="wearable scroll-mt-20 overflow-hidden pb-24 pt-20 text-night md:pb-32 md:pt-28">
            <Container>
                <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <Heading className="max-w-[12ch] md:text-[clamp(2.75rem,5.6vw,5rem)]">{WEARABLE.title}</Heading>
                        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-night/85 md:text-xl">{WEARABLE.description}</p>
                    </div>
                    <div>
                        <p className="mb-6 max-w-[46ch] font-medium text-amber-700">{WEARABLE.status}</p>
                        <NotifyForm />
                    </div>
                </div>

                <figure className="mt-14 md:mt-20">
                    <Image src="/images/pendant/desk.jpg" alt={WEARABLE.photos.desk} width={1680} height={1050} sizes="(min-width: 1280px) 1200px, 100vw" className="w-full rounded-3xl" />
                    <figcaption className="mt-3 text-night/80">{WEARABLE.photos.caption}</figcaption>
                </figure>

                <div className="mt-12"><DeviceViewer /></div>

                <div className="mt-16 grid gap-5 md:grid-cols-2">
                    <Image src="/images/pendant/night.jpg" alt={WEARABLE.photos.night} width={1680} height={1050} sizes="(min-width: 768px) 50vw, 100vw" className="w-full rounded-3xl" />
                    <Image src="/images/pendant/close.jpg" alt={WEARABLE.photos.close} width={1680} height={1050} sizes="(min-width: 768px) 50vw, 100vw" className="w-full rounded-3xl" />
                </div>

                <h3 className="landing-display mt-20 max-w-[20ch] text-3xl md:text-4xl">{WEARABLE.waysTitle}</h3>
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
    )
}
