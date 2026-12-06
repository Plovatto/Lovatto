import { AnimatePresence, m } from 'motion/react'
import { type KeyboardEvent, useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { FieldError } from '@/components/contact/FieldError'
import {
  controlClasses,
  focusLineClasses,
  labelBaseClasses,
} from '@/components/contact/field-styles'
import { useListboxPlacement } from '@/components/hooks/useListboxPlacement'
import { Icon } from '@/components/icons/Icon'
import { useUi } from '@/i18n/CopyProvider'
import type { IconName } from '@/components/icons/icons'

const TYPEAHEAD_RESET_MS = 600

export interface SelectOption {
  value: string
  label: string
  icon?: IconName
}

export interface SelectFieldProps {
  id: string
  label: string
  value: string
  options: readonly SelectOption[]
  onValueChange: (value: string) => void
  onBlur?: () => void
  error?: string | undefined
}

export function SelectField({
  id,
  label,
  value,
  options,
  onValueChange,
  onBlur,
  error,
}: SelectFieldProps) {
  const ui = useUi()
  const uid = useId()
  const listId = `${uid}-list`
  const labelId = `${uid}-label`
  const errorId = `${id}-error`
  const optionId = (index: number) => `${uid}-option-${index}`

  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const typeahead = useRef({ buffer: '', timer: 0 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const close = useCallback(() => setOpen(false), [])
  const placement = useListboxPlacement(open, triggerRef, listRef, close)
  const fromTop = placement?.side !== 'top'

  const selectedIndex = options.findIndex((option) => option.value === value)
  const selected = options[selectedIndex]

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target) &&
        !listRef.current?.contains(event.target)
      ) {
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
    const option = options[index]

    if (option) {
      onValueChange(option.value)
    }

    setOpen(false)
  }

  const move = (next: number) => {
    setActive(Math.min(Math.max(next, 0), options.length - 1))
  }

  const handleTypeahead = (key: string) => {
    const state = typeahead.current
    window.clearTimeout(state.timer)
    state.buffer += key.toLowerCase()
    state.timer = window.setTimeout(() => {
      state.buffer = ''
    }, TYPEAHEAD_RESET_MS)

    const match = options.findIndex((option) => option.label.toLowerCase().startsWith(state.buffer))

    if (match === -1) {
      return
    }

    if (open) {
      setActive(match)
    } else {
      onValueChange(options[match]?.value ?? value)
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
          move(options.length - 1)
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

  return (
    <div ref={rootRef} className="relative">
      <div className="relative">
        <button
          ref={triggerRef}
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
          className={`peer ${controlClasses} flex cursor-pointer items-center justify-between gap-2 text-left ${open ? 'border-ink/40' : ''}`}
        >
          <span className="flex min-w-0 items-center gap-1.5 text-[15px]">
            {selected?.icon && (
              <Icon name={selected.icon} className="size-4 shrink-0 text-accent" />
            )}
            <span className={`truncate ${selected ? '' : 'text-graphite/45'}`}>
              {selected?.label ?? ui.quote.selectPlaceholder}
            </span>
          </span>
          <Icon
            name="chevron"
            className={`size-[18px] shrink-0 text-graphite transition-transform duration-200 ease-out-quart ${open ? 'rotate-180' : ''}`}
          />
        </button>
        <span id={labelId} className={`${labelBaseClasses} ${open || error ? 'text-accent' : ''}`}>
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`${focusLineClasses} ${open || error ? 'scale-x-100' : 'scale-x-0 peer-focus:scale-x-100'}`}
        />
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {open && (
                <m.ul
                  ref={listRef}
                  id={listId}
                  role="listbox"
                  aria-labelledby={labelId}
                  data-lenis-prevent
                  initial={{ opacity: 0, y: fromTop ? -6 : 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: fromTop ? -4 : 4, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.25, 1, 0.5, 1] }}
                  style={{
                    transformOrigin: fromTop ? 'top' : 'bottom',
                    top: placement?.top ?? 0,
                    left: placement?.left ?? 0,
                    width: placement?.width,
                    maxHeight: placement?.maxHeight,
                    visibility: placement ? 'visible' : 'hidden',
                  }}
                  className="fixed z-60 max-h-72 overflow-auto overscroll-contain rounded-xl border border-stone bg-paper p-1.5 shadow-[0_24px_48px_-16px_rgba(23,20,26,0.25)]"
                >
                  {options.map((option, index) => (
                    <li
                      key={option.value}
                      id={optionId(index)}
                      role="option"
                      aria-selected={option.value === value}
                      onPointerDown={(event) => event.preventDefault()}
                      onPointerUp={() => choose(index)}
                      onPointerMove={() => setActive(index)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink ${index === active ? 'bg-blush' : ''}`}
                    >
                      {option.icon && (
                        <Icon name={option.icon} className="size-[18px] shrink-0 text-accent" />
                      )}
                      <span className="flex-1">{option.label}</span>
                      {option.value === value && (
                        <Icon name="check" className="size-3.5 text-accent" />
                      )}
                    </li>
                  ))}
                </m.ul>
              )}
            </AnimatePresence>,
            document.body,
          )}
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
