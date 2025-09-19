"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Expense } from "@/app/page"

const DownloadIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const FileTextIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
)

interface DataExportProps {
  expenses: Expense[]
}

export default function DataExport({ expenses }: DataExportProps) {
  const exportToCSV = () => {
    if (expenses.length === 0) return

    const headers = ["Date", "Description", "Amount", "Category"]
    const csvContent = [
      headers.join(","),
      ...expenses.map((expense) =>
        [expense.date, `"${expense.description}"`, expense.amount, expense.category || "Other"].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
  }

  const exportToJSON = () => {
    if (expenses.length === 0) return

    const jsonContent = JSON.stringify(expenses, null, 2)
    const blob = new Blob([jsonContent], { type: "application/json" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <Card className="glass-card hover-lift border-0">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
          <DownloadIcon />
          Export Data
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          onClick={exportToCSV}
          disabled={expenses.length === 0}
          className="w-full justify-start space-x-3 h-12 bg-primary hover:bg-primary/90 disabled:opacity-50"
        >
          <FileTextIcon />
          <span>Export as CSV</span>
        </Button>

        <Button
          onClick={exportToJSON}
          disabled={expenses.length === 0}
          variant="outline"
          className="w-full justify-start space-x-3 h-12 border-2 hover:bg-secondary/10 hover:border-secondary disabled:opacity-50 bg-transparent"
        >
          <FileTextIcon />
          <span>Export as JSON</span>
        </Button>

        {expenses.length === 0 && (
          <p className="text-sm text-muted-foreground text-center mt-2">No expenses to export</p>
        )}
      </CardContent>
    </Card>
  )
}
