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
import { QuoteExtras } from '@/components/contact/QuoteExtras'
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

const sentCopy: Record<SentVia, { stamp: string; title: string; text: string }> = {
  email: {
    stamp: 'Enviado',
    title: 'Pedido enviado!',
    text: `${contact.brokerFirstName} responde em breve.`,
  },
  whatsapp: {
    stamp: 'Pronto',
    title: 'Pedido pronto!',
    text: 'Abrimos o WhatsApp para você enviar.',
  },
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

  target?.focus()
}

export function QuoteForm() {
  const uid = useId()
  const reducedMotion = useReducedMotion()
  const startedAt = useRef(0)
  const honeypot = useRef<HTMLInputElement>(null)
  const pendingFocus = useRef<FocusRequest | null>(null)
  const [values, setValues] = useState<QuoteValues>(emptyQuoteValues)
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [phase, setPhase] = useState<Phase>('idle')
  const [sentVia, setSentVia] = useState<SentVia>('email')
  const [sendFailed, setSendFailed] = useState(false)
  const [step, setStep] = useState<StepState>({ index: 0, direction: 1 })
  const [passed, setPassed] = useState<ReadonlySet<number>>(() => new Set())
  const [stepHeight, setStepHeight] = useState<number>()
  const [resizing, setResizing] = useState(false)

  const fieldId = (field: QuoteField | 'message') => `${uid}-${field}`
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

  useEffect(() => {
    const request = pendingFocus.current

    if (request) {
      pendingFocus.current = null
      focusIn(currentPanelId, request.fieldId)
    }
  }, [currentPanelId])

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
      const message = validateQuote(next)[field]

      setErrors((current) =>
        message ? { ...current, [field]: message } : omitError(current, field),
      )
    }
  }

  const update = <Key extends keyof QuoteValues>(key: Key, value: QuoteValues[Key]) =>
    commit({ ...values, [key]: value }, key)

  const changeInsurance = (slug: string) => commit(withInsurance(values, slug), 'insurance')

  const changeExtra = (field: QuoteExtraField, value: string) =>
    setValues((current) => withExtraAnswer(current, field, value))

  const validateField = (field: QuoteField) => {
    const message = validateQuote(values)[field]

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
      const found = stepErrors(values, reached)
      const invalid = firstInvalidField(found)

      setErrors((current) => ({ ...current, ...found }))
      goTo(reached, invalid ? fieldId(invalid) : undefined)
      return
    }

    setPassed((current) => withPassedSteps(current, step.index, target))
    goTo(target)
  }

  const deliver = async () => {
    const elapsed = performance.now() - startedAt.current
    const payload = buildQuotePayload(values, elapsed, honeypot.current?.value)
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

    const found = validateQuote(values)
    const invalid = firstInvalidField(found)

    setErrors(found)

    if (invalid) {
      goTo(stepOfField(invalid), fieldId(invalid))
      return
    }

    setSendFailed(false)
    setPhase('sending')
    void deliver()
  }

  const sendViaWhatsapp = () => {
    window.open(quoteWhatsappUrl(values), '_blank', 'noopener,noreferrer')
    setSendFailed(false)
    setSentVia('whatsapp')
    setPhase('sent')
  }

  const reset = () => {
    setValues(emptyQuoteValues)
    setErrors({})
    setPassed(new Set())
    setStep({ index: 0, direction: -1 })
    setSendFailed(false)
    setPhase('idle')
    startedAt.current = performance.now()
  }

  const sending = phase === 'sending'

  const stepBody = (index: number): ReactNode => {
    switch (quoteSteps[index]?.id) {
      case 'you':
        return (
          <>
            <FloatingField
              id={fieldId('name')}
              label="Nome"
              hint="Como podemos te chamar?"
              value={values.name}
              autoComplete="name"
              error={errors.name}
              onValueChange={(value) => update('name', value)}
              onBlur={() => validateField('name')}
            />
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-3">
              <FloatingField
                id={fieldId('phone')}
                label="WhatsApp"
                hint="(54) 9 0000-0000"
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
                  label="Tipo de seguro"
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
              idPrefix={uid}
              onAnswerChange={changeExtra}
            />
            <FloatingField
              id={fieldId('message')}
              label="Mensagem (opcional)"
              multiline
              value={values.message}
              onValueChange={(value) => update('message', value)}
            />
          </>
        )
      default:
        return (
          <>
            <QuoteSummary values={values} onEdit={navigate} />
            <p className="text-[13px] leading-[1.5] text-graphite">
              Tudo opcional. Não pedimos CPF nem dados de saúde por aqui; o valor final depende da
              análise da seguradora.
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
            Não conseguimos enviar agora. Seus dados continuam aqui; envie pelo WhatsApp.
          </p>
          <div className={actionRowClasses}>
            {quoteEndpoint ? (
              <button type="submit" className={quietActionClasses}>
                Tentar de novo
              </button>
            ) : undefined}
            <button
              type="button"
              onClick={sendViaWhatsapp}
              className={`${primaryActionClasses} ${primaryPlacementClasses}`}
            >
              Enviar pelo WhatsApp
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
            Prefere conversar?
            <a
              href={whatsappUrl(contact.whatsapp.phone, contact.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent underline-offset-2 hover:underline"
            >
              Chame no WhatsApp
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
        <ProposalSheet stamp={phase === 'sent' ? sentCopy[sentVia].stamp : undefined}>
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
                  {sentCopy[sentVia].title}
                </h4>
                <p className="max-w-[30ch] text-[15px] leading-[1.5] text-graphite">
                  {sentCopy[sentVia].text}
                </p>
                <span aria-hidden="true" className="my-1 h-px w-16 bg-ink/20" />
                {sentVia === 'email' ? (
                  <>
                    <a
                      href={quoteWhatsappUrl(values)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses('outline')}
                    >
                      Continuar no WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="cursor-pointer text-sm font-bold text-accent underline-offset-2 hover:underline"
                    >
                      Fazer outro pedido
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href={quoteWhatsappUrl(values)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-accent underline-offset-2 hover:underline"
                    >
                      A conversa não abriu? Toque aqui
                    </a>
                    <button type="button" onClick={reset} className={buttonClasses('outline')}>
                      Preencher de novo
                    </button>
                  </>
                )}
              </m.div>
            ) : (
              <m.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                aria-label="Pedido de cotação grátis"
                aria-busy={sending}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex flex-col gap-5 lg:min-h-0 lg:flex-1"
              >
                <p role="status" aria-live="polite" className="sr-only">
                  {sending ? 'Enviando seu pedido…' : ''}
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
                      aria-label={`Etapa ${step.index + 1} de ${quoteSteps.length}: ${currentStep?.label ?? ''}`}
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
                          contentClassName="flex flex-col gap-4 lg:min-h-full"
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

function omitError(errors: QuoteErrors, field: QuoteField): QuoteErrors {
  const rest = { ...errors }

  delete rest[field]

  return rest
}
