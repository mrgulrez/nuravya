import { FullPhoto } from "@/components/site/full-photo"
import { MANIFESTO } from "../content"

export function Manifesto() {
    return <FullPhoto src="/images/city/mumbai-night.jpg" alt="Mumbai at night from above, its streets and windows lit" title={MANIFESTO.title} text={MANIFESTO.text} />
}
