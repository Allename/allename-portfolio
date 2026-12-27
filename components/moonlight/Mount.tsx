"use client"

import { useEffect } from "react"
import { withMoonlight } from "@/lib/moonlight"

export default function Mount({ kind }: { kind: "hero" | "iris" }) {
  useEffect(
    () =>
      withMoonlight((api) => {
        const el = document.querySelector(kind === "hero" ? ".hero" : ".work")
        if (!el) return
        return kind === "hero" ? api.mountHero(el) : api.mountIris(el)
      }),
    [kind],
  )

  return null
}
