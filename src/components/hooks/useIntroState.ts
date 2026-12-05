import { useSyncExternalStore } from 'react'

import { type IntroState, getIntroState, subscribeIntro } from '@/lib/intro'

function getServerIntroState(): IntroState {
  return 'none'
}

export function useIntroState(): IntroState {
  return useSyncExternalStore(subscribeIntro, getIntroState, getServerIntroState)
}
