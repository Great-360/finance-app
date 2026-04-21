import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "../layout/Sidebar";
import {House, ArrowDownUp, Layers, DollarSign, ReceiptText} from "lucide-react";

const menuItems = [
  { label: "Overview", path: "/", icon: <House /> },
  { label: "Transactions", path: "/transactions", icon: <ArrowDownUp /> },
  { label: "Budgets", path: "/budgets", icon: <Layers />},
  { label: "Pots", path: "/pots", icon: <DollarSign /> },
  { label: "Recurring bills", path: "/recurring-bills", icon: <ReceiptText/> },
];

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finance App",
  description: "Personal finance dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    
        <body className="min-h-full flex flex-col md:flex md:flex-row pb-16 md:pb-0">
        <Sidebar menuItems={menuItems} />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </body>
    </html>
  );
}