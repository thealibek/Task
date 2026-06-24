import {
  type ButtonHTMLAttributes,
  type ReactNode,
  forwardRef,
} from 'react'
import { ButtonLoadingSpinner } from './ButtonLoadingSpinner'
import { PlaceholderIcon } from './PlaceholderIcon'
import styles from './Button.module.css'

export type ButtonHierarchy =
  | 'primary'
  | 'secondary'
  | 'secondary-on-brand'
  | 'tertiary'
  | 'link-color'
  | 'link-gray'

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

const hierarchyClassMap: Record<ButtonHierarchy, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  'secondary-on-brand': styles.secondaryOnBrand,
  tertiary: styles.tertiary,
  'link-color': styles.linkColor,
  'link-gray': styles.linkGray,
}

const filledHierarchies = new Set<ButtonHierarchy>([
  'primary',
  'secondary',
  'secondary-on-brand',
])

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  hierarchy?: ButtonHierarchy
  size?: ButtonSize
  iconLeading?: ReactNode
  iconTrailing?: ReactNode
  iconOnly?: boolean
  isLoading?: boolean
  loadingText?: string
  showLoadingText?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      hierarchy = 'primary',
      size = 'md',
      iconLeading,
      iconTrailing,
      iconOnly = false,
      isLoading = false,
      loadingText = 'Submitting...',
      showLoadingText = true,
      className,
      type = 'button',
      children,
      disabled,
      ...props
    },
    ref,
  ) {
    const isDisabled = disabled || isLoading
    const hasShadow = filledHierarchies.has(hierarchy) && !isDisabled

    const leadingIcon = iconLeading ?? <PlaceholderIcon />
    const trailingIcon = iconTrailing ?? <PlaceholderIcon />

    const classes = [
      styles.button,
      styles[size],
      hierarchyClassMap[hierarchy],
      iconOnly && styles.iconOnly,
      hasShadow && styles.hasShadow,
      isLoading && styles.loading,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const label = iconOnly ? null : (
      <span className={styles.label}>
        {isLoading && showLoadingText ? loadingText : children}
      </span>
    )

    const iconOnlyContent =
      iconLeading != null && iconLeading !== false
        ? iconLeading
        : typeof children !== 'string' && children
          ? children
          : <PlaceholderIcon />

    const content = iconOnly ? (
      isLoading ? <ButtonLoadingSpinner /> : iconOnlyContent
    ) : isLoading ? (
      <>
        <ButtonLoadingSpinner />
        {showLoadingText && label}
      </>
    ) : (
      <>
        {leadingIcon}
        {label}
        {trailingIcon}
      </>
    )

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {content}
      </button>
    )
  },
)

Button.displayName = 'Button'

/** @deprecated Use `hierarchy` instead */
export type ButtonVariant = ButtonHierarchy
