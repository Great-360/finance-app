import React from "react";
import Sidebar from "@/layout/Sidebar";
import HomePage from "@/layout/Homepage";
import { ArrowDownUp, DollarSign, House, Layers, ReceiptText } from "lucide-react";

const menuItems = [
  { label: "Overview", path: "/", icon: <House /> },
  { label: "Transactions", path: "/transactions", icon: <ArrowDownUp /> },
  { label: "Budgets", path: "/budgets", icon: <Layers />},
  { label: "Pots", path: "/pots", icon: <DollarSign /> },
  { label: "Recurring bills", path: "/recurring-bills", icon: <ReceiptText/> },
];

const Page = () => {
  return (
    <div className="flex flex-row h-screen">
      <Sidebar menuItems={menuItems} />
      <HomePage />
    </div>
  );
};

export default Page;
