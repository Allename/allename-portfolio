import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./moonlight.css"

export const metadata: Metadata = {
  title: "Allename Anthony | Frontend Engineer",
  description:
    "Frontend engineer based in Lagos, Nigeria. Building things that live on the internet.",
  icons: {
    icon: "/moonlight/images/itachi-icon.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className="reggae_5bcd229a-module__ov6UJW__variable murecho_fd0438ed-module__llljTW__variable"
    >
      <body data-theme="moonlight">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
