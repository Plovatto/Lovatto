export type Stage = 'in' | 'out-above' | 'out-below'

const stages: readonly string[] = ['in', 'out-above', 'out-below'] satisfies Stage[]

export const stageRootSelector = 'main > section, body > footer, [data-stage-root]'

export const stageBandRatio = 0.12

export const stageVisibleRatio = 0.4

export function isStage(value: string | undefined): value is Stage {
  return value !== undefined && stages.includes(value)
}

export function resolveStage(inView: boolean, top: number, bandTop: number): Stage {
  if (inView) {
    return 'in'
  }

  return top < bandTop ? 'out-above' : 'out-below'
}

export type Departure = 'above' | 'below'

export const departTopRatio = 0.12

export const departBottomRatio = 0.04

const reconcileDelay = 160

const retargetWindow = 700

export interface DepartureBounds {
  top: number
  bottom: number
  areaTop: number
  areaBottom: number
}

export function resolveDeparture({
  top,
  bottom,
  areaTop,
  areaBottom,
}: DepartureBounds): Departure | undefined {
  if (bottom <= areaTop) {
    return 'above'
  }

  if (top >= areaBottom) {
    return 'below'
  }

  return undefined
}

export function nextStage(current: Stage | undefined, resolved: Stage): Stage | undefined {
  if (current === resolved || (current === undefined && resolved === 'in')) {
    return undefined
  }

  return resolved
}

export interface FlightSpan {
  top: number
  bottom: number
  from: number
  to: number
  viewportHeight: number
}

export function isPassedInFlight({ top, bottom, from, to, viewportHeight }: FlightSpan): boolean {
  return top < Math.max(from, to) + viewportHeight && bottom > Math.min(from, to)
}

type StageUpdate = 'auto' | 'instant' | 'enter'

type ElementFilter = (element: Element) => boolean

type DepartureResolver = (anchor: Element) => Departure | undefined

interface StageFlight {
  hold(target: Element): void
  land(target: Element): void
  resume(): void
}

let initialized = false

let flight: StageFlight | undefined

let viewportHeight = 0

function measureViewport(): void {
  viewportHeight = window.innerHeight
}

function departureArea(): Pick<DepartureBounds, 'areaTop' | 'areaBottom'> {
  return {
    areaTop: viewportHeight * departTopRatio,
    areaBottom: viewportHeight * (1 - departBottomRatio),
  }
}

function whenIdle(callback: () => void): void {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(callback)
  } else {
    setTimeout(callback)
  }
}

function settleInstantly(root: HTMLElement, then?: () => void): void {
  root.dataset.stageInstant = ''
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      delete root.dataset.stageInstant
      then?.()
    })
  })
}

function relatedTo(target: Element): ElementFilter {
  return (element) => element.contains(target) || target.contains(element)
}

function markRetarget(root: HTMLElement, flips: WeakMap<Element, number>): void {
  const now = performance.now()
  const previous = flips.get(root)

  flips.set(root, now)

  if (previous !== undefined && now - previous < retargetWindow) {
    root.dataset.stageRetarget = ''
  } else {
    delete root.dataset.stageRetarget
  }
}

export function initStage(): void {
  if (initialized) {
    return
  }

  initialized = true
  measureViewport()

  const observed = new WeakSet<Element>()
  const inBand = new WeakMap<Element, boolean>()
  const mostlyVisible = new WeakMap<Element, boolean>()
  const flips = new WeakMap<Element, number>()
  let held = false
  let flightCount = 0

  function inView(root: Element): boolean {
    return (inBand.get(root) ?? false) || (mostlyVisible.get(root) ?? false)
  }

  function place(root: Element, stage: Stage) {
    if (!(root instanceof HTMLElement) || root.dataset.stage === stage) {
      return
    }

    observed.add(root)
    settleInstantly(root)
    root.dataset.stage = stage
  }

  function update(root: Element, top: number, mode: StageUpdate = 'auto') {
    if (!(root instanceof HTMLElement)) {
      return
    }

    const first = !observed.has(root)
    const current = root.dataset.stage
    const stage = nextStage(
      isStage(current) ? current : undefined,
      resolveStage(inView(root), top, viewportHeight * stageBandRatio),
    )

    observed.add(root)

    if (!stage) {
      return
    }

    if (first || mode === 'instant') {
      settleInstantly(root)
    } else {
      if (mode === 'enter') {
        flips.delete(root)
      }

      markRetarget(root, flips)
    }

    root.dataset.stage = stage
  }

  const bandObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        inBand.set(entry.target, entry.isIntersecting)

        if (!held) {
          update(entry.target, entry.boundingClientRect.top)
        }
      }
    },
    { rootMargin: `${-stageBandRatio * 100}% 0px` },
  )

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        mostlyVisible.set(entry.target, entry.intersectionRatio >= stageVisibleRatio)

        if (!held) {
          update(entry.target, entry.boundingClientRect.top)
        }
      }
    },
    { threshold: [0, stageVisibleRatio] },
  )

  const roots = [...document.querySelectorAll(stageRootSelector)]

  for (const root of roots) {
    bandObserver.observe(root)
    visibilityObserver.observe(root)
  }

  const reconcileDepartures = observeDepartures(() => held)

  function measure() {
    measureViewport()

    const height = viewportHeight

    return roots.map((root) => {
      const bounds = root.getBoundingClientRect()
      const visible = Math.max(0, Math.min(bounds.bottom, height) - Math.max(bounds.top, 0))

      inBand.set(
        root,
        bounds.bottom > height * stageBandRatio && bounds.top < height * (1 - stageBandRatio),
      )
      mostlyVisible.set(root, bounds.height > 0 && visible / bounds.height >= stageVisibleRatio)

      return { root, bounds }
    })
  }

  function reconcile() {
    for (const { root, bounds } of measure()) {
      update(root, bounds.top)
    }

    reconcileDepartures()
  }

  let settleTimer: number | undefined

  function scheduleReconcile() {
    window.clearTimeout(settleTimer)

    if (!held) {
      settleTimer = window.setTimeout(reconcile, reconcileDelay)
    }
  }

  function hold(target: Element) {
    held = true
    flightCount += 1
    window.clearTimeout(settleTimer)

    const related = relatedTo(target)
    const measured = measure()
    const from = window.scrollY
    const to = from + target.getBoundingClientRect().top
    const offscreen = (bounds: DOMRect) => bounds.bottom <= 0 || bounds.top >= viewportHeight
    const passed = measured.filter(
      ({ root, bounds }) =>
        !related(root) &&
        offscreen(bounds) &&
        isPassedInFlight({
          top: bounds.top + from,
          bottom: bounds.bottom + from,
          from,
          to,
          viewportHeight,
        }),
    )

    for (const { root, bounds } of measured) {
      if (related(root) && offscreen(bounds)) {
        place(root, resolveStage(false, bounds.top, 0))
      }
    }

    for (const { root } of passed) {
      place(root, 'in')
    }

    const passedRoots = passed.map(({ root }) => root)

    reconcileDepartures(
      (anchor) => passedRoots.some((root) => root.contains(anchor)),
      () => undefined,
    )
  }

  function land(target: Element) {
    const related = relatedTo(target)
    const flightAtLanding = flightCount
    const entering: { root: Element; top: number }[] = []

    settleInstantly(document.documentElement, () => {
      if (flightCount !== flightAtLanding) {
        return
      }

      held = false

      for (const { root, top } of entering) {
        update(root, top, 'enter')
      }

      reconcileDepartures(related)
    })

    for (const { root, bounds } of measure()) {
      if (related(root) && inView(root)) {
        entering.push({ root, top: bounds.top })
      } else {
        update(root, bounds.top, 'instant')
      }
    }

    reconcileDepartures((anchor) => !related(anchor))
  }

  function resume() {
    flightCount += 1
    held = false
    reconcile()
  }

  flight = { hold, land, resume }
  settleInstantly(document.documentElement)
  reconcile()

  function handleResize() {
    measureViewport()
    scheduleReconcile()
  }

  window.addEventListener('scroll', scheduleReconcile, { passive: true })
  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('load', scheduleReconcile)
}

export function holdStage(target: Element): void {
  flight?.hold(target)
}

export function landStage(target: Element): void {
  flight?.land(target)
}

export function resumeStage(): void {
  flight?.resume()
}

function departureAnchor(element: HTMLElement): Element {
  const mask = element.closest('.word-mask, .hero-line-mask')

  if (mask) {
    return mask
  }

  const parent = element.parentElement

  return parent && !parent.matches(stageRootSelector) ? parent : element
}

function departureFor(anchor: Element): Departure | undefined {
  const bounds = anchor.getBoundingClientRect()

  return resolveDeparture({ top: bounds.top, bottom: bounds.bottom, ...departureArea() })
}

function applyDeparture(elements: readonly HTMLElement[], departure: Departure | undefined) {
  for (const element of elements) {
    if (element.dataset.depart === departure) {
      continue
    }

    if (departure) {
      element.dataset.depart = departure
    } else {
      delete element.dataset.depart
    }
  }
}

function observeDepartures(
  isHeld: () => boolean,
): (include?: ElementFilter, resolve?: DepartureResolver) => void {
  const departObserver = new IntersectionObserver(
    (entries) => {
      if (isHeld()) {
        return
      }

      for (const entry of entries) {
        const departure = resolveDeparture({
          top: entry.boundingClientRect.top,
          bottom: entry.boundingClientRect.bottom,
          ...departureArea(),
        })
        const elements = departing.get(entry.target) ?? []
        const anchor = entry.target

        if (!settled.has(anchor)) {
          settled.add(anchor)

          if (
            anchor instanceof HTMLElement &&
            elements.some((element) => element.dataset.depart !== departure)
          ) {
            settleInstantly(anchor)
          }
        }

        applyDeparture(elements, departure)
      }
    },
    { rootMargin: `${-departTopRatio * 100}% 0px ${-departBottomRatio * 100}% 0px` },
  )

  const departing = new Map<Element, HTMLElement[]>()
  const settled = new WeakSet<Element>()

  function observe(element: Element) {
    if (!(element instanceof HTMLElement) || element.closest('astro-island[ssr]')) {
      return
    }

    const anchor = departureAnchor(element)
    const elements = departing.get(anchor) ?? []

    if (elements.includes(element)) {
      return
    }

    elements.push(element)
    departing.set(anchor, elements)
    departObserver.observe(anchor)
  }

  function observeWithin(node: ParentNode) {
    if (node instanceof Element && node.matches('[data-motion]')) {
      observe(node)
    }

    for (const element of node.querySelectorAll('[data-motion]')) {
      observe(element)
    }
  }

  observeWithin(document)

  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes' && mutation.target instanceof Element) {
        const island = mutation.target

        whenIdle(() => observeWithin(island))
      }

      for (const node of mutation.addedNodes) {
        if (node instanceof Element) {
          observeWithin(node)
        }
      }
    }
  }).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['ssr'],
  })

  return (include = () => true, resolve = departureFor) => {
    for (const anchor of departing.keys()) {
      if (!anchor.isConnected) {
        departing.delete(anchor)
      }
    }

    const departures = [...departing]
      .filter(([anchor]) => include(anchor))
      .map(([anchor, elements]) => ({ elements, departure: resolve(anchor) }))

    for (const { elements, departure } of departures) {
      applyDeparture(elements, departure)
    }
  }
}
