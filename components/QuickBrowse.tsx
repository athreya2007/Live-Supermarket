"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingBasket,
  Star,
} from "lucide-react";

const ORDER_CATEGORIES = [
  "All items",
  "Breakfast & Staples",
  "Snacks & Drinks",
  "Sauces & Condiments",
] as const;

type OrderCategory = (typeof ORDER_CATEGORIES)[number];

type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "name-asc";

interface GroceryItem {
  id: string;
  name: string;
  packSize: string;
  category: Exclude<OrderCategory, "All items">;
  store: string;
  rating: number;
  price: number;
  image: string;
}

const GROCERY_ITEMS: GroceryItem[] = [
  {
    id: "gr-1",
    name: "Quaker Oats",
    packSize: "1 kg Pack",
    category: "Breakfast & Staples",
    store: "Grace Supermarket",
    rating: 4.7,
    price: 185,
    image: "/groceries/item-1.jpg",
  },
  {
    id: "gr-2",
    name: "Cadbury BournVita",
    packSize: "750 g",
    category: "Breakfast & Staples",
    store: "FreshMart Central",
    rating: 4.6,
    price: 310,
    image: "/groceries/item-2.jpg",
  },
  {
    id: "gr-3",
    name: "Lay's India's Magic Masala",
    packSize: "50 g",
    category: "Snacks & Drinks",
    store: "Nature's Basket",
    rating: 4.8,
    price: 20,
    image: "/groceries/item-3.jpg",
  },
  {
    id: "gr-4",
    name: "Haldiram's Khatta Meetha",
    packSize: "200 g",
    category: "Snacks & Drinks",
    store: "Reliance Smart Bazaar",
    rating: 4.5,
    price: 55,
    image: "/groceries/item-4.jpg",
  },
  {
    id: "gr-5",
    name: "Cream Biscuit Pack",
    packSize: "120 g",
    category: "Snacks & Drinks",
    store: "Grace Supermarket",
    rating: 4.4,
    price: 30,
    image: "/groceries/item-5.jpg",
  },
  {
    id: "gr-6",
    name: "Raavi Stir-Fry Sauce",
    packSize: "220 g",
    category: "Sauces & Condiments",
    store: "Nature's Basket",
    rating: 4.3,
    price: 145,
    image: "/groceries/item-6.jpg",
  },
  {
    id: "gr-7",
    name: "Pro Nature Organic Peanuts",
    packSize: "1 kg",
    category: "Breakfast & Staples",
    store: "FreshMart Central",
    rating: 4.7,
    price: 240,
    image: "/groceries/item-7.jpg",
  },
  {
    id: "gr-8",
    name: "Appy Fizz Apple Drink",
    packSize: "250 ml",
    category: "Snacks & Drinks",
    store: "Reliance Smart Bazaar",
    rating: 4.6,
    price: 25,
    image: "/groceries/item-8.jpg",
  },
];

interface QuickBrowseProps {
  location: string;
  searchQuery: string;
}

export function QuickBrowse({ location, searchQuery }: QuickBrowseProps) {
  const [activeCategory, setActiveCategory] =
    useState<OrderCategory>("All items");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const scrollerRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    const filtered = GROCERY_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All items" || item.category === activeCategory;
      const matchesQuery =
        normalizedQuery === "" ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery) ||
        item.store.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating-desc") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [activeCategory, normalizedQuery, sortBy]);

  const toggleAdd = (id: string) => {
    setAddedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const scrollSideways = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = direction === "left" ? -320 : 320;
    el.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section
      id="available-groceries"
      className="w-full max-w-6xl mx-auto px-page-margin py-section flex flex-col items-center text-center gap-gutter-lg"
    >
      <div className="flex flex-col items-center gap-gutter-xs">
        <div className="inline-flex items-center justify-center gap-gutter-sm">
          <ShoppingBasket
            className="w-5 h-5 text-emerald-green"
            aria-hidden="true"
          />
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Available groceries
          </h2>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <span className="font-mono text-mono-sm text-deep-teal tabular-nums">
            FRESH SHELF PICKS
          </span>
          <span className="text-light-outline-variant" aria-hidden="true">
            •
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            {location}
          </span>
        </div>
      </div>

      {/* Category Pills + Sort By */}
      <div className="w-full flex flex-wrap items-center justify-center gap-gutter-sm">
        <div
          className="flex flex-wrap items-center justify-center gap-gutter-sm"
          role="group"
          aria-label="Filter available groceries"
        >
          {ORDER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`min-h-[40px] px-gutter-md py-gutter-sm rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-blue ${
                  isActive
                    ? "bg-ocean-blue text-light-on-primary"
                    : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative inline-flex items-center">
          <label htmlFor="grocery-sort" className="sr-only">
            Sort groceries
          </label>
          <select
            id="grocery-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="appearance-none min-h-[40px] pl-4 pr-9 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg cursor-pointer hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-blue"
          >
            <option value="default">Sort By: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
          <ChevronDown
            className="pointer-events-none w-4 h-4 text-deep-teal absolute right-3"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Horizontal Sideways Scroller */}
      {visibleItems.length > 0 ? (
        <div className="w-full flex flex-col items-center gap-gutter-md">
          <div
            ref={scrollerRef}
            className="w-full overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
          >
            <div className="flex items-stretch gap-gutter-md w-max mx-auto px-1">
              {visibleItems.map((item) => {
                const isAdded = Boolean(addedIds[item.id]);
                return (
                  <article
                    key={item.id}
                    className="snap-start flex-shrink-0 w-[230px] sm:w-[250px] p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-sm shadow-sm transition-shadow duration-state-change hover:shadow-md text-left"
                  >
                    <div className="flex flex-col gap-2.5 w-full">
                      <div className="w-full h-36 rounded-lg overflow-hidden bg-light-surface-container-low">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <div className="flex flex-col gap-1 px-0.5">
                        <h3 className="font-headline text-label-lg text-light-on-surface line-clamp-1">
                          {item.name}
                        </h3>

                        <div className="flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-green text-white">
                            <Star
                              className="w-2.5 h-2.5 fill-white"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="font-semibold">
                            {item.rating.toFixed(1)}
                          </span>
                          <span className="text-light-outline-variant">•</span>
                          <span className="font-semibold">₹{item.price}</span>
                        </div>

                        <p className="font-body text-label-sm text-light-on-surface-variant line-clamp-1">
                          {item.category}
                        </p>
                        <p className="font-mono text-mono-sm text-deep-teal">
                          {item.packSize}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleAdd(item.id)}
                      className={`w-full inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-blue ${
                        isAdded
                          ? "bg-soft-mint text-light-on-surface"
                          : "bg-ocean-blue text-light-on-primary hover:bg-light-primary"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => scrollSideways("left")}
              aria-label="Scroll groceries left"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-blue"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollSideways("right")}
              aria-label="Scroll groceries right"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container-low transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-blue"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-md p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            No groceries match &ldquo;{searchQuery}&rdquo; in {activeCategory}.
          </p>
        </div>
      )}
    </section>
  );
}
