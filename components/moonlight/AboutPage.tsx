import Image from "next/image"
import Disc from "./Disc"
import { A, habits, jobs, tools } from "./content"

export default function AboutPage() {
  return (
    <>
      <header className="top">
        <Disc />
        <Image className="crow" src={`${A}/images/crow.webp`} alt="" aria-hidden="true" width={698} height={522} unoptimized />
        <h1 className="display">I studied Building, then started building software</h1>
      </header>
      <main>
        <section className="wrap statement">
          <p>
            I’m Allename Anthony, a frontend engineer in Lagos. I have a BSc in Building from the University of Lagos, and I’ve been making web and mobile products since 2021.
          </p>
          <p>
            The two sides met at BuildPanda, where I lead the frontend of a construction operating system. I know what a bill of quantities is for, and that makes it much easier to design the screen for one.
          </p>
        </section>
        <section className="wrap">
          <h2 className="title">Where I’ve worked</h2>
          <ol className="list">
            {jobs.map((j) => (
              <li className="row" key={j.name}>
                <b>{j.name}</b>
                <span>{j.role}</span>
                <small className={j.now ? "now" : undefined}>{j.when}</small>
              </li>
            ))}
          </ol>
        </section>
        <section className="wrap">
          <h2 className="title">How I work</h2>
          <div className="habits">
            {habits.map((h) => (
              <div key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="wrap">
          <h2 className="title">What I use</h2>
          <dl className="list tools">
            {tools.map(([k, v]) => (
              <div className="row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="wrap off">
          <h2 className="title">Off the clock</h2>
          <p className="lead">
            I watch anime, cook and write fiction. If you came in through the front page, you already know who my favourite character is.
          </p>
        </section>
      </main>
    </>
  )
}
