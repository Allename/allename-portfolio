"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { withMoonlight } from "@/lib/moonlight"

const legacy: Record<string, string> = { "#works": "/works", "#about": "/about" }

export default function Boot() {
  const router = useRouter()

  useEffect(() => {
    const target = legacy[location.hash]
    if (target) router.replace(target)
  }, [router])

  useEffect(
    () =>
      withMoonlight((api) => {
        const snd = document.querySelector(".snd")
        const eye = document.querySelector(".eye")
        const stops = [snd && api.mountSound(snd), eye && api.mountEye(eye)]
        return () => stops.forEach((stop) => stop && stop())
      }),
    [],
  )

  return null
}
