import Image from "next/image"
import { A } from "./content"

export default function Disc() {
  return (
    <div className="disc" aria-hidden="true">
      <Image src={`${A}/images/itachi.sharingan.svg`} alt="" width={200} height={200} unoptimized />
    </div>
  )
}
