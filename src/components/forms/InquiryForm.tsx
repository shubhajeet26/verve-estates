import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Check } from 'lucide-react'
import { TextField, TextAreaField, SelectInput } from '../ui/FormField'
import { Button } from '../ui/Button'
import { BUDGETS } from '../../data/site'
import { demoSubmit, validateInquiry, type Errors, type InquiryValues } from '../../lib/validation'
import { cn } from '../../lib/cn'

interface Props {
  /** When set, the form is about a specific residence (location + budget become optional context). */
  propertyName?: string
  submitLabel?: string
  className?: string
}

const ease = [0.22, 1, 0.36, 1] as const

export function InquiryForm({ propertyName, submitLabel = 'Send Enquiry', className }: Props) {
  const initial: InquiryValues = {
    name: '',
    email: '',
    phone: '',
    location: propertyName ?? '',
    budget: '',
    message: propertyName ? `I would like to arrange a private viewing of ${propertyName}.` : '',
  }
  const [values, setValues] = useState<InquiryValues>(initial)
  const [errors, setErrors] = useState<Errors<InquiryValues>>({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const [attempt, setAttempt] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)

  // The success panel is shorter than the form — keep it in view
  useEffect(() => {
    if (status !== 'success') return
    const t = setTimeout(() => {
      const top = wrapRef.current?.getBoundingClientRect().top ?? 0
      if (top < 80) wrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 450)
    return () => clearTimeout(t)
  }, [status])

  // After a failed submit has rendered, move focus to the first invalid field
  useEffect(() => {
    if (attempt) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [attempt])
  const opts = { requireLocation: !propertyName, requireBudget: !propertyName }

  const set = (k: keyof InquiryValues) => (e: { target: { value: string } }) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched) setErrors(validateInquiry(next, opts))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validateInquiry(values, opts)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setAttempt((a) => a + 1)
      return
    }
    setStatus('sending')
    setServerError('')
    try {
      await demoSubmit()
      setStatus('success')
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setTouched(false)
    setStatus('idle')
  }

  return (
    <div ref={wrapRef} className={cn('relative', className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-col items-start py-10"
            role="status"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne text-champagne"
            >
              <Check className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
            </motion.span>
            <h3 className="mt-8 font-serif text-4xl font-light">Thank you, {values.name.trim().split(' ')[0]}.</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              Your enquiry has been received by this demonstration. In a live deployment, a private client advisor would respond within one business day.
            </p>
            <p className="mt-4 border-l border-champagne/50 pl-4 text-xs text-stone/80">Demonstration only — no message was sent and no data was stored.</p>
            <button type="button" onClick={reset} className="link-underline mt-10 text-[0.68rem] font-semibold uppercase tracking-[0.22em]">
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
            aria-label={propertyName ? `Enquire about ${propertyName}` : 'Consultation request'}
          >
            <TextField label="Full name" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} required />
            <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} required />
            <TextField label="Phone number" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} error={errors.phone} optional />
            {propertyName ? (
              <SelectInput label="Indicative budget" value={values.budget} onChange={set('budget')} options={BUDGETS} optional error={errors.budget} />
            ) : (
              <TextField label="Interested location" value={values.location} onChange={set('location')} error={errors.location} required />
            )}
            {!propertyName && (
              <SelectInput className="sm:col-span-2" label="Property budget" value={values.budget} onChange={set('budget')} options={BUDGETS} error={errors.budget} required />
            )}
            <TextAreaField className="sm:col-span-2" label="Message" value={values.message} onChange={set('message')} error={errors.message} required />

            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="flex items-start gap-3 border border-[#e0a39a]/40 p-4 text-sm text-[#e0a39a] sm:col-span-2"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {serverError}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-5 pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-xs leading-relaxed text-stone/80">Demonstration form: nothing is transmitted or stored.</p>
              <Button type="submit" size="lg" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <span className="flex items-center gap-3">
                    <span className="h-3 w-3 animate-spin rounded-full border border-ink/30 border-t-ink" aria-hidden="true" />
                    Sending…
                  </span>
                ) : (
                  submitLabel
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
