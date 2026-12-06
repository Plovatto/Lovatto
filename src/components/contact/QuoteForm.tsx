import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  type Variants,
  m,
  useReducedMotion,
} from 'motion/react'
import {
  type FormEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { ConsentCheckbox } from '@/components/contact/ConsentCheckbox'
import { FloatingField } from '@/components/contact/FloatingField'
import { InsuranceSelect } from '@/components/contact/InsuranceSelect'
import { ProposalSheet } from '@/components/contact/ProposalSheet'
import { BackButton, ContinueButton, SheetCounter } from '@/components/contact/QuoteActions'
import { QuoteExtras, extraControlId } from '@/components/contact/QuoteExtras'
import { QuoteProcess } from '@/components/contact/QuoteProcess'
import { QuoteStepTabs } from '@/components/contact/QuoteStepTabs'
import { QuoteSummary } from '@/components/contact/QuoteSummary'
import { ScrollFade } from '@/components/contact/ScrollFade'
import { SendButton } from '@/components/contact/SendButton'
import {
  actionRowClasses,
  primaryActionClasses,
  primaryPlacementClasses,
  quietActionClasses,
} from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'
import { easeOutExpo } from '@/components/motion/easing'
import { loadMaxFeatures } from '@/components/motion/loadFeatures'
import { contact } from '@/data/contact'
import type { QuoteExtraField } from '@/data/quote-fields'
import { CopyProvider, type IslandCopy, useCopyValue, useLocale, useUi } from '@/i18n/CopyProvider'
import { formatCopy } from '@/i18n/format'
import {
  type InsuranceSelection,
  insuranceSelectEvent,
  insuranceFromLocation,
  lastInsuranceSelection,
  resolveInsuranceSelection,
} from '@/lib/insurance-selection'
import { maskPhone } from '@/lib/phone-mask'
import {
  type QuoteErrors,
  type QuoteField,
  type QuoteValues,
  emptyQuoteValues,
  extraErrors,
  extraFieldError,
  firstInvalidField,
  insuranceStep,
  isStepDone,
  lastQuoteStep,
  quoteSteps,
  reachableStep,
  stepErrors,
  stepOfField,
  validateQuote,
  withExtraAnswer,
  withExtraAnswers,
  withInsurance,
  withPassedSteps,
} from '@/lib/quote-form'
import { buildQuotePayload, quoteEndpoint, sendQuote } from '@/lib/quote-mail'
import { quoteWhatsappUrl } from '@/lib/quote-message'
import { whatsappUrl } from '@/lib/whatsapp'

type Phase = 'idle' | 'sending' | 'sent'

type SentVia = 'email' | 'whatsapp'

interface StepState {
  index: number
  direction: number
}

interface FocusRequest {
  fieldId: string | undefined
}

const STEP_SLIDE_PX = 28
const STEP_SECONDS = 0.32
const focusableSelector = 'input, textarea, [role="combobox"]'

const stepVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * STEP_SLIDE_PX }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -STEP_SLIDE_PX }),
}

function focusIn(panelId: string, fieldId: string | undefined) {
  const target = fieldId
    ? document.getElementById(fieldId)
    : document.getElementById(panelId)?.querySelector<HTMLElement>(focusableSelector)

  if (!target) {
    return
  }

  target.focus({ preventScroll: true })

  const { top, bottom } = target.getBoundingClientRect()

  if (top < 0 || bottom > window.innerHeight) {
    target.scrollIntoView({
      block: 'nearest',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }
}

interface QuoteFormProps {
  copy?: IslandCopy | undefined
}

export function QuoteForm({ copy }: QuoteFormProps) {
  return (
    <CopyProvider copy={copy}>
      <QuoteFormBody />
    </CopyProvider>
  )
}

function QuoteFormBody() {
  const ui = useUi()
  const locale = useLocale()
  const messages = ui.quote.errors
  const uid = useId()
  const whatsappMessage = useCopyValue('whatsappMessage', contact.whatsapp.defaultMessage)
  const reducedMotion = useReducedMotion()
  const startedAt = useRef(0)
  const honeypot = useRef<HTMLInputElement>(null)
  const pendingFocus = useRef<FocusRequest | null>(null)
  const [values, setValues] = useState<QuoteValues>(emptyQuoteValues)
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [extraMessages, setExtraMessages] = useState<Readonly<Record<string, string>>>({})
  const [phase, setPhase] = useState<Phase>('idle')
  const [sentVia, setSentVia] = useState<SentVia>('email')
  const [sendFailed, setSendFailed] = useState(false)
  const [step, setStep] = useState<StepState>({ index: 0, direction: 1 })
  const [passed, setPassed] = useState<ReadonlySet<number>>(() => new Set())
  const [stepHeight, setStepHeight] = useState<number>()
  const [resizing, setResizing] = useState(false)

  const fieldId = (field: QuoteField) => `${uid}-${field}`
  const panelId = (index: number) => `${uid}-step-${index}`
  const currentPanelId = panelId(step.index)

  const changeStep = (index: number) =>
    setStep((current) =>
      current.index === index ? current : { index, direction: index > current.index ? 1 : -1 },
    )

  const applySelection = useEffectEvent((selection: InsuranceSelection | undefined) => {
    if (!selection) {
      return
    }

    const { slug, message, extras } = selection
    const filled = withExtraAnswers(withInsurance(values, slug), extras ?? {})
    const next = message === undefined ? filled : { ...filled, message }

    setValues(next)
    setErrors((current) => omitError(current, 'insurance'))
    setExtraMessages({})

    if (extras !== undefined || message !== undefined) {
      setPassed((current) => withPassedSteps(current, insuranceStep, insuranceStep + 1))
    }

    changeStep(reachableStep(next, insuranceStep))
  })

  useEffect(() => {
    const fromLocation = () => insuranceFromLocation(window.location.search, window.location.hash)

    const selectFromLocation = () => applySelection(resolveInsuranceSelection(fromLocation()))

    const handleSelect = (event: Event) => {
      const detail: unknown = event instanceof CustomEvent ? event.detail : undefined

      applySelection(resolveInsuranceSelection(detail))
    }

    const initial = requestAnimationFrame(() =>
      applySelection(lastInsuranceSelection() ?? resolveInsuranceSelection(fromLocation())),
    )
    window.addEventListener(insuranceSelectEvent, handleSelect)
    window.addEventListener('hashchange', selectFromLocation)

    return () => {
      cancelAnimationFrame(initial)
      window.removeEventListener(insuranceSelectEvent, handleSelect)
      window.removeEventListener('hashchange', selectFromLocation)
    }
  }, [])

  useEffect(() => {
    startedAt.current = performance.now()
  }, [])

  const flushFocus = useCallback(() => {
    const request = pendingFocus.current

    if (request && document.getElementById(currentPanelId)) {
      pendingFocus.current = null
      focusIn(currentPanelId, request.fieldId)
    }
  }, [currentPanelId])

  useEffect(flushFocus, [flushFocus])

  const measureStep = useCallback((element: HTMLDivElement | null) => {
    if (!element) {
      return undefined
    }

    const observer = new ResizeObserver(() => setStepHeight(element.offsetHeight))

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const commit = (next: QuoteValues, key: keyof QuoteValues) => {
    setValues(next)

    if (key in errors) {
      const field = key as QuoteField
      const message = validateQuote(next, messages)[field]

      setErrors((current) =>
        message ? { ...current, [field]: message } : omitError(current, field),
      )
    }
  }

  const update = <Key extends keyof QuoteValues>(key: Key, value: QuoteValues[Key]) =>
    commit({ ...values, [key]: value }, key)

  const changeInsurance = (slug: string) => {
    commit(withInsurance(values, slug), 'insurance')
    setExtraMessages({})
  }

  const showExtraMessage = (field: QuoteExtraField, next: QuoteValues) =>
    setExtraMessages((current) =>
      withEntry(current, field.id, extraFieldError(field, next.extras[field.id] ?? '', messages)),
    )

  const changeExtra = (field: QuoteExtraField, value: string) => {
    const next = withExtraAnswer(values, field, value)

    commit(next, 'extras')

    if (field.id in extraMessages) {
      showExtraMessage(field, next)
    }
  }

  const invalidFieldId = (field: QuoteField): string | undefined => {
    if (field !== 'extras') {
      return fieldId(field)
    }

    const [first] = Object.keys(extraErrors(values, messages))

    return first === undefined ? undefined : extraControlId(uid, first)
  }

  const revealErrors = (found: QuoteErrors) => {
    if (found.extras !== undefined) {
      setExtraMessages(extraErrors(values, messages))
    }
  }

  const validateField = (field: QuoteField) => {
    const message = validateQuote(values, messages)[field]

    setErrors((current) => (message ? { ...current, [field]: message } : omitError(current, field)))
  }

  const goTo = (index: number, focusField?: string) => {
    if (index === step.index) {
      focusIn(currentPanelId, focusField)
      return
    }

    pendingFocus.current = { fieldId: focusField }
    changeStep(index)
  }

  const navigate = (target: number) => {
    if (target <= step.index) {
      goTo(target)
      return
    }

    const reached = reachableStep(values, target)

    if (reached < target) {
      const found = stepErrors(values, reached, messages)
      const invalid = firstInvalidField(found)

      setErrors((current) => ({ ...current, ...found }))
      revealErrors(found)
      goTo(reached, invalid ? invalidFieldId(invalid) : undefined)
      return
    }

    setPassed((current) => withPassedSteps(current, step.index, target))
    goTo(target)
  }

  const deliver = async () => {
    const elapsed = performance.now() - startedAt.current
    const payload = buildQuotePayload(values, elapsed, honeypot.current?.value, locale)
    const result = await sendQuote(quoteEndpoint, payload)

    if (result.ok) {
      setSentVia('email')
      setPhase('sent')
      return
    }

    setSendFailed(true)
    setPhase('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (phase !== 'idle') {
      return
    }

    if (step.index < lastQuoteStep) {
      navigate(step.index + 1)
      return
    }

    const found = validateQuote(values, messages)
    const invalid = firstInvalidField(found)

    setErrors(found)
    revealErrors(found)

    if (invalid) {
      goTo(stepOfField(invalid), invalidFieldId(invalid))
      return
    }

    setSendFailed(false)
    setPhase('sending')
    void deliver()
  }

  const sendViaWhatsapp = () => {
    window.open(quoteWhatsappUrl(values, locale), '_blank', 'noopener,noreferrer')
    setSendFailed(false)
    setSentVia('whatsapp')
    setPhase('sent')
  }

  const reset = () => {
    setValues(emptyQuoteValues)
    setErrors({})
    setExtraMessages({})
    setPassed(new Set())
    setStep({ index: 0, direction: -1 })
    setSendFailed(false)
    setPhase('idle')
    pendingFocus.current = { fieldId: fieldId('name') }
    startedAt.current = performance.now()
  }

  const sending = phase === 'sending'
  const sentView = ui.quote.sent[sentVia]

  const stepBody = (index: number): ReactNode => {
    switch (quoteSteps[index]?.id) {
      case 'you':
        return (
          <>
            <FloatingField
              id={fieldId('name')}
              label={ui.quote.name}
              hint={ui.quote.nameHint}
              value={values.name}
              autoComplete="name"
              error={errors.name}
              onValueChange={(value) => update('name', value)}
              onBlur={() => validateField('name')}
            />
            <div className="grid gap-y-6 sm:grid-cols-2 sm:gap-x-6">
              <FloatingField
                id={fieldId('phone')}
                label={ui.quote.phone}
                hint={ui.quote.phoneHint}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={15}
                value={values.phone}
                error={errors.phone}
                onValueChange={(value) => update('phone', maskPhone(value))}
                onBlur={() => validateField('phone')}
              />
              <div className="relative z-10">
                <InsuranceSelect
                  id={fieldId('insurance')}
                  label={ui.quote.insurance}
                  value={values.insurance}
                  error={errors.insurance}
                  onValueChange={changeInsurance}
                  onBlur={() => validateField('insurance')}
                />
              </div>
            </div>
            <div className="mt-auto hidden lg:block">
              <QuoteProcess />
            </div>
          </>
        )
      case 'insurance':
        return (
          <>
            <QuoteExtras
              insurance={values.insurance}
              answers={values.extras}
              errors={extraMessages}
              idPrefix={uid}
              onAnswerChange={changeExtra}
              onAnswerBlur={(field) => showExtraMessage(field, values)}
            />
            <FloatingField
              id={fieldId('message')}
              label={ui.quote.message}
              multiline
              value={values.message}
              error={errors.message}
              onValueChange={(value) => update('message', value)}
              onBlur={() => validateField('message')}
            />
          </>
        )
      default:
        return (
          <>
            <QuoteSummary values={values} onEdit={navigate} />
            <p className="flex items-start gap-2.5 text-[12.5px] leading-[1.5] text-graphite">
              <Icon name="shield" className="mt-0.5 size-4 shrink-0 text-accent" />
              {ui.quote.privacyNote}
            </p>
            <ConsentCheckbox
              id={fieldId('consent')}
              checked={values.consent}
              error={errors.consent}
              onCheckedChange={(checked) => update('consent', checked)}
            />
          </>
        )
    }
  }

  const stepActions = (index: number): ReactNode => {
    const last = index === lastQuoteStep

    if (last && sendFailed && !sending) {
      return (
        <>
          <p
            role="alert"
            className="rounded-lg bg-blush px-4 py-3 text-[13px] leading-[1.5] font-medium text-accent"
          >
            {ui.quote.failed}
          </p>
          <div className={actionRowClasses}>
            {quoteEndpoint ? (
              <button type="submit" className={quietActionClasses}>
                {ui.quote.retry}
              </button>
            ) : undefined}
            <button
              type="button"
              onClick={sendViaWhatsapp}
              className={`${primaryActionClasses} ${primaryPlacementClasses}`}
            >
              {ui.quote.sendWhatsapp}
              <Icon name="arrow" className={buttonArrowClasses} />
            </button>
          </div>
        </>
      )
    }

    return (
      <>
        <div className={actionRowClasses}>
          {index === 0 ? (
            <SheetCounter index={index} total={quoteSteps.length} />
          ) : (
            <BackButton onClick={() => navigate(index - 1)} disabled={sending} />
          )}
          {last ? <SendButton sending={sending} /> : <ContinueButton />}
        </div>
        {last ? (
          <p className="flex flex-wrap items-center justify-end gap-x-1.5 text-[13px] text-graphite">
            {ui.quote.preferChat}
            <a
              href={whatsappUrl(contact.whatsapp.phone, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent underline-offset-2 hover:underline"
            >
              {ui.quote.chat}
            </a>
          </p>
        ) : undefined}
      </>
    )
  }

  const currentStep = quoteSteps[step.index]

  return (
    <LazyMotion features={loadMaxFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ProposalSheet stamp={phase === 'sent' ? sentView.stamp : undefined}>
          <AnimatePresence mode="wait" initial={false}>
            {phase === 'sent' ? (
              <m.div
                key="sent"
                role="status"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: easeOutExpo }}
                className="flex flex-col items-center justify-center gap-4 py-8 text-center lg:flex-1"
              >
                <h4 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink">
                  {sentView.title}
                </h4>
                <p className="max-w-[30ch] text-[15px] leading-[1.5] text-graphite">
                  {formatCopy(sentView.text, { name: contact.brokerFirstName })}
                </p>
                <span aria-hidden="true" className="my-1 h-px w-16 bg-ink/20" />
                {sentVia === 'email' ? (
                  <>
                    <a
                      href={quoteWhatsappUrl(values, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses('outline')}
                    >
                      {ui.quote.continueWhatsapp}
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="cursor-pointer text-sm font-bold text-accent underline-offset-2 hover:underline"
                    >
                      {ui.quote.another}
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href={quoteWhatsappUrl(values, locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-accent underline-offset-2 hover:underline"
                    >
                      {ui.quote.notOpened}
                    </a>
                    <button type="button" onClick={reset} className={buttonClasses('outline')}>
                      {ui.quote.refill}
                    </button>
                  </>
                )}
              </m.div>
            ) : (
              <m.form
                key="form"
                ref={flushFocus}
                noValidate
                onSubmit={handleSubmit}
                aria-label={ui.quote.title}
                aria-busy={sending}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex flex-col gap-6 lg:min-h-0 lg:flex-1"
              >
                <p role="status" aria-live="polite" className="sr-only">
                  {sending ? ui.quote.sendingStatus : ''}
                </p>
                <div aria-hidden="true" className="sr-only">
                  <input
                    ref={honeypot}
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                  />
                </div>
                <QuoteStepTabs
                  current={step.index}
                  isDone={(index) => isStepDone(values, passed, index)}
                  onSelect={navigate}
                />
                <m.div
                  initial={false}
                  {...(stepHeight === undefined ? {} : { animate: { height: stepHeight } })}
                  transition={{ duration: reducedMotion ? 0 : STEP_SECONDS, ease: easeOutExpo }}
                  onAnimationStart={() => setResizing(true)}
                  onAnimationComplete={() => setResizing(false)}
                  className={`relative lg:h-auto! lg:min-h-0 lg:flex-1 ${resizing ? 'overflow-hidden' : ''}`}
                >
                  <AnimatePresence mode="popLayout" initial={false} custom={step.direction}>
                    <m.div
                      key={step.index}
                      id={currentPanelId}
                      role="group"
                      aria-label={formatCopy(ui.quote.stepGroup, {
                        position: step.index + 1,
                        total: quoteSteps.length,
                        label: currentStep ? ui.quote.steps[currentStep.id] : '',
                      })}
                      custom={step.direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: STEP_SECONDS, ease: easeOutExpo }}
                      className="lg:h-full"
                    >
                      <div ref={measureStep} className="flex flex-col gap-5 lg:h-full">
                        <ScrollFade
                          className="lg:min-h-0 lg:flex-1"
                          contentClassName="flex flex-col gap-6 lg:min-h-full"
                        >
                          {stepBody(step.index)}
                        </ScrollFade>
                        <div className="flex shrink-0 flex-col gap-3">
                          {stepActions(step.index)}
                        </div>
                      </div>
                    </m.div>
                  </AnimatePresence>
                </m.div>
              </m.form>
            )}
          </AnimatePresence>
        </ProposalSheet>
      </MotionConfig>
    </LazyMotion>
  )
}

function withEntry(
  record: Readonly<Record<string, string>>,
  key: string,
  message: string | undefined,
): Readonly<Record<string, string>> {
  return message === undefined ? omitKey(record, key) : { ...record, [key]: message }
}

function omitKey<Entries extends object>(entries: Entries, key: keyof Entries): Entries {
  const rest = { ...entries }

  delete rest[key]

  return rest
}

function omitError(errors: QuoteErrors, field: QuoteField): QuoteErrors {
  return omitKey(errors, field)
}
