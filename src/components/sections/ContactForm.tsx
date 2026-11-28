import { useState } from 'react'
import type { FormEvent } from 'react'
import { formatDate } from '../../lib/format'
import { openWhatsApp } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { CheckIcon, WhatsAppIcon } from '../ui/icons'

interface FormState {
  name: string
  guests: string
  date: string
  time: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const timeOptions = [
  ['17:00', '5:00 pm'],
  ['17:30', '5:30 pm'],
  ['18:00', '6:00 pm'],
  ['18:30', '6:30 pm'],
  ['19:00', '7:00 pm'],
  ['19:30', '7:30 pm'],
  ['20:00', '8:00 pm'],
  ['20:30', '8:30 pm'],
  ['21:00', '9:00 pm'],
  ['21:30', '9:30 pm'],
] as const

function getTodayValue(): string {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

const todayValue = getTodayValue()

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    guests: '2',
    date: '',
    time: '19:00',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'opened'>('idle')

  const update = <K extends keyof FormState,>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: undefined }))
    setStatus('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Please add your name.'
    }

    if (!form.date) {
      nextErrors.date = 'Please choose a date.'
    } else if (form.date < todayValue) {
      nextErrors.date = 'Please choose today or a later date.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      const firstInvalid = nextErrors.name ? 'enquiry-name' : 'enquiry-date'
      document.getElementById(firstInvalid)?.focus()
      return
    }

    const timeLabel =
      timeOptions.find(([value]) => value === form.time)?.[1] ?? form.time

    const message = [
      'Hello Maison Lumière — demo table enquiry.',
      '',
      `Name: ${form.name.trim()}`,
      `Guests: ${form.guests}`,
      `Date: ${formatDate(form.date)}`,
      `Time: ${timeLabel}`,
      form.message.trim() ? `Note: ${form.message.trim()}` : '',
      '',
      'Sent from the portfolio demo website. This is a fictional enquiry.',
    ]
      .filter(Boolean)
      .join('\n')

    openWhatsApp(message)
    setStatus('opened')
  }

  return (
    <div className="border border-line bg-ivory p-6 shadow-[0_30px_70px_-50px_rgba(23,19,15,0.55)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl text-ink">Plan a visit</h3>
        <span className="rounded-full border border-gold/40 bg-cream/70 px-2.5 py-1 text-[0.5625rem] uppercase tracking-[0.16em] text-stone">
          Demo enquiry
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-stone">
        This form opens WhatsApp with your details already written out. It does
        not create a booking, send an email, or store any data.
      </p>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Name <span className="text-burgundy" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
            placeholder="Your name"
            className="field mt-2"
          />
          {errors.name ? (
            <p
              id="enquiry-name-error"
              className="mt-1.5 text-xs text-[#a12b2b]"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-guests"
              className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Guests
            </label>
            <select
              id="enquiry-guests"
              name="guests"
              value={form.guests}
              onChange={(event) => update('guests', event.target.value)}
              className="field mt-2"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                <option key={count} value={String(count)}>
                  {count} {count === 1 ? 'guest' : 'guests'}
                </option>
              ))}
              <option value="9+">9+ guests</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="enquiry-date"
              className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Date <span className="text-burgundy" aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-date"
              name="date"
              type="date"
              required
              min={todayValue}
              value={form.date}
              onChange={(event) => update('date', event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={
                errors.date ? 'enquiry-date-error' : undefined
              }
              className="field mt-2"
            />
            {errors.date ? (
              <p
                id="enquiry-date-error"
                className="mt-1.5 text-xs text-[#a12b2b]"
              >
                {errors.date}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-time"
            className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Preferred time
          </label>
          <select
            id="enquiry-time"
            name="time"
            value={form.time}
            onChange={(event) => update('time', event.target.value)}
            className="field mt-2"
          >
            {timeOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Anything we should know?{' '}
            <span className="normal-case tracking-normal text-stone">
              (optional)
            </span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            value={form.message}
            onChange={(event) => update('message', event.target.value)}
            placeholder="Allergies, a celebration, a favourite table…"
            className="field mt-2 resize-y"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          icon={<WhatsAppIcon className="h-4 w-4" />}
        >
          Open WhatsApp enquiry
        </Button>

        <p className="text-center text-[0.6875rem] leading-relaxed text-stone">
          The WhatsApp number is fictional. Nothing is sent until you press
          send inside WhatsApp.
        </p>

        {status === 'opened' ? (
          <div
            role="status"
            className={cn(
              'flex items-start gap-2.5 rounded-sm border border-olive/30 bg-olive/5 p-3 text-xs leading-relaxed text-ink',
            )}
          >
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
            <span>
              WhatsApp should open in a new tab with your details. Nothing was
              sent or stored by this site.
            </span>
          </div>
        ) : null}
      </form>
    </div>
  )
}
