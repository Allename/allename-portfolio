import Image from "next/image"
import Disc from "./Disc"
import { A, external, featured, more } from "./content"

export default function WorksPage() {
  return (
    <>
      <header className="top">
        <Disc />
        <i className="flight" aria-hidden="true"></i>
        <i className="flight" aria-hidden="true"></i>
        <i className="flight" aria-hidden="true"></i>
        <h1 className="display">More things I’ve built</h1>
      </header>
      <main>
        <section className="wrap works" aria-label="More works">
          {more.map((p) => (
            <article key={p.title}>
              <Image alt={p.shot.alt} width={p.shot.w} height={p.shot.h} src={`${A}/work/${p.shot.src}`} />
              <h2 className="title">{p.title}</h2>
              <p>{p.text}</p>
              <p className="small">{p.stack}</p>
              <a className="lnk" href={`https://${p.host}`} {...external}>{p.host}</a>
            </article>
          ))}
        </section>
        <section className="wrap">
          <h2 className="title">Also on the home page</h2>
          <div className="list">
            {featured.map((p) => (
              <a className="row" key={p.title} href={`https://${p.host}`} {...external}>
                <b><span className="lnk">{p.title}</span></b>
                <span>{p.lead}</span>
                <small>{p.stack}</small>
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
