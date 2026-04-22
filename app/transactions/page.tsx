"use client";

import { useMemo, useState, useEffect } from "react";
import { Transaction, CATEGORIES, SORT_OPTIONS, TRANSACTIONS_KEY } from "@/types/transactionTypes";
import { Plus } from "lucide-react";
import DataTable, { Column } from "@/components/ui/DataTable";
import AddTransaction from "@/components/ui/AddTransaction";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatAmount(amount: number) {
  const abs = Math.abs(amount).toFixed(2);
  return amount >= 0 ? `+$${abs}` : `-$${abs}`;
}

const columns: Column<Transaction>[] = [
  {
    key: "name",
    label: "Recipient / Sender",
    render: (_val, row) => (
      <div className="flex items-center gap-3">
        <div
          className={`w-9 h-9 rounded-full ${row.avatarColor} flex items-center justify-center flex-shrink-0`}
        >
          <span className="text-white text-xs font-bold">{row.avatar}</span>
        </div>
        <span className="font-medium text-gray-800 text-sm">{row.name}</span>
      </div>
    ),
  },
  {
    key: "category",
    label: "Category",
    render: (_val, row) => (
      <span className="text-sm text-gray-500">{row.category}</span>
    ),
  },
  {
    key: "date",
    label: "Transaction Date",
    render: (_val, row) => (
      <span className="text-sm text-gray-500">{formatDate(row.date)}</span>
    ),
  },
  {
    key: "amount",
    label: "Amount",
    render: (_val, row) => (
      <span
        className={`text-sm font-semibold ${
          row.amount >= 0 ? "text-green-600" : "text-gray-800"
        }`}
      >
        {formatAmount(row.amount)}
      </span>
    ),
  },
];

const filterOptions = CATEGORIES.map((c) => ({ label: c, value: c }));
const sortOptions = [...SORT_OPTIONS];

export default function TransactionsPage() {
  const [sortValue, setSortValue] = useState("latest");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load transactions from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(TRANSACTIONS_KEY);
      if (saved) {
        const parsed: Transaction[] = JSON.parse(saved);
        setTransactions(parsed);
      }
    } catch (error) {
      console.error("Failed to load transactions:", error);
    }
  }, []);

  // Persist transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction: Transaction) => {
    setTransactions((prev) => {
      const updated = [newTransaction, ...prev];
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updated));
      return updated;
    });
    setIsModalOpen(false);
  };

  const sortedData = useMemo(() => {
    const copy = [...transactions];
    switch (sortValue) {
      case "latest":
        return copy.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      case "oldest":
        return copy.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      case "a-z":
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case "z-a":
        return copy.sort((a, b) => b.name.localeCompare(a.name));
      case "highest":
        return copy.sort((a, b) => b.amount - a.amount);
      case "lowest":
        return copy.sort((a, b) => a.amount - b.amount);
      default:
        return copy;
    }
  }, [transactions, sortValue]);

  return (
    <div className="flex-1 min-w-0 p-6 bg-[#f5f5f0] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-gray-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-gray-700 transition-colors"
        >
          <Plus size={16} />
          Add New Transaction
        </button>
      </div>

      {/* Table */}
      <DataTable<Transaction>
        data={sortedData}
        columns={columns}
        searchPlaceholder="Search transaction"
        searchKeys={["name" as keyof Transaction, "category" as keyof Transaction]}
        sortOptions={sortOptions}
        filterOptions={filterOptions}
        filterKey="category"
        pageSize={10}
        onSortChange={setSortValue}
        getRowKey={(row) => row.id}
      />

      {isModalOpen && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm transition-all duration-300"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="w-full max-w-md">
              <Card className="overflow-hidden animate-in slide-in-from-bottom-4 fade-in-0 duration-300">
                <CardHeader className="border-b p-6">
                  <CardTitle className="text-xl">Add New Transaction</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <AddTransaction
                    onClose={() => setIsModalOpen(false)}
                    onSuccess={handleAddTransaction}
                  />
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                  <Button
                    variant="outline"
                    className="px-4"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}