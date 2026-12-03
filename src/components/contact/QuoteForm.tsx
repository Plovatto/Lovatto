import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useReducedMotion,
} from 'motion/react'
import { type FormEvent, useEffect, useId, useRef, useState } from 'react'

import { buttonArrowClasses, buttonClasses } from '@/components/button-styles'
import { ApprovalStamp } from '@/components/contact/ApprovalStamp'
import { ConsentCheckbox } from '@/components/contact/ConsentCheckbox'
import { FloatingField } from '@/components/contact/FloatingField'
import { InsuranceSelect } from '@/components/contact/InsuranceSelect'
import { PaperPlane } from '@/components/contact/PaperPlane'
import { Icon } from '@/components/icons/Icon'
import { contact } from '@/data/contact'
import {
  insuranceSelectEvent,
  insuranceFromLocation,
  resolveInsuranceSlug,
} from '@/lib/insurance-selection'
import { maskPhone } from '@/lib/phone-mask'
import {
  type QuoteErrors,
  type QuoteField,
  type QuoteValues,
  emptyQuoteValues,
  firstInvalidField,
  validateQuote,
} from '@/lib/quote-form'
import { quoteWhatsappUrl } from '@/lib/quote-message'
import { whatsappUrl } from '@/lib/whatsapp'

type Phase = 'idle' | 'sending' | 'sent'

const FLIGHT_MS = 900
const FLIGHT_REDUCED_MS = 250

export function QuoteForm() {
  const uid = useId()
  const reducedMotion = useReducedMotion()
  const sendTimer = useRef(0)
  const [values, setValues] = useState<QuoteValues>(emptyQuoteValues)
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [phase, setPhase] = useState<Phase>('idle')

  const fieldId = (field: QuoteField | 'message') => `${uid}-${field}`

  useEffect(() => {
    const fromLocation = () => insuranceFromLocation(window.location.search, window.location.hash)

    const select = (slug: string | undefined) => {
      if (slug) {
        setValues((current) => ({ ...current, insurance: slug }))
        setErrors((current) => omitError(current, 'insurance'))
      }
    }

    const handleSelect = (event: Event) => {
      const detail: unknown = event instanceof CustomEvent ? event.detail : undefined

      select(resolveInsuranceSlug(detail))
    }

    const handleHashChange = () => select(fromLocation())

    select(fromLocation())
    window.addEventListener(insuranceSelectEvent, handleSelect)
    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener(insuranceSelectEvent, handleSelect)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  useEffect(() => () => window.clearTimeout(sendTimer.current), [])

  const update = <Key extends keyof QuoteValues>(key: Key, value: QuoteValues[Key]) => {
    const next = { ...values, [key]: value }

    setValues(next)

    if (key in errors) {
      const field = key as QuoteField
      const message = validateQuote(next)[field]

      setErrors((current) =>
        message ? { ...current, [field]: message } : omitError(current, field),
      )
    }
  }

  const validateField = (field: QuoteField) => {
    const message = validateQuote(values)[field]

    setErrors((current) => (message ? { ...current, [field]: message } : omitError(current, field)))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (phase !== 'idle') {
      return
    }

    const found = validateQuote(values)
    const invalid = firstInvalidField(found)

    setErrors(found)

    if (invalid) {
      document.getElementById(fieldId(invalid))?.focus()
      return
    }

    setPhase('sending')
    sendTimer.current = window.setTimeout(
      () => {
        window.open(quoteWhatsappUrl(values), '_blank', 'noopener,noreferrer')
        setPhase('sent')
      },
      reducedMotion ? FLIGHT_REDUCED_MS : FLIGHT_MS,
    )
  }

  const reset = () => {
    setValues(emptyQuoteValues)
    setErrors({})
    setPhase('idle')
  }

  const sending = phase === 'sending'

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="rounded-[32px] bg-white px-6 py-10 shadow-[0_40px_80px_-20px_rgba(23,20,26,0.1)] sm:px-11 sm:pt-[52px] sm:pb-11">
          <AnimatePresence mode="wait" initial={false}>
            {phase === 'sent' ? (
              <m.div
                key="sent"
                role="status"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-5 py-6 text-center"
              >
                <ApprovalStamp />
                <h3 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink">
                  Pedido pronto!
                </h3>
                <p className="max-w-[30ch] text-[15px] leading-[1.5] text-graphite">
                  Abrimos o WhatsApp para você enviar.
                </p>
                <a
                  href={quoteWhatsappUrl(values)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-brand underline-offset-2 hover:underline"
                >
                  A conversa não abriu? Toque aqui
                </a>
                <button type="button" onClick={reset} className={buttonClasses('outline')}>
                  Preencher de novo
                </button>
              </m.div>
            ) : (
              <m.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex flex-col gap-5"
                aria-busy={sending}
              >
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink">
                    Peça sua cotação grátis
                  </h3>
                  <p className="text-[15px] leading-[1.5] text-graphite">
                    Responda rapidinho e a gente prepara um estudo para você.
                  </p>
                </div>
                <FloatingField
                  id={fieldId('name')}
                  label="Nome"
                  value={values.name}
                  autoComplete="name"
                  error={errors.name}
                  onValueChange={(value) => update('name', value)}
                  onBlur={() => validateField('name')}
                />
                <div className="grid gap-5 sm:grid-cols-2 sm:gap-3.5">
                  <FloatingField
                    id={fieldId('phone')}
                    label="WhatsApp"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={15}
                    value={values.phone}
                    error={errors.phone}
                    onValueChange={(value) => update('phone', maskPhone(value))}
                    onBlur={() => validateField('phone')}
                  />
                  <InsuranceSelect
                    id={fieldId('insurance')}
                    label="Tipo de seguro"
                    value={values.insurance}
                    error={errors.insurance}
                    onValueChange={(slug) => update('insurance', slug)}
                    onBlur={() => validateField('insurance')}
                  />
                </div>
                <FloatingField
                  id={fieldId('message')}
                  label="Mensagem (opcional)"
                  multiline
                  value={values.message}
                  onValueChange={(value) => update('message', value)}
                />
                <ConsentCheckbox
                  id={fieldId('consent')}
                  checked={values.consent}
                  error={errors.consent}
                  onCheckedChange={(checked) => update('consent', checked)}
                />
                <button
                  type="submit"
                  aria-disabled={sending}
                  className={`${buttonClasses('primary')} relative mt-2 w-full overflow-hidden`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {sending ? (
                      <m.span
                        key="plane"
                        className="flex items-center gap-2.5"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={
                          reducedMotion
                            ? { opacity: 1, scale: 1 }
                            : {
                                opacity: [0, 1, 1, 0],
                                scale: [0.7, 1, 1, 0.9],
                                x: [0, 0, 24, 340],
                                y: [0, 0, -8, -72],
                                rotate: [0, -8, -12, -22],
                              }
                        }
                        transition={{
                          duration: FLIGHT_MS / 1000,
                          times: [0, 0.2, 0.4, 1],
                          ease: 'easeIn',
                        }}
                      >
                        <PaperPlane className="size-6" />
                        <span className="sr-only">Enviando</span>
                      </m.span>
                    ) : (
                      <m.span
                        key="label"
                        className="flex items-center gap-2.5"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                      >
                        Enviar pedido de cotação
                        <Icon name="arrow" className={buttonArrowClasses} />
                      </m.span>
                    )}
                  </AnimatePresence>
                </button>
                <p className="flex flex-wrap items-center gap-x-1.5 text-sm text-graphite">
                  Prefere conversar?
                  <a
                    href={whatsappUrl(contact.whatsapp.phone, contact.whatsapp.defaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand underline-offset-2 hover:underline"
                  >
                    Chame no WhatsApp
                  </a>
                </p>
              </m.form>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

function omitError(errors: QuoteErrors, field: QuoteField): QuoteErrors {
  const rest = { ...errors }

  delete rest[field]

  return rest
}
