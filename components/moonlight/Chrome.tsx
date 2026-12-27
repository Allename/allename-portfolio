import Image from "next/image"
import LoaderQuote from "./LoaderQuote"
import { A, CALL, EMAIL, external, links } from "./content"

export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <Image src={`${A}/images/itachi.gif`} alt="" width={212} height={480} style={{ width: "auto" }} unoptimized />
      <div></div>
      <LoaderQuote />
    </div>
  )
}

export function Footer() {
  return (
    <footer className="end" id="contact" data-theme="tsukuyomi">
      <div className="gaze" aria-hidden="true"></div>
      <div className="wrap">
        <h2 className="display">Let’s build something worth remembering</h2>
        <p className="acts">
          <a className="btn" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="btn btn-quiet" href={CALL} {...external}>Book a call</a>
        </p>
        <p className="links">
          {links.map(([label, href]) => (
            <a className="lnk" key={label} href={href} {...external}>{label}</a>
          ))}
        </p>
      </div>
    </footer>
  )
}

export function Sound() {
  return (
    <div className="snd" data-crows={`${A}/audio/crows.mp3`}>
      <div data-card="true" hidden className="snd-card">
        <div data-player=""></div>
        <p>Crows and wind are playing. Senya plays here once this is a live site. Until then:</p>
        <a className="lnk" href="https://music.youtube.com/watch?v=Y2RsNDmNS1Q" {...external}>
          Senya, by Yasuharu Takanashi and YAIBA
        </a>
      </div>
      <button className="snd-btn" type="button" aria-pressed="false">
        <span className="snd-bars" aria-hidden="true"><i></i><i></i><i></i></span>
        Sound
      </button>
    </div>
  )
}
