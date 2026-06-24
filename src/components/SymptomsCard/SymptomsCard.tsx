import { useState } from 'react'
import { Button } from '../Button'
import { SelectablePill } from '../SelectablePill'
import styles from './SymptomsCard.module.css'

const SYMPTOMS = [
  'Brain fog',
  'Hot flashes',
  'Insomnia',
  'Anxiety',
  'Joint pain',
  'Fatigue',
] as const

export function SymptomsCard() {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const hasSelection = selected.size > 0

  const handlePillChange = (symptom: string, next: boolean) => {
    setSelected((prev) => {
      const copy = new Set(prev)
      if (next) copy.add(symptom)
      else copy.delete(symptom)
      return copy
    })
  }

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          Select the symptoms you&rsquo;re experiencing
        </h1>
        <p className={styles.subtitle}>
          Choose all that apply. You can update these anytime.
        </p>
      </header>

      <div
        className={styles.pillGroup}
        role="group"
        aria-label="Symptoms"
      >
        {SYMPTOMS.map((symptom) => (
          <SelectablePill
            key={symptom}
            size="sm"
            selected={selected.has(symptom)}
            onSelectedChange={(next) => handlePillChange(symptom, next)}
          >
            {symptom}
          </SelectablePill>
        ))}
      </div>

      <footer className={styles.footer}>
        <Button
          hierarchy="primary"
          size="lg"
          iconLeading={false}
          iconTrailing={false}
          disabled={!hasSelection}
          className={styles.cta}
        >
          Continue
        </Button>
      </footer>
    </article>
  )
}
