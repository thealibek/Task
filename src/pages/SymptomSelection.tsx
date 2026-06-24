import { SymptomsCard } from '../components/SymptomsCard'
import styles from './SymptomSelection.module.css'

export function SymptomSelection() {
  return (
    <div className={styles.page}>
      <SymptomsCard />
    </div>
  )
}
