"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import ExpenseForm from "@/components/expense-form"
import { Card, CardContent } from "@/components/ui/card"
const CheckCircleIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

import type { Expense } from "@/app/page"

export default function AddExpensePage() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [showSuccess, setShowSuccess] = useState(false)
  const router = useRouter()

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    if (expenses.length > 0) {
      localStorage.setItem("expenses", JSON.stringify(expenses))
    }
  }, [expenses])

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses((prev) => [...prev, newExpense])

    // Show success message
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 font-[family-name:var(--font-space-grotesk)]">
            Add Expense
          </h1>
          <p className="text-muted-foreground">Record a new expense to track your spending</p>
        </header>

        {/* Success Message */}
        {showSuccess && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2 text-green-800">
                <CheckCircleIcon />
                <span className="font-medium">Expense added successfully!</span>
              </div>
            </CardContent>
          </Card>
        )}

        <ExpenseForm onAddExpense={addExpense} />
      </div>
    </div>
  )
}
