import styles from './SelectablePill.module.css'

export function PillLoadingSpinner() {
  return (
    <svg
      className={[styles.pillIcon, styles.pillSpinner].filter(Boolean).join(' ')}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="10"
        r="8"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.3"
      />
      <path
        d="M10 2a8 8 0 0 1 8 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
