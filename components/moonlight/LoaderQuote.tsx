"use client"

import { useSyncExternalStore } from "react"

const quotes = [
  "If you want to know who you are, you have to look at your real self and acknowledge what you see.",
  "No single thing is perfect by itself, that's why we're born to attract other things to make up for what we lack",
  "No matter how powerful you become, don't try to shoulder everything alone. If you do, you will surely fail.",
]

let picked: string | null = null
const subscribe = () => () => {}
const getSnapshot = () => (picked ??= quotes[Math.floor(Math.random() * quotes.length)])
const getServerSnapshot = () => ""

export default function LoaderQuote() {
  const quote = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return <p className="loader-quote">{quote}</p>
}
