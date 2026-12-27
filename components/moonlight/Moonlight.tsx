import Image from "next/image"
import Script from "next/script"
import LoaderQuote from "./LoaderQuote"

const A = "/moonlight"

type Shot = { src: string; alt: string; w: number; h: number }

const featured = [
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

const more = [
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

const jobs = [
  { name: "BuildPanda", role: "Lead Frontend Engineer", when: "Apr 2026 to now", now: true },
  { name: "Vendorstack", role: "Frontend and Mobile Engineer", when: "Mar 2026 to now", now: true },
  { name: "AfriStakes", role: "Frontend Engineer", when: "Feb 2026 to Mar 2026" },
  { name: "GoldenRoz", role: "Frontend Engineer", when: "Feb 2025 to May 2025" },
  { name: "Request Mechanic", role: "Frontend Engineer", when: "Jun 2024 to Jan 2025" },
  { name: "Billboxx Technologies", role: "Frontend Engineer", when: "Sep 2023 to now", now: true },
  { name: "Bazaar Technologies", role: "Frontend Engineer", when: "Feb 2023 to Aug 2023" },
  { name: "Bluelight Studios", role: "Frontend Engineer", when: "Sep 2021 to Jan 2023" },
]

const habits = [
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

const tools = [
  ["Interfaces", "React, Next.js, React Native, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion"],
  ["Data and state", "TanStack Query, TanStack Router, Zustand, Redux Toolkit, WebSocket"],
  ["Shipping", "Vite, GitHub Actions, Vercel, AWS"],
  ["Learning now", "Go, for the backend"],
]

const links = [
  ["LinkedIn", "https://linkedin.com/in/allename"],
  ["GitHub", "https://github.com/allename"],
  ["Dev.to", "https://dev.to/allename_dev"],
  ["Medium", "https://medium.com/@allename"],
  ["Resume", "https://drive.google.com/file/d/1uqcMCticHEeKxROKatBBj73AINeHiPIZ/view?usp=drive_link"],
]

const EMAIL = "allename.dev@gmail.com"
const CALL = "https://calendly.com/allename-dev/30min"
const external = { target: "_blank", rel: "noopener noreferrer" } as const

function Disc() {
  return (
    <div className="disc" aria-hidden="true">
      <Image src={`${A}/images/itachi.sharingan.svg`} alt="" width={200} height={200} unoptimized />
    </div>
  )
}

export default function Moonlight() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <Image src={`${A}/images/itachi.gif`} alt="" width={212} height={480} style={{ width: "auto" }} unoptimized />
        <div></div>
        <LoaderQuote />
      </div>

      <div className="bar" id="top">
        <nav aria-label="Main">
          <button className="eye" type="button" aria-pressed="false">
            <Image src={`${A}/images/itachi.sharingan.svg`} alt="" width={28} height={28} unoptimized />
            <span>Enter Tsukuyomi</span>
          </button>
          <a className="lnk" aria-current="page" href="#home">Home</a>
          <a className="lnk" href="#works">Works</a>
          <a className="lnk" href="#about">About</a>
          <a className="lnk" href="#contact">Contact</a>
        </nav>
      </div>

      <div data-view="home">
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
            <a className="btn" href="#works">See more works</a>
          </section>
        </main>
      </div>

      <div data-view="works" hidden>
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
      </div>

      <div data-view="about" hidden>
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
      </div>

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

      <Script src={`${A}/site.js`} strategy="afterInteractive" />
    </>
  )
}
