function InlineAlert({ children, onDismiss }) {
  if (!children) return null

  return (
    <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-800" role="alert">
      <span>{children}</span>
      {onDismiss && (
        <button className="px-1 text-lg leading-none" type="button" onClick={onDismiss} aria-label="Dismiss message">
          ×
        </button>
      )}
    </div>
  )
}

export default InlineAlert
