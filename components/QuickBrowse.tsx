"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Star } from "lucide-react";

interface GroceryStore {
  name: string;
  rating: number;
  time: [number, number];
  cuisines: string;
  area: string;
  emoji: string;
  colors: [string, string];
  image?: string;
}

const GROCERY_STORES: GroceryStore[] = [
  { name: "Fresh Basket Mart", rating: 4.5, time: [15, 20], cuisines: "Fruits, Vegetables, Dairy", area: "Gandhi Nagar", emoji: "🥬", colors: ["#E9F5FF", "#9BE9B5"] },
  { name: "Daily Needs Supermarket", rating: 4.3, time: [20, 25], cuisines: "Groceries, Staples, Snacks", area: "Green Circle", emoji: "🛒", colors: ["#DEF0FF", "#99CDEE"] },
  { name: "Green Leaf Organics", rating: 4.6, time: [25, 30], cuisines: "Organic, Vegetables, Fruits", area: "Katpadi", emoji: "🥦", colors: ["#E4F3FF", "#91EFF1"] },
  { name: "Annapurna Provisions", rating: 4.2, time: [20, 25], cuisines: "Rice, Dals, Spices, Oil", area: "Bagayam", emoji: "🌾", colors: ["#D1ECFF", "#9BE9B5"] },
  { name: "Milk & More Dairy", rating: 4.4, time: [10, 15], cuisines: "Milk, Curd, Eggs, Paneer", area: "Sathuvachari", emoji: "🥛", colors: ["#F5FAFF", "#C5E7FF"] },
  { name: "Farm Fresh Fruits", rating: 4.5, time: [15, 20], cuisines: "Fruits, Juices, Dry Fruits", area: "Gandhi Road", emoji: "🍎", colors: ["#E9F5FF", "#91EFF1"] },
  { name: "Sri Lakshmi Stores", rating: 4.1, time: [20, 25], cuisines: "Groceries, Household Items", area: "Officers Line", emoji: "🏪", colors: ["#DEF0FF", "#038082"] },
  { name: "Quick Mart Express", rating: 4.0, time: [10, 15], cuisines: "Snacks, Beverages, Essentials", area: "Kosapet", emoji: "🧃", colors: ["#C5E7FF", "#99CDEE"] },
  { name: "Spice Route Masala", rating: 4.3, time: [25, 30], cuisines: "Spices, Masalas, Dry Fruits", area: "Thorapadi", emoji: "🌶️", colors: ["#E4F3FF", "#0A4B67"] },
  { name: "Baker's Basket", rating: 4.2, time: [15, 20], cuisines: "Bread, Bakery, Eggs", area: "Katpadi", emoji: "🍞", colors: ["#F5FAFF", "#9BE9B5"] },
  { name: "Home Care Essentials", rating: 3.9, time: [25, 30], cuisines: "Cleaning, Personal Care", area: "Green Circle", emoji: "🧴", colors: ["#D1ECFF", "#91EFF1"] },
  { name: "Veggie Valley", rating: 4.4, time: [10, 15], cuisines: "Vegetables, Leafy Greens", area: "Gandhi Nagar", emoji: "🥕", colors: ["#E9F5FF", "#99CDEE"] },
];

type SortMode = "relevance" | "rating" | "time";

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "rating", label: "Rating (High to Low)" },
  { value: "time", label: "Delivery Time (Low to High)" },
];

interface QuickBrowseProps {
  location: string;
  searchQuery: string;
}

export function QuickBrowse({ location, searchQuery }: QuickBrowseProps) {
  const [sortMode, setSortMode] = useState<SortMode>("relevance");
  const [sortOpen, setSortOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState<GroceryStore | null>(null);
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
        setSelectedStore(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const visibleStores = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = GROCERY_STORES.filter(
      (store) =>
        q === "" ||
        store.name.toLowerCase().includes(q) ||
        store.cuisines.toLowerCase().includes(q) ||
        store.area.toLowerCase().includes(q)
    );
    if (sortMode === "rating") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    if (sortMode === "time") {
      return [...filtered].sort((a, b) => a.time[0] - b.time[0]);
    }
    return filtered;
  }, [searchQuery, sortMode]);

  const activeSortLabel =
    sortMode === "relevance"
      ? "Sort By"
      : SORT_OPTIONS.find((opt) => opt.value === sortMode)?.label ?? "Sort By";

  return (
    <section
      id="grocery-stores"
      className="w-full max-w-[1240px] mx-auto px-6 py-10 pb-20"
    >
      <h2 className="font-headline text-2xl sm:text-[28px] font-extrabold tracking-tight text-light-on-surface mb-6">
        Grocery stores with online delivery in {location || "Vellore"}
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

      {/* Store Grid */}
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
        ) : visibleStores.length > 0 ? (
          visibleStores.map((store) => (
            <article
              key={store.name}
              tabIndex={0}
              role="button"
              onClick={() => setSelectedStore(store)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedStore(store);
                }
              }}
              aria-label={`${store.name}, rated ${store.rating}`}
              className="group cursor-pointer transition-transform duration-200 hover:scale-[0.97] focus-visible:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean-blue rounded-[20px]"
            >
              <div
                className="relative w-full aspect-[3/2.2] rounded-[20px] overflow-hidden flex items-center justify-center shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${store.colors[0]}, ${store.colors[1]})`,
                }}
              >
                <span
                  className="text-[64px] sm:text-[72px] xl:text-[84px] drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  aria-hidden="true"
                >
                  {store.emoji}
                </span>
              </div>

              <div className="pt-3.5 px-1.5">
                <h3 className="font-headline text-xl font-extrabold leading-tight text-light-on-surface truncate">
                  {store.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1 text-[17px] font-bold text-light-on-surface">
                  <span className="w-5 h-5 rounded-full bg-emerald-green inline-flex items-center justify-center shrink-0">
                    <Star className="w-3 h-3 text-white fill-white" aria-hidden="true" />
                  </span>
                  <span>{store.rating.toFixed(1)}</span>
                  <span aria-hidden="true">•</span>
                  <span>
                    {store.time[0]}-{store.time[1]} mins
                  </span>
                </div>
                <p className="mt-1 text-base font-medium text-light-on-surface-variant truncate">
                  {store.cuisines}
                </p>
                <p className="text-base font-medium text-light-on-surface-variant truncate">
                  {store.area}
                </p>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full max-w-md mx-auto p-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant text-center">
            <p className="font-body text-base text-light-on-surface-variant">
              No grocery stores match &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        )}
      </div>

      {/* Store Selection Modal */}
      {selectedStore && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/50 p-4"
          onClick={() => setSelectedStore(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="storeModalText"
            onClick={(e) => e.stopPropagation()}
            className="bg-light-surface-container-lowest border border-light-outline-variant p-8 rounded-[20px] min-w-[280px] max-w-sm w-full text-center shadow-xl"
          >
            <p id="storeModalText" className="font-headline text-lg font-bold text-light-on-surface">
              You selected {selectedStore.name}
            </p>
            <button
              type="button"
              onClick={() => setSelectedStore(null)}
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
