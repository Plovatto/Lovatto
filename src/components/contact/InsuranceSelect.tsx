import { AnimatePresence, m } from 'motion/react'
import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react'

import { FieldError } from '@/components/contact/FieldError'
import {
  controlClasses,
  labelBaseClasses,
  labelFloatedClasses,
} from '@/components/contact/field-styles'
import { Icon } from '@/components/icons/Icon'
import { insurances } from '@/data/insurances'

const TYPEAHEAD_RESET_MS = 600

interface InsuranceSelectProps {
  id: string
  label: string
  value: string
  onValueChange: (slug: string) => void
  onBlur?: () => void
  error?: string | undefined
}

export function InsuranceSelect({
  id,
  label,
  value,
  onValueChange,
  onBlur,
  error,
}: InsuranceSelectProps) {
  const uid = useId()
  const listId = `${uid}-list`
  const labelId = `${uid}-label`
  const errorId = `${id}-error`
  const optionId = (index: number) => `${uid}-option-${index}`

  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const typeahead = useRef({ buffer: '', timer: 0 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const selectedIndex = insurances.findIndex((insurance) => insurance.slug === value)
  const selected = insurances[selectedIndex]

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  useEffect(() => {
    if (open) {
      listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
    }
  }, [open, active])

  useEffect(() => {
    const state = typeahead.current

    return () => window.clearTimeout(state.timer)
  }, [])

  const openList = () => {
    setActive(Math.max(selectedIndex, 0))
    setOpen(true)
  }

  const choose = (index: number) => {
    const insurance = insurances[index]

    if (insurance) {
      onValueChange(insurance.slug)
    }

    setOpen(false)
  }

  const move = (next: number) => {
    setActive(Math.min(Math.max(next, 0), insurances.length - 1))
  }

  const handleTypeahead = (key: string) => {
    const state = typeahead.current
    window.clearTimeout(state.timer)
    state.buffer += key.toLowerCase()
    state.timer = window.setTimeout(() => {
      state.buffer = ''
    }, TYPEAHEAD_RESET_MS)

    const match = insurances.findIndex((insurance) =>
      insurance.name.toLowerCase().startsWith(state.buffer),
    )

    if (match === -1) {
      return
    }

    if (open) {
      setActive(match)
    } else {
      onValueChange(insurances[match]?.slug ?? value)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()

        if (open) {
          move(active + 1)
        } else {
          openList()
        }

        break
      case 'ArrowUp':
        event.preventDefault()

        if (open) {
          move(active - 1)
        } else {
          openList()
        }

        break
      case 'Home':
        if (open) {
          event.preventDefault()
          move(0)
        }

        break
      case 'End':
        if (open) {
          event.preventDefault()
          move(insurances.length - 1)
        }

        break
      case 'Enter':
      case ' ':
        event.preventDefault()

        if (open) {
          choose(active)
        } else {
          openList()
        }

        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          setOpen(false)
        }

        break
      case 'Tab':
        setOpen(false)
        break
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          handleTypeahead(event.key)
        }
    }
  }

  const floated = open || selected !== undefined

  return (
    <div ref={rootRef} className="relative">
      <div className="relative">
        <button
          type="button"
          id={id}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={`${labelId} ${id}`}
          aria-activedescendant={open ? optionId(active) : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          onBlur={onBlur}
          className={`${controlClasses} flex min-h-[58px] cursor-pointer items-center justify-between gap-2 text-left ${open ? 'border-brand shadow-[0_0_0_4px_rgba(214,41,46,0.12)]' : ''}`}
        >
          <span className="flex min-w-0 items-center gap-2">
            {selected && <Icon name={selected.icon} className="size-5 shrink-0 text-brand" />}
            <span className="truncate">{selected?.name}</span>
          </span>
          <Icon
            name="chevron"
            className={`size-[18px] shrink-0 text-graphite transition-transform duration-200 ease-out-quart ${open ? 'rotate-180' : ''}`}
          />
        </button>
        <span
          id={labelId}
          className={`${labelBaseClasses} ${floated ? labelFloatedClasses : ''} ${open ? 'text-brand' : ''}`}
        >
          {label}
        </span>
        <AnimatePresence>
          {open && (
            <m.ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-labelledby={labelId}
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.25, 1, 0.5, 1] }}
              style={{ transformOrigin: 'top' }}
              className="absolute top-full right-0 left-0 z-20 mt-2 max-h-72 overflow-auto rounded-2xl border border-stone bg-white p-1.5 shadow-[0_24px_48px_-16px_rgba(23,20,26,0.25)]"
            >
              {insurances.map((insurance, index) => (
                <li
                  key={insurance.slug}
                  id={optionId(index)}
                  role="option"
                  aria-selected={insurance.slug === value}
                  onPointerDown={(event) => event.preventDefault()}
                  onPointerUp={() => choose(index)}
                  onPointerMove={() => setActive(index)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-ink ${index === active ? 'bg-blush' : ''}`}
                >
                  <Icon name={insurance.icon} className="size-5 shrink-0 text-brand" />
                  <span className="flex-1">{insurance.name}</span>
                  {insurance.slug === value && (
                    <Icon name="check" className="size-3.5 text-brand" />
                  )}
                </li>
              ))}
            </m.ul>
          )}
        </AnimatePresence>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
