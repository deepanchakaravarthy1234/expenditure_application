"use client"

import { useState, useEffect, useMemo } from "react"
import Navigation from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import ExpenseItem from "@/components/expense-item"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import type { Expense } from "@/app/page"

export default function AnalyticsPage() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [timeFilter, setTimeFilter] = useState("all")
  const [showAllExpenses, setShowAllExpenses] = useState(false)

  // Load expenses from localStorage on component mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id)
    setExpenses(updatedExpenses)
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses))
  }

  // Filter expenses based on time period
  const filteredExpenses = useMemo(() => {
    const now = new Date()
    return expenses.filter((expense) => {
      const expenseDate = new Date(expense.date)

      switch (timeFilter) {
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
  }, [expenses, timeFilter])

  // Prepare data for charts
  const categoryData = useMemo(() => {
    const categoryTotals = filteredExpenses.reduce(
      (acc, expense) => {
        const category = expense.category || "Other"
        acc[category] = (acc[category] || 0) + expense.amount
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount: Number(amount.toFixed(2)),
    }))
  }, [filteredExpenses])

  const monthlyData = useMemo(() => {
    const monthlyTotals = filteredExpenses.reduce(
      (acc, expense) => {
        const date = new Date(expense.date)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
        acc[monthKey] = (acc[monthKey] || 0) + expense.amount
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(monthlyTotals)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, amount]) => ({
        month: new Date(month + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        amount: Number(amount.toFixed(2)),
      }))
  }, [filteredExpenses])

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const averageExpense = filteredExpenses.length > 0 ? totalAmount / filteredExpenses.length : 0

  const COLORS = ["#8b5cf6", "#dc2626", "#f59e0b", "#be123c", "#1f2937", "#059669", "#7c3aed", "#ea580c"]

  // Sort expenses by date for display
  const sortedExpenses = [...filteredExpenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const displayedExpenses = showAllExpenses ? sortedExpenses : sortedExpenses.slice(0, 10)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2 font-sans">Analytics</h1>
            <p className="text-muted-foreground">Insights into your spending patterns and trends</p>
          </div>

          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select time period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
            </SelectContent>
          </Select>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalAmount.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">{filteredExpenses.length} transactions</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Average Expense</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${averageExpense.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Per transaction</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Top Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {categoryData.length > 0 ? categoryData.sort((a, b) => b.amount - a.amount)[0]?.category : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">
                $
                {categoryData.length > 0
                  ? categoryData.sort((a, b) => b.amount - a.amount)[0]?.amount.toFixed(2)
                  : "0.00"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Category Breakdown */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="font-sans">Spending by Category</CardTitle>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="amount"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>

          {/* Monthly Trend */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="font-sans">Monthly Spending Trend</CardTitle>
            </CardHeader>
            <CardContent>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
                    <Line type="monotone" dataKey="amount" stroke="#8b5cf6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Category Bar Chart */}
        <Card className="glass-card border-0 mb-8">
          <CardHeader>
            <CardTitle className="font-sans">Category Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
                  <Bar dataKey="amount" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[400px] flex items-center justify-center text-muted-foreground">No data available</div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-sans">All Expenses ({filteredExpenses.length})</CardTitle>
              {sortedExpenses.length > 10 && (
                <Button variant="outline" onClick={() => setShowAllExpenses(!showAllExpenses)} className="text-sm">
                  {showAllExpenses ? "Show Less" : "Show All"}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {displayedExpenses.length > 0 ? (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {displayedExpenses.map((expense) => (
                  <ExpenseItem key={expense.id} expense={expense} onDelete={handleDeleteExpense} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No expenses found for this time period</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your filter or add some expenses</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
