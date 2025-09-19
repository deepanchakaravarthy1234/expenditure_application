"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import ExpenseItem from "@/components/expense-item" // Import ExpenseItem component
import ExpenseFilter from "@/components/expense-filter"
import BudgetTracker from "@/components/budget-tracker"
import DataExport from "@/components/data-export"

export interface Expense {
  id: string
  date: string
  amount: number
  description: string
  category?: string
}

const PlusIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v8m-4-4h8" />
  </svg>
)

const TrendingUpIcon = () => (
  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
)

const DollarIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
  </svg>
)

const CalendarIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const ReceiptIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 012-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
)

const ArrowUpRightIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([])

  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  const handleFilterChange = (filters: {
    search: string
    category: string
    dateRange: string
    minAmount: string
    maxAmount: string
  }) => {
    let filtered = [...expenses]

    if (filters.search) {
      filtered = filtered.filter((expense) => expense.description.toLowerCase().includes(filters.search.toLowerCase()))
    }

    if (filters.category !== "all") {
      filtered = filtered.filter((expense) => expense.category === filters.category)
    }

    if (filters.dateRange !== "all") {
      const now = new Date()
      filtered = filtered.filter((expense) => {
        const expenseDate = new Date(expense.date)
        switch (filters.dateRange) {
          case "today":
            return expenseDate.toDateString() === now.toDateString()
          case "week":
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
            return expenseDate >= weekAgo
          case "month":
            return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
          case "year":
            return expenseDate.getFullYear() === now.getFullYear()
          default:
            return true
        }
      })
    }

    if (filters.minAmount) {
      filtered = filtered.filter((expense) => expense.amount >= Number.parseFloat(filters.minAmount))
    }
    if (filters.maxAmount) {
      filtered = filtered.filter((expense) => expense.amount <= Number.parseFloat(filters.maxAmount))
    }

    setFilteredExpenses(filtered)
  }

  useEffect(() => {
    setFilteredExpenses(expenses)
  }, [expenses])

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const thisMonthExpenses = expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date)
      const now = new Date()
      return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
    })
    .reduce((sum, expense) => sum + expense.amount, 0)

  const recentExpenses = filteredExpenses
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  const averageDailySpending = thisMonthExpenses / new Date().getDate()

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id)
    setExpenses(updatedExpenses)
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-6 py-8 max-w-7xl animate-fade-in">
        <header className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3 font-sans">
                Dashboard
              </h1>
              <p className="text-lg text-muted-foreground">Overview of your expenses and financial activity</p>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
              <CalendarIcon />
              <span>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </header>

        <ExpenseFilter onFilterChange={handleFilterChange} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="glass-card hover-lift animate-slide-up border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Total Expenses
              </CardTitle>
              <div className="p-2 bg-primary/10 rounded-lg">
                <DollarIcon />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-1">${totalExpenses.toFixed(2)}</div>
              <p className="text-sm text-muted-foreground flex items-center">
                <TrendingUpIcon />
                <span className="ml-1">All time spending</span>
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift animate-slide-up border-0" style={{ animationDelay: "0.1s" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                This Month
              </CardTitle>
              <div className="p-2 bg-secondary/10 rounded-lg">
                <CalendarIcon />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-1">${thisMonthExpenses.toFixed(2)}</div>
              <p className="text-sm text-muted-foreground flex items-center">
                <ArrowUpRightIcon />
                <span className="ml-1">Current month</span>
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift animate-slide-up border-0" style={{ animationDelay: "0.2s" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Transactions
              </CardTitle>
              <div className="p-2 bg-accent/10 rounded-lg">
                <ReceiptIcon />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-1">{expenses.length}</div>
              <p className="text-sm text-muted-foreground flex items-center">
                <TrendingUpIcon />
                <span className="ml-1">Total recorded</span>
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift animate-slide-up border-0" style={{ animationDelay: "0.3s" }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Daily Average
              </CardTitle>
              <div className="p-2 bg-destructive/10 rounded-lg">
                <TrendingUpIcon />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground mb-1">${averageDailySpending.toFixed(2)}</div>
              <p className="text-sm text-muted-foreground flex items-center">
                <CalendarIcon />
                <span className="ml-1">This month avg</span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <Card
            className="xl:col-span-2 glass-card hover-lift animate-slide-up border-0"
            style={{ animationDelay: "0.4s" }}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold text-foreground">
                  {filteredExpenses.length !== expenses.length ? "Filtered Expenses" : "Recent Expenses"}
                </CardTitle>
                <Link href="/analytics">
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                    View All
                    <ArrowUpRightIcon />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {recentExpenses.length > 0 ? (
                <div className="space-y-4">
                  {recentExpenses.map((expense, index) => (
                    <div
                      key={expense.id}
                      className="animate-scale-in"
                      style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                    >
                      <ExpenseItem expense={expense} onDelete={handleDeleteExpense} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <ReceiptIcon />
                  <p className="text-muted-foreground text-lg">No expenses found</p>
                  <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or add some expenses</p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="xl:col-span-2 space-y-6">
            <div className="animate-slide-up" style={{ animationDelay: "0.5s" }}>
              <BudgetTracker totalExpenses={thisMonthExpenses} />
            </div>

            <div className="animate-slide-up" style={{ animationDelay: "0.6s" }}>
              <DataExport expenses={expenses} />
            </div>

            <Card className="glass-card hover-lift animate-slide-up border-0" style={{ animationDelay: "0.7s" }}>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-foreground">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/add">
                  <Button className="w-full justify-start space-x-3 h-14 text-base font-semibold bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-orange">
                    <div className="p-1 bg-white/20 rounded-md">
                      <PlusIcon />
                    </div>
                    <span>Add New Expense</span>
                  </Button>
                </Link>
                <Link href="/analytics">
                  <Button
                    variant="outline"
                    className="w-full justify-start space-x-3 h-14 text-base font-semibold border-2 hover:bg-secondary/10 hover:border-secondary transition-all duration-300 bg-transparent hover-glow"
                  >
                    <div className="p-1 bg-secondary/10 rounded-md">
                      <TrendingUpIcon />
                    </div>
                    <span>View Analytics</span>
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button
                    variant="outline"
                    className="w-full justify-start space-x-3 h-14 text-base font-semibold border-2 hover:bg-accent/10 hover:border-accent transition-all duration-300 bg-transparent hover-bounce"
                  >
                    <div className="p-1 bg-accent/10 rounded-md">
                      <ReceiptIcon />
                    </div>
                    <span>Manage Categories</span>
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
