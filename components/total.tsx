"use client"

import { Card, CardContent } from "@/components/ui/card"
const TrendingUpIcon = () => (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
)

import type { Expense } from "@/app/page"

interface TotalProps {
  expenses: Expense[]
}

export default function Total({ expenses }: TotalProps) {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <Card className="bg-accent/10 border-accent/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-center gap-3">
          <TrendingUpIcon />
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
            <p className="text-3xl font-bold text-accent">{formatAmount(totalAmount)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
