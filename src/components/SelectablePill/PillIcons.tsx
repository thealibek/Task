import styles from './SelectablePill.module.css'

interface PillIconProps {
  className?: string
}

export function PillCheckIcon({ className }: PillIconProps) {
  return (
    <svg
      className={[styles.pillIcon, className].filter(Boolean).join(' ')}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.5L8 14L15.5 5.5"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Placeholder circle — Figma leading icon */
export function PillCircleIcon({ className }: PillIconProps) {
  return (
    <svg
      className={[styles.pillIcon, className].filter(Boolean).join(' ')}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8.33" stroke="currentColor" strokeWidth="1.67" />
    </svg>
  )
}

/** Close / dismiss — shown when selected */
export function PillCloseIcon({ className }: PillIconProps) {
  return (
    <svg
      className={[styles.pillIcon, className].filter(Boolean).join(' ')}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5"
        stroke="currentColor"
        strokeWidth="1.67"
        strokeLinecap="round"
      />
    </svg>
  )
}
