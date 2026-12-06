export const firstScreenEndId = 'hero-registry'

export function holdFirstPaint(firstScreenEnd: string): void {
  if (document.documentElement.dataset.intro !== undefined) {
    return
  }

  const [navigation] = performance.getEntriesByType('navigation')
  const reload = navigation instanceof PerformanceNavigationTiming && navigation.type === 'reload'
  const deepLink = !reload && location.hash.length > 1
  const unmatchedUntilParsed = 'document-parsed'
  const link = document.createElement('link')

  link.rel = 'expect'
  link.href = `#${deepLink ? unmatchedUntilParsed : firstScreenEnd}`
  link.setAttribute('blocking', 'render')
  document.head.append(link)

  if (deepLink) {
    document.addEventListener(
      'readystatechange',
      () => {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))

        target?.scrollIntoView({ block: 'start', behavior: 'instant' })
      },
      { once: true },
    )
  }
}
