export function PageLoader() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <span className="block h-px w-24 overflow-hidden bg-line">
        <span className="block h-full w-1/3 animate-[loader_1.2s_ease-in-out_infinite] bg-champagne" />
      </span>
      <style>{`@keyframes loader{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  )
}
