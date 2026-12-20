export type Errors<T> = Partial<Record<keyof T, string>>

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s.-]{7,20}$/

export interface InquiryValues {
  name: string
  email: string
  phone: string
  location: string
  budget: string
  message: string
}

export function validateInquiry(v: InquiryValues, { requireLocation = true, requireBudget = true } = {}): Errors<InquiryValues> {
  const e: Errors<InquiryValues> = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number, including country code.'
  if (requireLocation && !v.location.trim()) e.location = 'Tell us where you would like to live.'
  if (requireBudget && !v.budget) e.budget = 'Please select an indicative budget.'
  if (v.message.trim().length < 10) e.message = 'Please share a few words (at least 10 characters).'
  return e
}

/**
 * Demonstration submit. There is no backend: nothing is sent or stored.
 * It still behaves like a real request (latency + failure path) so the UI states are genuine.
 */
export async function demoSubmit(): Promise<void> {
  await new Promise((r) => setTimeout(r, 1400))
  if (!navigator.onLine) throw new Error('You appear to be offline. Please check your connection and try again.')
}
