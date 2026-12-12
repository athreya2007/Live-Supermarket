"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Star } from "lucide-react";

interface GroceryItem {
  name: string;
  rating: number;
  price: number;
  packSize: string;
  category: string;
  emoji: string;
  colors: [string, string];
}

const GROCERY_ITEMS: GroceryItem[] = [
  { name: "Farm Fresh Whole Milk", rating: 4.6, price: 68, packSize: "1 L Pack", category: "Dairy & Bakery", emoji: "🥛", colors: ["#F5FAFF", "#C5E7FF"] },
  { name: "Organic Cavendish Bananas", rating: 4.5, price: 54, packSize: "6 pcs", category: "Vegetables & Fruits", emoji: "🍌", colors: ["#E9F5FF", "#9BE9B5"] },
  { name: "Sourdough Country Loaf", rating: 4.7, price: 145, packSize: "400 g", category: "Dairy & Bakery", emoji: "🍞", colors: ["#F5FAFF", "#9BE9B5"] },
  { name: "Arabica Filter Coffee", rating: 4.4, price: 260, packSize: "250 g", category: "Snacks & Drinks", emoji: "☕", colors: ["#DEF0FF", "#99CDEE"] },
  { name: "Cold-Pressed Olive Oil", rating: 4.6, price: 499, packSize: "500 ml", category: "Pantry & Staples", emoji: "🫒", colors: ["#D1ECFF", "#9BE9B5"] },
  { name: "Fresh Baby Spinach", rating: 4.3, price: 45, packSize: "250 g", category: "Vegetables & Fruits", emoji: "🥬", colors: ["#E4F3FF", "#91EFF1"] },
  { name: "Basmati Aged Rice", rating: 4.5, price: 540, packSize: "5 kg Bag", category: "Pantry & Staples", emoji: "🌾", colors: ["#DEF0FF", "#038082"] },
  { name: "Eco Dishwash Liquid", rating: 4.2, price: 175, packSize: "750 ml", category: "Household", emoji: "🧴", colors: ["#D1ECFF", "#91EFF1"] },
  { name: "Fresh Red Apples", rating: 4.5, price: 180, packSize: "4 pcs", category: "Vegetables & Fruits", emoji: "🍎", colors: ["#E9F5FF", "#91EFF1"] },
  { name: "Greek Yogurt Cup", rating: 4.4, price: 95, packSize: "200 g", category: "Dairy & Bakery", emoji: "🥣", colors: ["#C5E7FF", "#99CDEE"] },
  { name: "Raw Forest Honey", rating: 4.8, price: 320, packSize: "500 g", category: "Pantry & Staples", emoji: "🍯", colors: ["#E4F3FF", "#0A4B67"] },
  { name: "Crisp Garden Carrots", rating: 4.3, price: 40, packSize: "500 g", category: "Vegetables & Fruits", emoji: "🥕", colors: ["#E9F5FF", "#99CDEE"] },
];

type SortMode = "relevance" | "rating" | "price_asc" | "price_desc";

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "rating", label: "Rating (High to Low)" },
  { value: "price_asc", label: "Price (Low to High)" },
  { value: "price_desc", label: "Price (High to Low)" },
];

interface QuickBrowseProps {
  location: string;
  searchQuery: string;
}

export function QuickBrowse({ searchQuery }: QuickBrowseProps) {
  const [sortMode, setSortMode] = useState<SortMode>("relevance");
  const [sortOpen, setSortOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<GroceryItem | null>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSortOpen(false);
        setSelectedItem(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = GROCERY_ITEMS.filter(
      (item) =>
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.packSize.toLowerCase().includes(q)
    );
    if (sortMode === "rating") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    if (sortMode === "price_asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortMode === "price_desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [searchQuery, sortMode]);

  const activeSortLabel =
    sortMode === "relevance"
      ? "Sort By"
      : SORT_OPTIONS.find((opt) => opt.value === sortMode)?.label ?? "Sort By";

  return (
    <section
      id="available-groceries"
      className="w-full max-w-[1240px] mx-auto px-6 py-10 pb-20"
    >
      <h2 className="font-headline text-2xl sm:text-[28px] font-extrabold tracking-tight text-light-on-surface mb-6">
        Available groceries
      </h2>

      {/* Sort Dropdown */}
      <div className="relative inline-block mb-10" ref={sortRef}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSortOpen((prev) => !prev);
          }}
          aria-haspopup="listbox"
          aria-expanded={sortOpen}
          className="inline-flex items-center gap-2.5 px-4.5 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-base font-semibold shadow-xs hover:shadow-md transition-shadow duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-blue"
        >
          <span>{activeSortLabel}</span>
          <ChevronDown
            className={`w-4.5 h-4.5 text-deep-teal transition-transform duration-200 ${
              sortOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {sortOpen && (
          <ul
            role="listbox"
            className="absolute left-0 top-[calc(100%+8px)] z-20 min-w-[240px] bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-2 shadow-lg"
          >
            {SORT_OPTIONS.map((option) => {
              const isActive = sortMode === option.value;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    setSortMode(option.value);
                    setSortOpen(false);
                  }}
                  className={`px-3.5 py-3 rounded-[10px] font-label font-semibold cursor-pointer transition-colors ${
                    isActive
                      ? "text-ocean-blue bg-light-surface-container-low"
                      : "text-light-on-surface hover:bg-light-surface-container-low"
                  }`}
                >
                  {option.label}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Grocery Items Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-9 gap-y-10"
        aria-live="polite"
      >
        {isLoading ? (
          Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="animate-pulse" aria-hidden="true">
              <div className="w-full aspect-[3/2.2] rounded-[20px] bg-light-surface-container" />
              <div className="pt-3.5 px-1 space-y-2.5">
                <div className="h-4 rounded-lg bg-light-surface-container" />
                <div className="h-4 w-3/5 rounded-lg bg-light-surface-container" />
                <div className="h-4 w-2/5 rounded-lg bg-light-surface-container" />
              </div>
            </div>
          ))
        ) : visibleItems.length > 0 ? (
          visibleItems.map((item) => (
            <article
              key={item.name}
              tabIndex={0}
              role="button"
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
              aria-label={`${item.name}, ₹${item.price}, rated ${item.rating}`}
              className="group cursor-pointer transition-transform duration-200 hover:scale-[0.97] focus-visible:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean-blue rounded-[20px]"
            >
              <div
                className="relative w-full aspect-[3/2.2] rounded-[20px] overflow-hidden flex items-center justify-center shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]})`,
                }}
              >
                <span
                  className="text-[64px] sm:text-[72px] xl:text-[84px] drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  aria-hidden="true"
                >
                  {item.emoji}
                </span>
              </div>

              <div className="pt-3.5 px-1.5">
                <h3 className="font-headline text-xl font-extrabold leading-tight text-light-on-surface truncate">
                  {item.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1 text-[17px] font-bold text-light-on-surface">
                  <span className="w-5 h-5 rounded-full bg-emerald-green inline-flex items-center justify-center shrink-0">
                    <Star className="w-3 h-3 text-white fill-white" aria-hidden="true" />
                  </span>
                  <span>{item.rating.toFixed(1)}</span>
                  <span aria-hidden="true">•</span>
                  <span>₹{item.price}</span>
                </div>
                <p className="mt-1 text-base font-medium text-light-on-surface-variant truncate">
                  {item.category}
                </p>
                <p className="text-base font-medium text-light-on-surface-variant truncate">
                  {item.packSize}
                </p>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full max-w-md mx-auto p-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant text-center">
            <p className="font-body text-base text-light-on-surface-variant">
              No grocery items match &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        )}
      </div>

      {/* Item Selection Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/50 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="itemModalText"
            onClick={(e) => e.stopPropagation()}
            className="bg-light-surface-container-lowest border border-light-outline-variant p-8 rounded-[20px] min-w-[280px] max-w-sm w-full text-center shadow-xl"
          >
            <p id="itemModalText" className="font-headline text-lg font-bold text-light-on-surface">
              You selected {selectedItem.name} (₹{selectedItem.price})
            </p>
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              autoFocus
              className="mt-5 px-6 py-2.5 bg-ocean-blue text-light-on-primary hover:bg-light-primary rounded-xl font-label font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-blue"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
