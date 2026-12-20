import { useId, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { ArrowIcon } from '../ui/ArrowIcon'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Newsletter() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setStatus('loading')
    // Demonstration only — nothing is transmitted or stored.
    await new Promise((r) => setTimeout(r, 900))
    setStatus('done')
  }

  return (
    <div>
      <p className="eyebrow mb-4">The Private List</p>
      <p className="mb-6 max-w-sm text-sm leading-relaxed text-stone">
        Quarterly notes on new residences, many shared with our list before they are seen anywhere else.
      </p>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'done' ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 border-b border-champagne/60 pb-4 text-sm text-bone"
            role="status"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
            <span>
              Thank you — you’re on the list.
              <span className="mt-1 block text-xs text-stone">Demonstration only: no email was sent or stored.</span>
            </span>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0, y: -10 }} onSubmit={submit} noValidate className="relative">
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <div className="group flex items-center border-b border-line-strong transition-colors focus-within:border-champagne">
              <input
                id={id}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Your email address"
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-err` : undefined}
                className="h-12 flex-1 bg-transparent text-sm text-bone placeholder:text-stone/70 focus:outline-none"
              />
              <button type="submit" disabled={status === 'loading'} className="group flex h-12 items-center gap-2 pl-4 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-bone hover:text-champagne disabled:opacity-50">
                {status === 'loading' ? 'Joining…' : 'Subscribe'}
                <ArrowIcon />
              </button>
            </div>
            {error && (
              <p id={`${id}-err`} role="alert" className="mt-2 text-xs text-[#e0a39a]">
                {error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
