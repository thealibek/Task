import { useState } from 'react'
import { ButtonShowcase } from './pages/ButtonShowcase'
import { SelectablePillShowcase } from './pages/SelectablePillShowcase'
import { SymptomSelection } from './pages/SymptomSelection'
import './App.css'

type Page = 'mini-ui' | 'button' | 'pill'

function App() {
  const [page, setPage] = useState<Page>('mini-ui')

  return (
    <main className="app">
      <nav className="nav" aria-label="Showcase sections">
        <button
          type="button"
          className={page === 'mini-ui' ? 'navLink active' : 'navLink'}
          aria-current={page === 'mini-ui' ? 'page' : undefined}
          onClick={() => setPage('mini-ui')}
        >
          Mini UI
        </button>
        <button
          type="button"
          className={page === 'button' ? 'navLink active' : 'navLink'}
          aria-current={page === 'button' ? 'page' : undefined}
          onClick={() => setPage('button')}
        >
          Button
        </button>
        <button
          type="button"
          className={page === 'pill' ? 'navLink active' : 'navLink'}
          aria-current={page === 'pill' ? 'page' : undefined}
          onClick={() => setPage('pill')}
        >
          Selectable Pill
        </button>
      </nav>

      {page === 'mini-ui' && <SymptomSelection />}
      {page === 'button' && <ButtonShowcase />}
      {page === 'pill' && <SelectablePillShowcase />}
    </main>
  )
}

export default App
