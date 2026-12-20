import { useEffect } from 'react'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — VÉRVE ESTATES` : 'VÉRVE ESTATES — Beyond Address. Beyond Ordinary.'
  }, [title])
}
