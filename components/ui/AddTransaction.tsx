import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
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

const MAX_NAME_LENGTH = 30;

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500',
  'bg-orange-500', 'bg-teal-500', 'bg-pink-500', 'bg-indigo-500',
];

const AddTransaction = ({ onClose, onSuccess }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    category: '' as Category | '',
    amount: '',
    recurring: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    if (name === 'name' && value.length > MAX_NAME_LENGTH) return;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.amount) return;

    const parsedAmount = parseFloat(formData.amount);
    if (isNaN(parsedAmount)) return;

    const randomColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

    const newTransaction: Transaction = {
      id: Date.now(),
      name: formData.name,
      avatar: formData.name[0].toUpperCase(),
      avatarColor: randomColor,
      category: formData.category,
      date: formData.date || new Date().toISOString().split('T')[0],
      amount: parsedAmount,
    };

    onSuccess?.(newTransaction);
    onClose?.();
    setFormData({ name: '', date: '', category: '', amount: '', recurring: false });
  };

  const charsLeft = MAX_NAME_LENGTH - formData.name.length;

  return (
    <form onSubmit={handleSubmit} className="space-y-5 border p-6 rounded-xl bg-white">
      {/* Transaction Name */}
      <div className="space-y-1.5">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Transaction Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g Urban Services Hub"
          maxLength={MAX_NAME_LENGTH}
          className="w-full px-4 py-3 border-2 border-gray-900 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 bg-white"
          required
        />
        <p className="text-right text-xs text-gray-400">{charsLeft} characters left</p>
      </div>

      {/* Transaction Date */}
      <div className="space-y-1.5">
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">
          Transaction Date
        </label>
        <div className="relative">
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-500 bg-[#f8f7f4] focus:outline-none focus:ring-2 focus:ring-gray-300 appearance-none"
          />
         
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <div className="relative">
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-500 bg-[#f8f7f4] focus:outline-none focus:ring-2 focus:ring-gray-300 appearance-none cursor-pointer"
            required
          >
            <option value="" disabled>Select a category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <svg
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            width="14" height="14" viewBox="0 0 14 14" fill="none"
          >
            <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Amount */}
      <div className="space-y-1.5">
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
          Amount
        </label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="e.g $1000"
          step="0.01"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-500 bg-[#f8f7f4] focus:outline-none focus:ring-2 focus:ring-gray-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-auto [&::-webkit-inner-spin-button]:appearance-auto"
          required
        />
      </div>

      {/* Recurring */}
      <div className="flex items-center gap-2.5">
        <label htmlFor="recurring" className="text-sm font-medium text-gray-700">
          Recurring
        </label>
        <div className="relative flex items-center">
          <input
            type="checkbox"
            id="recurring"
            name="recurring"
            checked={formData.recurring}
            onChange={handleChange}
            className="w-4 h-4 border-2 border-gray-300 rounded-sm appearance-none cursor-pointer checked:bg-gray-900 checked:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
          {formData.recurring && (
            <svg
              className="absolute left-0.5 top-0.5 pointer-events-none"
              width="12" height="12" viewBox="0 0 12 12" fill="none"
            >
              <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-3.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-700 active:scale-[0.99] transition-all duration-150 mt-2"
      >
        Submit
      </button>
    </form>
  );
};

export default AddTransaction;