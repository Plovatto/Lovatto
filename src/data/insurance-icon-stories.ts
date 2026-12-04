import type { IconName } from '@/components/icons/icons'

export interface IconExtra {
  className: string
  d: string
}

export interface IconGroup {
  className: string
  subpaths: readonly number[]
  extras?: readonly IconExtra[]
  children?: readonly IconGroup[]
}

export interface IconStory {
  groups: readonly IconGroup[]
  extras?: readonly IconExtra[]
}

function wheel(subpaths: readonly number[], centerX: number, centerY: number): IconGroup {
  return {
    className: 'ic-wheel',
    subpaths,
    extras: [{ className: 'ic-spoke', d: `M${centerX} ${centerY}V${centerY - 1.7}` }],
  }
}

export const insuranceIconStories: Partial<Record<IconName, IconStory>> = {
  auto: {
    groups: [
      {
        className: 'ic-drive',
        subpaths: [0, 5],
        children: [wheel([1, 2], 19.5, 18.4), wheel([3, 4], 8.5, 18.4)],
      },
    ],
    extras: [
      { className: 'ic-speed ic-speed-1', d: 'M1 13.4H2.6' },
      { className: 'ic-speed ic-speed-2', d: 'M0.4 16.2H2.4' },
    ],
  },
  moto: {
    groups: [
      {
        className: 'ic-wheelie',
        subpaths: [0, 3],
        children: [wheel([1], 21.15, 19.5), wheel([2], 6.85, 19.5)],
      },
    ],
  },
  caminhao: {
    groups: [
      {
        className: 'ic-honk',
        subpaths: [0, 3, 6],
        children: [wheel([1, 2], 8.5, 20.6), wheel([4, 5], 19.5, 20.6)],
      },
    ],
    extras: [
      { className: 'ic-wave ic-wave-1', d: 'M22.6 7.4L22.1 5.8' },
      { className: 'ic-wave ic-wave-2', d: 'M24.6 8.6L26 7.6' },
      { className: 'ic-wave ic-wave-3', d: 'M25.4 11.4H27.2' },
    ],
  },
  residencial: {
    groups: [{ className: 'ic-house', subpaths: [0, 1] }],
    extras: [
      { className: 'ic-window-glow', d: 'M18 15.4H22.2V19.6H18Z' },
      { className: 'ic-window', d: 'M19 16.4H21.2V18.6H19Z' },
    ],
  },
  condominio: {
    groups: [
      { className: 'ic-building', subpaths: [0, 1, 2, 3] },
      { className: 'ic-floor ic-floor-1', subpaths: [7] },
      { className: 'ic-floor ic-floor-2', subpaths: [6] },
      { className: 'ic-floor ic-floor-3', subpaths: [5] },
      { className: 'ic-floor ic-floor-4', subpaths: [4] },
    ],
  },
  empresarial: {
    groups: [
      { className: 'ic-handle', subpaths: [0] },
      { className: 'ic-case', subpaths: [1] },
    ],
    extras: [{ className: 'ic-seam', d: 'M3 14.6H25' }],
  },
  vida: {
    groups: [{ className: 'ic-heart', subpaths: [0] }],
  },
  diversos: {
    groups: [{ className: 'ic-umbrella', subpaths: [0, 1, 2] }],
    extras: [
      { className: 'ic-sparkle ic-sparkle-1', d: 'M23.8 1.6V4.8M22.2 3.2H25.4' },
      { className: 'ic-sparkle ic-sparkle-2', d: 'M4.2 2.4V5M2.9 3.7H5.5' },
      { className: 'ic-sparkle ic-sparkle-3', d: 'M26.2 9V11.2M25.1 10.1H27.3' },
    ],
  },
}
