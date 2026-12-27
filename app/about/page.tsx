import type { Metadata } from "next"
import AboutPage from "@/components/moonlight/AboutPage"

export const metadata: Metadata = {
  title: "About | Allename Anthony",
  description: "A frontend engineer in Lagos who studied Building before building software.",
}

export default function About() {
  return <AboutPage />
}
