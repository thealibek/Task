import { useState } from 'react'
import {
  SelectablePill,
  type SelectablePillSize,
} from '../components/SelectablePill'
import pillStyles from '../components/SelectablePill/SelectablePill.module.css'
import styles from './SelectablePillShowcase.module.css'

const sizes: SelectablePillSize[] = ['sm', 'md', 'lg', 'xl']

const matrixRows = [
  {
    id: 'default',
    label: 'Default',
    props: {},
  },
  {
    id: 'selected',
    label: 'Selected',
    props: { selected: true },
  },
  {
    id: 'selected-focus',
    label: 'Selected · Focus',
    props: {
      selected: true,
      className: pillStyles.forceFocusSelected,
      tabIndex: 0,
    },
  },
  {
    id: 'loading',
    label: 'Loading',
    props: { isLoading: true },
  },
  {
    id: 'default-focus',
    label: 'Default · Focus',
    props: {
      className: pillStyles.forceFocusDefault,
      tabIndex: 0,
    },
  },
  {
    id: 'disabled',
    label: 'Disabled',
    props: { disabled: true },
  },
] as const

export function SelectablePillShowcase() {
  const [selected, setSelected] = useState(false)

  return (
    <div className={styles.showcase}>
      <header className={styles.header}>
        <h1 className={styles.title}>Selectable Pill</h1>
        <p className={styles.subtitle}>
          Figma component set — 6 states × 4 sizes (leading icon + close)
        </p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Component matrix</h2>

        <div className={styles.componentSet} data-figma-node="26553:622">
          <div className={styles.sizeMatrix}>
            <div className={styles.sizeMatrixHeader}>
              <span className={styles.sizeMatrixCorner} />
              {sizes.map((size) => (
                <span key={size} className={styles.sizeColHeader}>
                  {size}
                </span>
              ))}
            </div>

            {matrixRows.map((row) => (
              <div key={row.id} className={styles.sizeMatrixRow}>
                <span className={styles.stateLabel}>{row.label}</span>
                {sizes.map((size) => (
                  <div key={size} className={styles.sizeCell}>
                    <SelectablePill
                      size={size}
                      leadingIcon
                      closeIcon
                      {...row.props}
                    >
                      Brain fog
                    </SelectablePill>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Interactive</h2>
        <p className={styles.hint}>Toggle selected — matches Figma Hierarchy property</p>
        <SelectablePill
          leadingIcon
          closeIcon
          selected={selected}
          onSelectedChange={setSelected}
        >
          Brain fog
        </SelectablePill>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Label only</h2>
        <p className={styles.hint}>Used in Mini UI card — no leading / close icons</p>
        <div className={styles.pillGroup}>
          <SelectablePill selected={selected} onSelectedChange={setSelected}>
            Brain fog
          </SelectablePill>
          <SelectablePill>Hot flashes</SelectablePill>
        </div>
      </section>
    </div>
  )
}
