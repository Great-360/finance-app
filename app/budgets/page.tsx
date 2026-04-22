"use client"
import { useState, useEffect } from 'react'
import { Plus, X, CheckCircle } from "lucide-react";
import { CATEGORIES } from "@/types/transactionTypes"
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const budgetCategories = CATEGORIES.filter((c : string) => c !== "All Transactions");
 
interface Budget {
  category: string;
  maxSpend: number;
}

const Budgets = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [maxSpend, setMaxSpend] = useState(0);
  const [currentBudget, setCurrentBudget] = useState<Budget | null>(null);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem('current-budget');
      if (saved) {
        const parsed = JSON.parse(saved) as Budget;
        setCurrentBudget(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || maxSpend <= 0) return alert("Please fill all fields correctly.");

    const budget: Budget = { category: selectedCategory, maxSpend };
    localStorage.setItem('current-budget', JSON.stringify(budget));
    setCurrentBudget(budget);
    setShowForm(false);
    setSelectedCategory("");
    setMaxSpend(0);
    setSuccessMsg("Budget set successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleCancel = () => {
    setShowForm(false);
    setSelectedCategory("");
    setMaxSpend(0);
  };

  return (
    <div className='flex-1 min-w-0 p-6'>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Budgets</h1>
        {!showForm && (
          <Button 
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            Add Budget
          </Button>
        )}
      </div>

      {successMsg && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-xl flex items-center gap-2">
          <CheckCircle size={20} />
          {successMsg}
        </div>
      )}

      {currentBudget && !showForm && (
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="text-lg font-semibold text-gray-900">
              Current Budget: <span className="text-gray-600">{currentBudget.category}</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              Max Spend: ${currentBudget.maxSpend.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      )}

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Add New Budget</CardTitle>
            <CardDescription>
              Choose a category to set a spending budget. These categories can help you monitor spending.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit} className="space-y-6">
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select 
                    id="category"
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors"
                    required
                  >
                    <option value="">Select a category</option>
                    {budgetCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="maxSpend" className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Spend
                  </label>
                  <input 
                    id="maxSpend"
                    type="number" 
                    min="0.01" 
                    step="0.01"
                    placeholder="$1000.00"
                    value={maxSpend || ''} 
                    onChange={(e) => setMaxSpend(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-colors"
                    required
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-3 p-6 border-t bg-muted/50 rounded-b-xl">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleCancel}
                className="px-4 py-2"
              >
                <X size={16} className="mr-2" />
                Cancel
              </Button>
              <Button type="submit" className="px-6 py-2">
                Set Budget
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {!showForm && !currentBudget && (
        <div className="text-center py-12 text-gray-500">
          No budget set. Click "Add Budget" to get started.
        </div>
      )}
    </div>
  )
}

export default Budgets
