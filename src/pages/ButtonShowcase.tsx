import { Button, type ButtonHierarchy, type ButtonSize } from '../components/Button'
import buttonStyles from '../components/Button/Button.module.css'
import styles from './ButtonShowcase.module.css'

const hierarchies: { id: ButtonHierarchy; label: string; onBrand?: boolean }[] = [
  { id: 'primary', label: 'Primary' },
  { id: 'secondary', label: 'Secondary' },
  { id: 'secondary-on-brand', label: 'Secondary on brand', onBrand: true },
  { id: 'tertiary', label: 'Tertiary' },
  { id: 'link-color', label: 'Link color' },
  { id: 'link-gray', label: 'Link gray' },
]

const sizes: ButtonSize[] = ['sm', 'md', 'lg', 'xl']

const states = [
  { id: 'default', label: 'Default' },
  { id: 'hover', label: 'Hover' },
  { id: 'focus', label: 'Focus' },
  { id: 'disabled', label: 'Disabled' },
  { id: 'loading', label: 'Loading' },
] as const

type StateId = (typeof states)[number]['id']

function stateClass(state: StateId): string | undefined {
  if (state === 'hover') return buttonStyles.forceHover
  if (state === 'focus') return buttonStyles.forceFocus
  if (state === 'loading') return buttonStyles.forceLoading
  return undefined
}

interface ShowcaseCellProps {
  hierarchy: ButtonHierarchy
  size: ButtonSize
  state: StateId
  iconOnly?: boolean
}

function ShowcaseCell({ hierarchy, size, state, iconOnly = false }: ShowcaseCellProps) {
  return (
    <div className={[styles.cell, iconOnly && styles.cellIconOnly].filter(Boolean).join(' ')}>
      <Button
        hierarchy={hierarchy}
        size={size}
        iconOnly={iconOnly}
        disabled={state === 'disabled'}
        isLoading={state === 'loading'}
        className={stateClass(state)}
        aria-label={iconOnly ? 'Button action' : undefined}
      >
        {iconOnly ? undefined : 'Button CTA'}
      </Button>
    </div>
  )
}

export function ButtonShowcase() {
  return (
    <div className={styles.showcase}>
      <header className={styles.header}>
        <h1 className={styles.title}>Buttons / Button</h1>
        <p className={styles.subtitle}>
          Full Figma matrix — 6 hierarchies × 5 states × 4 sizes × 2 icon modes
        </p>
      </header>

      {hierarchies.map((hierarchy) => (
        <section
          key={hierarchy.id}
          className={[styles.hierarchySection, hierarchy.onBrand && styles.onBrandSection]
            .filter(Boolean)
            .join(' ')}
        >
          <h2 className={styles.hierarchyTitle}>{hierarchy.label}</h2>

          <div className={styles.matrixScroll}>
            <div className={styles.matrix}>
              <div className={styles.matrixHeader}>
                <span className={styles.stateColHeader}>State</span>
                {sizes.map((size) => (
                  <span key={size} className={styles.sizeColHeader}>
                    {size}
                  </span>
                ))}
                <span className={styles.dividerCol} aria-hidden="true" />
                {sizes.map((size) => (
                  <span key={`${size}-icon`} className={styles.sizeColHeader}>
                    {size}
                    <span className={styles.iconOnlyBadge}>icon</span>
                  </span>
                ))}
              </div>

              {states.map((state) => (
                <div key={state.id} className={styles.matrixRow}>
                  <span className={styles.stateLabel}>{state.label}</span>
                  {sizes.map((size) => (
                    <ShowcaseCell
                      key={size}
                      hierarchy={hierarchy.id}
                      size={size}
                      state={state.id}
                    />
                  ))}
                  <span className={styles.dividerCol} aria-hidden="true" />
                  {sizes.map((size) => (
                    <ShowcaseCell
                      key={`${size}-icon`}
                      hierarchy={hierarchy.id}
                      size={size}
                      state={state.id}
                      iconOnly
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
