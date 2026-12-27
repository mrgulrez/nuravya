import { Mona_Sans } from "next/font/google"

/** One family for the whole page. The width axis gives headings their own voice. */
export const landingFont = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-landing" })
