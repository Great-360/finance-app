"use client";

import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: keyof T | string;
  label: string;
  className?: string;
  render?: (value: unknown, row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  sortOptions?: { label: string; value: string }[];
  filterOptions?: { label: string; value: string }[];
  filterKey?: keyof T;
  pageSize?: number;
  onSortChange?: (value: string) => void;
  getRowKey?: (row: T) => string | number;
}

function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  searchPlaceholder = "Search...",
  searchKeys = [],
  sortOptions = [],
  filterOptions = [],
  filterKey,
  pageSize = 10,
  onSortChange,
  getRowKey,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState(sortOptions[0]?.value ?? "");
  const [filterValue, setFilterValue] = useState(filterOptions[0]?.value ?? "");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = [...data];

    // Search
    if (search.trim() && searchKeys.length > 0) {
      const q = search.toLowerCase();
      result = result.filter((row) =>
        searchKeys.some((key) =>
          String(row[key] ?? "").toLowerCase().includes(q)
        )
      );
    }

    // Filter
    if (filterValue && filterKey && filterValue !== filterOptions[0]?.value) {
      result = result.filter(
        (row) => String(row[filterKey]) === filterValue
      );
    }

    return result;
  }, [data, search, searchKeys, filterValue, filterKey, filterOptions]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSort = (value: string) => {
    setSortValue(value);
    onSortChange?.(value);
  };

  const handleFilter = (value: string) => {
    setFilterValue(value);
    setPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col gap-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-[#f8f7f4] focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {/* Sort */}
          {sortOptions.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 whitespace-nowrap">Sort by</span>
              <div className="relative">
                <select
                  value={sortValue}
                  onChange={(e) => handleSort(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>
            </div>
          )}

          {/* Filter */}
          {filterOptions.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 whitespace-nowrap">Filter by Category</span>
              <div className="relative">
                <select
                  value={filterValue}
                  onChange={(e) => handleFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-300 cursor-pointer"
                >
                  {filterOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className={cn(
                    "text-left text-xs font-medium text-gray-400 py-3 px-2 first:pl-0 last:pr-0 last:text-right",
                    col.className
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center text-gray-400 py-12 text-sm"
                >
                  No results.
                </td>
              </tr>
            ) : (
              paginated.map((row, i) => (
                <tr
                  key={getRowKey ? getRowKey(row) : i}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={String(col.key)}
                      className={cn(
                        "py-3.5 px-2 first:pl-0 last:pr-0 last:text-right",
                        col.className
                      )}
                    >
                      {col.render
                        ? col.render(row[col.key as keyof T], row)
                        : String(row[col.key as keyof T] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={safePage === 1}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 text-sm border border-gray-200 rounded-lg transition-colors",
            safePage === 1
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:bg-gray-50 cursor-pointer"
          )}
        >
          <ChevronLeft size={14} />
          Prev
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const pageNum =
              totalPages <= 5
                ? i + 1
                : safePage <= 3
                ? i + 1
                : safePage >= totalPages - 2
                ? totalPages - 4 + i
                : safePage - 2 + i;
            return (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                className={cn(
                  "w-8 h-8 text-sm rounded-lg transition-colors",
                  safePage === pageNum
                    ? "bg-gray-900 text-white font-medium"
                    : "text-gray-500 hover:bg-gray-100"
                )}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={safePage === totalPages}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 text-sm border border-gray-200 rounded-lg transition-colors",
            safePage === totalPages
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:bg-gray-50 cursor-pointer"
          )}
        >
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default DataTable;