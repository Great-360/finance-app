import React, { useState } from 'react';
import { Button } from "./button";
import type { Transaction, Category } from "@/types/transactionTypes";

interface Props {
  onClose?: () => void;
  onSuccess?: (transaction: Transaction) => void;
}

const CATEGORIES: Category[] = [
  "Entertainment",
  "Bills",
  "Groceries",
  "Dining Out",
  "Transportation",
  "Personal Care",
  "Education",
  "Shopping",
  "General",
];

const AddTransaction = ({ onClose, onSuccess }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    category: '',
    amount: 0,
    recurring: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as any;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleCategoryChange = (value: Category) => {
    setFormData((prev) => ({
      ...prev,
      category: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || formData.amount === undefined) return;
    
    // Mock new ID and defaults
    const newTransaction: Transaction = {
      id: Date.now(),
      name: formData.name,
      avatar: formData.name[0].toUpperCase(),
      avatarColor: 'bg-blue-500',
      category: formData.category,
      date: formData.date || new Date().toISOString().split('T')[0],
      amount: formData.amount,
    };
    
    console.log('Added transaction:', newTransaction);
    onSuccess?.(newTransaction);
    onClose?.();
    // Reset form
    setFormData({ name: '', date: '', category: '', amount: 0, recurring: false });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          Recipient / Sender
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="date" className="text-sm font-medium">
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="amount" className="text-sm font-medium">
            Amount
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="category" className="text-sm font-medium">
          Category
        </label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => handleCategoryChange(e.target.value as Category)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Select category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="recurring"
          name="recurring"
          checked={formData.recurring}
          onChange={handleChange}
          className="rounded"
        />
        <label htmlFor="recurring" className="text-sm">
          Recurring transaction
        </label>
      </div>
    </form>
  );
};

export default AddTransaction;
