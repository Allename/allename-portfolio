export const A = "/moonlight"
export const EMAIL = "allename.dev@gmail.com"
export const CALL = "https://calendly.com/allename-dev/30min"
export const external = { target: "_blank", rel: "noopener noreferrer" } as const

export type Shot = { src: string; alt: string; w: number; h: number }

export const featured = [
  {
    title: "BuildPanda",
    lead: "A construction operating system. Estimating, site progress, inspections, milestones and payments, connected in one place.",
    stack: "React, TypeScript, Tailwind CSS, Zustand, WebSocket, shadcn/ui",
    host: "buildpanda.io",
    shot: { src: "buildpanda.jpg", alt: "The BuildPanda home page", w: 1552, h: 724 },
  },
  {
    title: "Alcarza",
    lead: "Short-stay booking on your phone, from finding a place to checking availability and paying for it.",
    stack: "React, React Native, TypeScript, Tailwind CSS",
    host: "alcarza.com",
    shot: { src: "alcarza.jpg", alt: "The Alcarza home page", w: 1552, h: 724 },
  },
  {
    title: "AfriStakes",
    lead: "A capital platform that connects African businesses with investors.",
    stack: "React, TypeScript, Tailwind CSS, Zustand, Pusher, shadcn/ui",
    host: "afristakes.com",
    shot: { src: "afristakes.jpg", alt: "The AfriStakes home page", w: 1552, h: 724 },
  },
] satisfies { title: string; lead: string; stack: string; host: string; shot: Shot }[]

export const more = [
  {
    title: "Billboxx",
    text: "Invoicing, payment and reconciliation for businesses of any size.",
    stack: "React, TypeScript, Zustand",
    host: "app.billboxx.com",
    shot: { src: "billboxx.jpg", alt: "The Billboxx home page", w: 1552, h: 770 },
  },
  {
    title: "Request Mechanic",
    text: "Connects car owners to the nearest automobile experts.",
    stack: "React, JavaScript, Redux",
    host: "requestmechanic.com",
    shot: { src: "request-mechanic.jpg", alt: "The Request Mechanic home page", w: 1552, h: 756 },
  },
  {
    title: "Folawej Laundromat",
    text: "Self-service laundry with coin-operated machines and a mobile app.",
    stack: "React, TypeScript, Redux, Ionic",
    host: "folawej.com",
    shot: { src: "folawej.jpg", alt: "The Folawej Laundromat home page", w: 1552, h: 770 },
  },
  {
    title: "Bluelight Studios",
    text: "The site of a Lagos startup studio.",
    stack: "React, TypeScript, Redux, Zustand",
    host: "bluelight.studio",
    shot: { src: "bluelight.jpg", alt: "The Bluelight Studios home page", w: 1548, h: 770 },
  },
] satisfies { title: string; text: string; stack: string; host: string; shot: Shot }[]

export const jobs = [
  { name: "BuildPanda", role: "Lead Frontend Engineer", when: "Apr 2026 to now", now: true },
  { name: "Vendorstack", role: "Frontend and Mobile Engineer", when: "Mar 2026 to now", now: true },
  { name: "AfriStakes", role: "Frontend Engineer", when: "Feb 2026 to Mar 2026" },
  { name: "GoldenRoz", role: "Frontend Engineer", when: "Feb 2025 to May 2025" },
  { name: "Request Mechanic", role: "Frontend Engineer", when: "Jun 2024 to Jan 2025" },
  { name: "Billboxx Technologies", role: "Frontend Engineer", when: "Sep 2023 to now", now: true },
  { name: "Bazaar Technologies", role: "Frontend Engineer", when: "Feb 2023 to Aug 2023" },
  { name: "Bluelight Studios", role: "Frontend Engineer", when: "Sep 2021 to Jan 2023" },
]

export const habits = [
  {
    title: "TypeScript by default",
    text: "Types catch the boring mistakes. Jest and Cypress cover the parts where a mistake costs someone money.",
  },
  {
    title: "Reusable over clever",
    text: "I set up components and conventions that a team can follow without having to ask me.",
  },
  {
    title: "Reviewed before release",
    text: "I review and merge pull requests, so integration bugs show up before users do.",
  },
]

export const tools = [
  ["Interfaces", "React, Next.js, React Native, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion"],
  ["Data and state", "TanStack Query, TanStack Router, Zustand, Redux Toolkit, WebSocket"],
  ["Shipping", "Vite, GitHub Actions, Vercel, AWS"],
  ["Learning now", "Go, for the backend"],
]

export const links = [
  ["LinkedIn", "https://linkedin.com/in/allename"],
  ["GitHub", "https://github.com/allename"],
  ["Dev.to", "https://dev.to/allename_dev"],
  ["Medium", "https://medium.com/@allename"],
  ["Resume", "https://drive.google.com/file/d/1uqcMCticHEeKxROKatBBj73AINeHiPIZ/view?usp=drive_link"],
]
