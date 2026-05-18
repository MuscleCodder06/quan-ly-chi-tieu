import { BudgetProvider, useBudget } from './context/BudgetContext'
import { AppLayout } from './components/layout/AppLayout'
import { Dashboard } from './components/Dashboard'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { BudgetGoals } from './components/BudgetGoals'
import { Reports } from './components/Reports'

function AppContent() {
  const { view } = useBudget()

  const pages = {
    dashboard: <Dashboard />,
    add: <TransactionForm />,
    history: <TransactionList />,
    budget: <BudgetGoals />,
    reports: <Reports />,
  }

  return <AppLayout>{pages[view]}</AppLayout>
}

function App() {
  return (
    <BudgetProvider>
      <AppContent />
    </BudgetProvider>
  )
}

export default App
