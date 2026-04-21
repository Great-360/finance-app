import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, ChevronRight, Wallet } from "lucide-react";

interface Transaction {
  id: number;
  name: string;
  amount: number;
  date: string;
  color: string;
}

interface Pot {
  name: string;
  amount: number;
}

interface DonutChartProps {
  amount: number;
  limit: number;
}

const SeeDetails: React.FC = () => (
  <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
    See Details <ChevronRight size={14} />
  </button>
);

const DonutChart: React.FC<DonutChartProps> = ({ amount, limit }) => {
  const radius = 70;
  const stroke = 18;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const percentage = Math.min(amount / limit, 1);
  const strokeDashoffset = circumference - percentage * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2}>
        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="#e2f0f7"
          strokeWidth={stroke}
        />
        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="#7ec8d8"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${radius} ${radius})`}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-lg font-bold">${amount.toLocaleString()}</span>
        <span className="text-xs text-muted-foreground">
          of ${limit.toLocaleString()} limit
        </span>
      </div>
    </div>
  );
};

const Homepage: React.FC = () => {
  const transactions: Transaction[] = [
    { id: 1, name: "Pie Finance App", amount: 3000, date: "19 Apr 2026", color: "bg-slate-600" },
    { id: 2, name: "Juyst", amount: 4800, date: "19 Apr 2026", color: "bg-orange-400" },
    { id: 3, name: "Hub", amount: 5680, date: "10 May 2026", color: "bg-orange-400" },
    { id: 4, name: "Juyst", amount: 600, date: "21 Apr 2026", color: "bg-slate-400" },
  ];

  const pots: Pot[] = [
    { name: "Prt", amount: 17000 },
    { name: "rainy days", amount: 800 },
  ];

  return (
    <div className="w-full bg-[#f5f5f0] p-4">
        
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Overview</h1>
        <Button variant="outline" size="lg" className="bg-gray-900 text-white gap-2">
          <LogOut size={16} /> Logout
        </Button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <Card className="bg-gray-900 text-white border-0">
          <CardContent className="p-4">
            <p className="text-sm text-gray-400 mb-1">Current Balance</p>
            <p className="text-2xl font-bold">$14779.00</p>
          </CardContent>
        </Card>
        <Card className="border-0 bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Income</p>
            <p className="text-2xl font-bold">$14779.00</p>
          </CardContent>
        </Card>
        <Card className="border-0 bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Expenses</p>
            <p className="text-2xl font-bold">$0.00</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="flex flex-col gap-4">
          {/* Pots */}
          <Card className="border-0 bg-white">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-semibold">Pots</h2>
                <SeeDetails />
              </div>
              <div className="flex gap-3">
                <Card className="bg-[#f5f5f0] border-0 flex-1">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-teal-500 rounded-lg p-2">
                      <Wallet size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Pots</p>
                      <p className="text-lg font-bold">$17800</p>
                    </div>
                  </CardContent>
                </Card>
                <div className="flex gap-2">
                  {pots.map((pot: Pot) => (
                    <div
                      key={pot.name}
                      className="border-l-2 border-red-900 pl-2 flex flex-col justify-center"
                    >
                      <p className="text-xs text-muted-foreground">{pot.name}</p>
                      <p className="text-sm font-semibold">${pot.amount.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transactions */}
          <Card className="border-0 bg-white flex-1">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-semibold">Transactions</h2>
                <SeeDetails />
              </div>
              <div className="flex flex-col gap-3">
                {transactions.map((tx: Transaction) => (
                  <div key={tx.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full ${tx.color} flex items-center justify-center`}
                      >
                        <span className="text-white text-xs font-bold">
                          {tx.name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{tx.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-600">
                        +${tx.amount.toLocaleString()}.00
                      </p>
                      <p className="text-xs text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-4">
          {/* Budgets */}
          <Card className="border-0 bg-white">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-semibold">Budgets</h2>
                <SeeDetails />
              </div>
              <div className="flex items-center gap-6">
                <DonutChart amount={11179} limit={3000} />
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-[#7ec8d8]" />
                  <div>
                    <p className="text-xs text-muted-foreground">Bills</p>
                    <p className="text-sm font-semibold">$11179.00</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recurring Bills */}
          <Card className="border-0 bg-white flex-1">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-semibold">Recurring Bills</h2>
                <SeeDetails />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center bg-[#f5f5f0] rounded-lg px-4 py-3 border-l-4 border-green-500">
                  <p className="text-sm font-medium">Paid Bills</p>
                  <p className="text-sm font-semibold">$0.00</p>
                </div>
                <div className="flex justify-between items-center bg-[#f5f5f0] rounded-lg px-4 py-3 border-l-4 border-yellow-400">
                  <p className="text-sm font-medium">Total Upcoming</p>
                  <p className="text-sm font-semibold">$0.00</p>
                </div>
                <div className="flex justify-between items-center bg-[#f5f5f0] rounded-lg px-4 py-3 border-l-4 border-red-500">
                  <p className="text-sm font-medium">Due Soon</p>
                  <p className="text-sm font-semibold">$0.00</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Homepage;