import Image from "next/image"
import Link from "next/link"
import Disc from "./Disc"
import Mount from "./Mount"
import { A, CALL, EMAIL, external, featured } from "./content"

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <Disc />
        <h1 className="name" aria-label="Allename">
          <span data-run="true">Alle</span>
          <span data-run="true">name</span>
        </h1>
        <canvas className="sky" aria-hidden="true" data-crows={`${A}/images/crows-sprite.webp`}></canvas>
        <div data-source="true" className="figure" aria-hidden="true">
          <Image className="ink" src={`${A}/images/itachi-ink.webp`} alt="" width={832} height={1186} unoptimized priority />
          <Image className="blood" src={`${A}/images/itachi-blood.webp`} alt="" width={832} height={1186} unoptimized priority />
        </div>
        <div className="intro">
          <p className="lead">
            I’m Allename Anthony, a frontend engineer in Lagos. I build web and mobile products with React, TypeScript and React Native.
          </p>
          <p className="acts">
            <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="btn btn-quiet" href={CALL} {...external}>Book a call</a>
          </p>
        </div>
      </header>

      <main>
        <section className="work" aria-label="Selected works">
          <div className="stage">
            <div className="notes">
              {featured.map((p) => (
                <article className="note" key={p.title}>
                  <h2 className="title">{p.title}</h2>
                  <p className="lead">{p.lead}</p>
                  <p className="small">{p.stack}</p>
                  <a className="lnk" href={`https://${p.host}`} {...external}>{p.host}</a>
                  <Image className="inline-shot" alt={p.shot.alt} width={p.shot.w} height={p.shot.h} src={`${A}/work/${p.shot.src}`} />
                </article>
              ))}
            </div>
            <div className="lens" aria-hidden="true">
              {featured.map((p) => (
                <Image className="shot" alt="" key={p.title} width={p.shot.w} height={p.shot.h} src={`${A}/work/${p.shot.src}`} />
              ))}
            </div>
          </div>
        </section>

        <section className="wrap more">
          <h2 className="title">There’s more where that came from</h2>
          <Link className="btn" href="/works">See more works</Link>
        </section>
      </main>
      <Mount kind="hero" />
      <Mount kind="iris" />
    </>
  )
}
