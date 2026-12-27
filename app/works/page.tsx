import type { Metadata } from "next"
import WorksPage from "@/components/moonlight/WorksPage"

export const metadata: Metadata = {
  title: "Works | Allename Anthony",
  description: "Products I've built as a frontend engineer: BuildPanda, Alcarza, AfriStakes, Billboxx and more.",
}

export default function Works() {
  return <WorksPage />
}
