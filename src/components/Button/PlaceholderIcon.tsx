import styles from './Button.module.css'

interface PlaceholderIconProps {
  className?: string
}

export function PlaceholderIcon({ className }: PlaceholderIconProps) {
  return (
    <svg
      className={[styles.icon, className].filter(Boolean).join(' ')}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8.33" stroke="currentColor" strokeWidth="1.67" />
    </svg>
  )
}
