"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

type MenuItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

const Sidebar: React.FC<{ menuItems: MenuItem[] }> = ({ menuItems }) => {
  const pathname = usePathname();
  const [minimized, setMinimized] = useState(false);

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <nav
        className={cn(
          "hidden md:flex flex-col items-start bg-[#1c1c1e] h-screen sticky top-0 transition-all duration-300 ease-in-out shrink-0",
          minimized ? "w-[72px]" : "w-[240px]"
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "px-5 pt-6 pb-8 w-full",
            minimized && "flex justify-center px-0"
          )}
        >
          {minimized ? (
            <span className="text-white text-2xl font-bold">f</span>
          ) : (
            <span className="text-white text-4xl font-bold tracking-tight">
              <span className="text-white">f</span>inance
            </span>
          )}
        </div>

        {/* Nav items */}
        <ul className="flex flex-col gap-1 w-full px-3 flex-1">
          {menuItems.map((item: MenuItem, index: number) => {
            const isActive = pathname === item.path;
            return (
              <li key={index}>
                <Link
                  href={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-xl transition-all duration-200 group",
                    minimized
                      ? "justify-center w-12 h-12 mx-auto"
                      : "px-3 py-2.5 w-full",
                    isActive ? "bg-white/10" : "hover:bg-white/5"
                  )}
                  title={minimized ? item.label : undefined}
                >
                  {/* Icon — teal when active, muted gray otherwise */}
                  <span
                    className={cn(
                      "flex-shrink-0 transition-colors duration-200 [&_svg]:w-[18px] [&_svg]:h-[18px]",
                      isActive
                        ? "[&_svg]:text-teal-400 [&_svg]:stroke-teal-400"
                        : "[&_svg]:text-gray-500 [&_svg]:stroke-gray-500 group-hover:[&_svg]:text-gray-300 group-hover:[&_svg]:stroke-gray-300"
                    )}
                  >
                    {item.icon}
                  </span>

                  {/* Label — only shown when expanded */}
                  {!minimized && (
                    <span
                      className={cn(
                        "text-sm font-medium transition-colors duration-200",
                        isActive
                          ? "text-white"
                          : "text-gray-500 group-hover:text-gray-300"
                      )}
                    >
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Minimize / expand button */}
        <button
          onClick={() => setMinimized(!minimized)}
          className={cn(
            "flex items-center gap-2 text-gray-500 hover:text-gray-300 mb-6 mt-2 rounded-xl transition-all duration-200 hover:bg-white/5",
            minimized
              ? "justify-center w-12 h-12 mx-auto"
              : "px-3 py-2.5 mx-3 w-[calc(100%-24px)]"
          )}
        >
          {minimized ? (
            <ArrowRight size={18} />
          ) : (
            <>
              <ArrowLeft size={18} />
              <span className="text-sm font-medium">Minimize Menu</span>
            </>
          )}
        </button>
      </nav>

      {/* ── Mobile bottom navigation bar ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#1c1c1e] border-t border-white/10 flex justify-around items-center h-16 px-2">
        {menuItems.map((item: MenuItem, index: number) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={index}
              href={item.path}
              className={cn(
                "flex flex-col items-center gap-1 flex-1 py-2 rounded-lg transition-colors duration-200"
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-200 [&_svg]:w-[18px] [&_svg]:h-[18px]",
                  isActive
                    ? "bg-white/10 [&_svg]:text-teal-400 [&_svg]:stroke-teal-400"
                    : "[&_svg]:text-gray-500 [&_svg]:stroke-gray-500"
                )}
              >
                {item.icon}
              </span>
              <span
                className={cn(
                  "text-[10px] font-medium truncate max-w-[56px] text-center leading-tight",
                  isActive ? "text-teal-400" : "text-gray-500"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
};

export default Sidebar;