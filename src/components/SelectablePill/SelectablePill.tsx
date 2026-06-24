import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useState,
  forwardRef,
} from 'react'
import { Button, type ButtonProps, type ButtonSize } from '../Button'
import { PillCheckIcon, PillCircleIcon, PillCloseIcon } from './PillIcons'
import { PillLoadingSpinner } from './PillLoadingSpinner'
import styles from './SelectablePill.module.css'

export type SelectablePillVariant = 'outline' | 'soft'
export type SelectablePillSize = ButtonSize

const sizeClassMap: Record<SelectablePillSize, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
}

export interface SelectablePillProps
  extends Omit<
    ButtonProps,
    'hierarchy' | 'isLoading' | 'iconLeading' | 'iconTrailing'
  > {
  variant?: SelectablePillVariant
  iconLeading?: ReactNode
  iconTrailing?: ReactNode
  /** Figma: placeholder circle on the left */
  leadingIcon?: boolean
  /** Figma: close icon on the right (hidden when disabled) */
  closeIcon?: boolean
  /** Empty circle when off, check when on */
  radioLeading?: boolean
  /** @deprecated Use radioLeading */
  checkOnSelect?: boolean
  /** @deprecated Use closeIcon */
  closeWhenSelected?: boolean
  isLoading?: boolean
  skeleton?: boolean
  selected?: boolean
  defaultSelected?: boolean
  onSelectedChange?: (selected: boolean) => void
}

function resolveIconOnlyContent(
  isSelected: boolean,
  isLoading: boolean,
  iconLeading?: ReactNode,
): ReactNode {
  if (isLoading) {
    return <PillLoadingSpinner />
  }
  if (iconLeading != null && iconLeading !== false) {
    return iconLeading
  }
  return isSelected ? <PillCheckIcon /> : <PillCircleIcon />
}

function resolveLeadingIcon(
  isSelected: boolean,
  showLeading: boolean,
  useCheckOnSelect: boolean,
  isLoading: boolean,
  isDisabled: boolean,
  iconLeading?: ReactNode,
): ReactNode | false {
  if (isLoading) {
    return <PillLoadingSpinner />
  }
  if (iconLeading != null && iconLeading !== false) {
    return iconLeading
  }
  if (!showLeading) {
    return false
  }
  if (useCheckOnSelect && isSelected) {
    return <PillCheckIcon />
  }
  return (
    <PillCircleIcon
      className={isDisabled ? styles.pillIconMuted : undefined}
    />
  )
}

function resolveTrailingIcon(
  showClose: boolean,
  isDisabled: boolean,
  iconTrailing?: ReactNode,
): ReactNode | false {
  if (isDisabled) {
    return false
  }
  if (showClose) {
    return <PillCloseIcon />
  }
  if (iconTrailing != null && iconTrailing !== false) {
    return iconTrailing
  }
  return false
}

export const SelectablePill = forwardRef<HTMLButtonElement, SelectablePillProps>(
  function SelectablePill(
    {
      variant = 'outline',
      iconLeading,
      iconTrailing,
      leadingIcon = false,
      closeIcon = false,
      radioLeading = false,
      checkOnSelect = false,
      closeWhenSelected = false,
      isLoading = false,
      skeleton = false,
      size = 'sm',
      iconOnly = false,
      selected: selectedProp,
      defaultSelected = false,
      onSelectedChange,
      className,
      type = 'button',
      children,
      onClick,
      disabled,
      ...props
    },
    ref,
  ) {
    const showRadio = radioLeading || checkOnSelect
    const showLeading = leadingIcon || showRadio || iconLeading != null
    const showClose = closeIcon || closeWhenSelected
    const useCheckOnSelect = showRadio && !leadingIcon

    const [internalSelected, setInternalSelected] = useState(defaultSelected)
    const isControlled = selectedProp !== undefined
    const isSelected = isControlled ? selectedProp : internalSelected
    const isDisabled = disabled || isLoading

    const handleClick = useCallback(
      (event: MouseEvent<HTMLButtonElement>) => {
        if (isDisabled || skeleton) return

        const next = !isSelected
        if (!isControlled) {
          setInternalSelected(next)
        }
        onSelectedChange?.(next)
        onClick?.(event)
      },
      [isDisabled, skeleton, isControlled, isSelected, onClick, onSelectedChange],
    )

    if (skeleton) {
      return (
        <div
          className={[
            styles.skeleton,
            sizeClassMap[size],
            iconOnly && styles.iconOnly,
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
        />
      )
    }

    const classes = [
      styles.pill,
      sizeClassMap[size],
      iconOnly && styles.iconOnly,
      styles[variant],
      isSelected && styles.selected,
      disabled && !isLoading && styles.disabled,
      isLoading && styles.loading,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const trailingVisible =
      showClose && (!closeWhenSelected || isSelected || closeIcon)

    return (
      <Button
        ref={ref}
        type={type}
        hierarchy="tertiary"
        size={size}
        iconOnly={iconOnly}
        iconLeading={
          iconOnly
            ? resolveIconOnlyContent(isSelected, isLoading, iconLeading)
            : resolveLeadingIcon(
                isSelected,
                showLeading,
                useCheckOnSelect,
                isLoading,
                Boolean(disabled),
                iconLeading,
              )
        }
        iconTrailing={
          iconOnly
            ? false
            : resolveTrailingIcon(trailingVisible, Boolean(disabled), iconTrailing)
        }
        className={classes}
        aria-pressed={isSelected}
        aria-busy={isLoading || undefined}
        disabled={isDisabled}
        onClick={handleClick}
        {...props}
      >
        {iconOnly ? undefined : children}
      </Button>
    )
  },
)

SelectablePill.displayName = 'SelectablePill'

export { PillCheckIcon, PillCircleIcon, PillCloseIcon }
