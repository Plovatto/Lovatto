import { useSyncExternalStore } from 'react'

import { isMenuOpen, subscribeMenu } from '@/lib/menu'

function getServerMenuOpen(): boolean {
  return false
}

export function useMenuOpen(): boolean {
  return useSyncExternalStore(subscribeMenu, isMenuOpen, getServerMenuOpen)
}
