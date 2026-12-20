import { Fragment, type ElementType, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface Props {
  /** Use `\n` to force line breaks. */
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Optional words (exact match) to render in champagne italic */
  accent?: string[]
  children?: ReactNode
  id?: string
}

/**
 * Splits text into masked words. GSAP (via useReveal) animates `.split-inner`.
 * Screen readers get the plain string through aria-label.
 */
export function SplitText({ text, as: Tag = 'h2', className, delay, accent = [], id }: Props) {
  const lines = text.split('\n')
  return (
    <Tag id={id} className={cn(className)} data-reveal="lines" data-delay={delay} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(' ').map((word, wi, arr) => (
            <Fragment key={wi}>
              <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                <span
                  className={cn(
                    'split-inner inline-block will-change-transform',
                    accent.includes(word.replace(/[.,]/g, '')) && 'italic text-champagne',
                  )}
                >
                  {word}
                </span>
              </span>
              {wi < arr.length - 1 && ' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  )
}
