"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { A } from "./content"

const items = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
]

export default function Nav() {
  const pathname = usePathname()
  return (
    <div className="bar" id="top">
      <nav aria-label="Main">
        <button className="eye" type="button" aria-pressed="false">
          <Image src={`${A}/images/itachi.sharingan.svg`} alt="" width={28} height={28} unoptimized />
          <span>Enter Tsukuyomi</span>
        </button>
        {items.map((item) => (
          <Link
            key={item.href}
            className="lnk"
            href={item.href}
            aria-current={item.href === pathname ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
