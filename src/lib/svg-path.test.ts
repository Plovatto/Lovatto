import { describe, expect, it } from 'vitest'

import { splitSubpaths } from '@/lib/svg-path'

describe('splitSubpaths', () => {
  it('splits a path at every move command', () => {
    expect(splitSubpaths('M1 1H5M2 2L3 3Z')).toEqual(['M1 1H5', 'M2 2L3 3Z'])
  })

  it('keeps a single subpath whole', () => {
    expect(splitSubpaths('M0 0C1 1 2 2 3 3')).toEqual(['M0 0C1 1 2 2 3 3'])
  })

  it('trims whitespace and drops empty parts', () => {
    expect(splitSubpaths(' M1 1H5 M2 2H6 ')).toEqual(['M1 1H5', 'M2 2H6'])
    expect(splitSubpaths('')).toEqual([])
  })
})
