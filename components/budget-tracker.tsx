"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

const TargetIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
)

const TrendingUpIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
)

interface BudgetTrackerProps {
  totalExpenses: number
}

export default function BudgetTracker({ totalExpenses }: BudgetTrackerProps) {
  const [monthlyBudget, setMonthlyBudget] = useState<number>(0)
  const [isEditing, setIsEditing] = useState(false)
  const [budgetInput, setBudgetInput] = useState("")

  useEffect(() => {
    const savedBudget = localStorage.getItem("monthlyBudget")
    if (savedBudget) {
      setMonthlyBudget(Number.parseFloat(savedBudget))
    }
  }, [])

  const handleSaveBudget = () => {
    const budget = Number.parseFloat(budgetInput)
    if (!isNaN(budget) && budget > 0) {
      setMonthlyBudget(budget)
      localStorage.setItem("monthlyBudget", budget.toString())
      setIsEditing(false)
      setBudgetInput("")
    }
  }

  const budgetUsed = monthlyBudget > 0 ? (totalExpenses / monthlyBudget) * 100 : 0
  const remainingBudget = monthlyBudget - totalExpenses
  const isOverBudget = totalExpenses > monthlyBudget && monthlyBudget > 0

  return (
    <Card className="glass-card hover-lift border-0">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
          <TargetIcon />
          Monthly Budget
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isEditing ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Budget</span>
              <span className="text-lg font-semibold">${monthlyBudget.toFixed(2)}</span>
            </div>

            {monthlyBudget > 0 && (
              <>
                <Progress
                  value={Math.min(budgetUsed, 100)}
                  className={`h-3 ${isOverBudget ? "bg-destructive/20" : "bg-primary/20"}`}
                />

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-muted-foreground">Spent</div>
                    <div className={`font-semibold ${isOverBudget ? "text-destructive" : "text-foreground"}`}>
                      ${totalExpenses.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-muted-foreground">Remaining</div>
                    <div className={`font-semibold ${isOverBudget ? "text-destructive" : "text-primary"}`}>
                      ${remainingBudget.toFixed(2)}
                    </div>
                  </div>
                </div>

                {isOverBudget && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-center">
                    <div className="text-destructive font-semibold flex items-center justify-center gap-1">
                      <TrendingUpIcon />
                      Over Budget!
                    </div>
                    <div className="text-sm text-destructive/80 mt-1">
                      You've exceeded your budget by ${(totalExpenses - monthlyBudget).toFixed(2)}
                    </div>
                  </div>
                )}
              </>
            )}

            <Button
              onClick={() => setIsEditing(true)}
              variant="outline"
              className="w-full border-2 hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              {monthlyBudget > 0 ? "Update Budget" : "Set Budget"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Input
              placeholder="Enter monthly budget"
              type="number"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="bg-input/50 border-border/50 focus:border-primary"
            />
            <div className="flex gap-2">
              <Button onClick={handleSaveBudget} className="flex-1 bg-primary hover:bg-primary/90">
                Save
              </Button>
              <Button
                onClick={() => {
                  setIsEditing(false)
                  setBudgetInput("")
                }}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
