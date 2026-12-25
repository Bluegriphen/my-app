import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string
  hint?: ReactNode
  error?: string
  wrapperClassName?: string
}

const Input = ({
  id,
  label,
  hint,
  error,
  className = '',
  wrapperClassName = '',
  disabled,
  'aria-describedby': ariaDescribedBy,
  ...inputProps
}: InputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = hint ? `${inputId}-hint` : undefined
  const errorId = error ? `${inputId}-error` : undefined
  const describedBy = [ariaDescribedBy, hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={`flex w-full flex-col gap-1.5 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={inputId} className="text-[13px] font-semibold text-foreground">
          {label}
        </label>
      )}
      <input
        {...inputProps}
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : inputProps['aria-invalid']}
        aria-describedby={describedBy}
        className={`min-h-10 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60 ${error ? 'border-danger focus-visible:border-danger focus-visible:ring-danger-focus' : ''} ${className}`}
      />
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted-foreground">{hint}</p>
      )}
      {error && (
        <p id={errorId} className="text-xs text-danger" role="alert">{error}</p>
      )}
    </div>
  )
}

export default Input
