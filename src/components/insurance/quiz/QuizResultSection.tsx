import { type ReactNode, useId } from 'react'

import { quizSectionTitleClasses } from '@/components/insurance/quiz/quiz-styles'

interface QuizResultSectionProps {
  title: string
  children: ReactNode
}

export function QuizResultSection({ title, children }: QuizResultSectionProps) {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId}>
      <h4 id={titleId} className={`border-b border-ink/15 pb-3 ${quizSectionTitleClasses}`}>
        {title}
      </h4>
      <ul className="flex flex-col">{children}</ul>
    </section>
  )
}
