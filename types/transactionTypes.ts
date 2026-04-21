export interface Transaction {
  id: number;
  name: string;
  avatar: string;       
  avatarColor: string;  
  category: string;
  date: string;         
  amount: number;       
  [key: string]: unknown;
}

export const CATEGORIES = [
  "All Transactions",
  "Entertainment",
  "Bills",
  "Groceries",
  "Dining Out",
  "Transportation",
  "Personal Care",
  "Education",
  "Shopping",
  "General",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const TRANSACTIONS_KEY = 'finance-app-transactions';

export const SORT_OPTIONS = [
  { label: "Latest", value: "latest" },
  { label: "Oldest", value: "oldest" },
  { label: "A to Z", value: "a-z" },
  { label: "Z to A", value: "z-a" },
  { label: "Highest", value: "highest" },
  { label: "Lowest", value: "lowest" },
] as const;

// Sample data — replace with real API data
export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 1,  name: "Pie Finance App",  avatar: "PF", avatarColor: "bg-slate-600",  category: "General",          date: "2026-04-19", amount:  3000  },
  { id: 2,  name: "Juyst",            avatar: "JU", avatarColor: "bg-orange-400", category: "Entertainment",     date: "2026-04-19", amount:  4800  },
  { id: 3,  name: "Hub",              avatar: "HB", avatarColor: "bg-orange-500", category: "General",          date: "2026-05-10", amount:  5680  },
  { id: 4,  name: "Juyst",            avatar: "JU", avatarColor: "bg-orange-400", category: "Entertainment",     date: "2026-04-21", amount:   600  },
  { id: 5,  name: "Netflix",          avatar: "NF", avatarColor: "bg-red-600",    category: "Entertainment",     date: "2026-04-15", amount:  -15.99},
  { id: 6,  name: "Whole Foods",      avatar: "WF", avatarColor: "bg-green-600",  category: "Groceries",         date: "2026-04-14", amount: -120.5 },
  { id: 7,  name: "Uber",             avatar: "UB", avatarColor: "bg-gray-800",   category: "Transportation",    date: "2026-04-13", amount:  -22.0 },
  { id: 8,  name: "Spotify",          avatar: "SP", avatarColor: "bg-green-500",  category: "Entertainment",     date: "2026-04-12", amount:   -9.99},
  { id: 9,  name: "Electric Bill",    avatar: "EB", avatarColor: "bg-yellow-500", category: "Bills",             date: "2026-04-11", amount:  -85.0 },
  { id: 10, name: "Amazon",           avatar: "AZ", avatarColor: "bg-yellow-600", category: "Shopping",          date: "2026-04-10", amount:  -56.3 },
  { id: 11, name: "Starbucks",        avatar: "SB", avatarColor: "bg-green-700",  category: "Dining Out",        date: "2026-04-09", amount:   -7.5 },
  { id: 12, name: "Gym Membership",   avatar: "GM", avatarColor: "bg-blue-600",   category: "Personal Care",     date: "2026-04-08", amount:  -45.0 },
  { id: 13, name: "Coursera",         avatar: "CO", avatarColor: "bg-blue-500",   category: "Education",         date: "2026-04-07", amount:  -49.0 },
  { id: 14, name: "Internet Bill",    avatar: "IB", avatarColor: "bg-purple-500", category: "Bills",             date: "2026-04-06", amount:  -60.0 },
  { id: 15, name: "Freelance Payment",avatar: "FL", avatarColor: "bg-teal-600",   category: "General",          date: "2026-04-05", amount: 1500   },
];