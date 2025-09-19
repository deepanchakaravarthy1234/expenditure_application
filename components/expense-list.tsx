"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ExpenseItem from "@/components/expense-item"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
}

const ReceiptIcon = () => (
  <svg className="h-12 w-12 mx-auto mb-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
)

export default function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-xl text-foreground">Recent Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <ReceiptIcon />
            <p className="text-muted-foreground text-lg mb-2">No expenses recorded yet</p>
            <p className="text-sm text-muted-foreground">Add your first expense to get started!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Sort expenses by date (newest first)
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card className="glass-card border-0">
      <CardHeader>
        <CardTitle className="text-xl text-foreground">Recent Expenses ({expenses.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {sortedExpenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDeleteExpense} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
