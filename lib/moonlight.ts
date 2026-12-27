type Cleanup = () => void

type MoonlightApi = {
  mountSound(root: Element): Cleanup
  mountEye(eye: Element): Cleanup
  mountHero(hero: Element): Cleanup
  mountIris(section: Element): Cleanup
}

declare global {
  interface Window {
    moonlight?: MoonlightApi
  }
}

export function withMoonlight(run: (api: MoonlightApi) => Cleanup | void) {
  let cleanup: Cleanup | void
  let cancelled = false
  const go = () => {
    if (!cancelled && window.moonlight) cleanup = run(window.moonlight)
  }
  if (window.moonlight) go()
  else window.addEventListener("moonlight-ready", go, { once: true })
  return () => {
    cancelled = true
    window.removeEventListener("moonlight-ready", go)
    cleanup?.()
  }
}
