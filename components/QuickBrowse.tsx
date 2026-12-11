"use client";

import React, { useState } from "react";
import {
  Apple,
  Check,
  Coffee,
  Croissant,
  Droplets,
  Milk,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const ORDER_CATEGORIES = [
  "All items",
  "Vegetables & Fruits",
  "Dairy & Bakery",
  "Snacks & Drinks",
  "Household",
] as const;

type OrderCategory = (typeof ORDER_CATEGORIES)[number];

interface PreviousOrderItem {
  id: string;
  name: string;
  packSize: string;
  category: Exclude<OrderCategory, "All items">;
  store: string;
  orderedAgo: string;
  price: number;
  iconKey:
    | "milk"
    | "apple"
    | "croissant"
    | "coffee"
    | "droplets"
    | "sparkles"
    | "bag";
}

const PREVIOUS_ORDERS: PreviousOrderItem[] = [
  {
    id: "po-1",
    name: "Farm Fresh Whole Milk",
    packSize: "1 L Pack",
    category: "Dairy & Bakery",
    store: "Grace Supermarket",
    orderedAgo: "2 days ago",
    price: 68,
    iconKey: "milk",
  },
  {
    id: "po-2",
    name: "Organic Cavendish Bananas",
    packSize: "6 pcs",
    category: "Vegetables & Fruits",
    store: "Grace Supermarket",
    orderedAgo: "2 days ago",
    price: 54,
    iconKey: "apple",
  },
  {
    id: "po-3",
    name: "Sourdough Country Loaf",
    packSize: "400 g",
    category: "Dairy & Bakery",
    store: "Nature's Basket",
    orderedAgo: "4 days ago",
    price: 145,
    iconKey: "croissant",
  },
  {
    id: "po-4",
    name: "Arabica Filter Coffee",
    packSize: "250 g",
    category: "Snacks & Drinks",
    store: "FreshMart Central",
    orderedAgo: "5 days ago",
    price: 260,
    iconKey: "coffee",
  },
  {
    id: "po-5",
    name: "Cold-Pressed Olive Oil",
    packSize: "500 ml",
    category: "Household",
    store: "Star Hypermarket",
    orderedAgo: "1 week ago",
    price: 499,
    iconKey: "droplets",
  },
  {
    id: "po-6",
    name: "Fresh Baby Spinach",
    packSize: "250 g",
    category: "Vegetables & Fruits",
    store: "Grace Supermarket",
    orderedAgo: "1 week ago",
    price: 45,
    iconKey: "apple",
  },
  {
    id: "po-7",
    name: "Basmati Aged Rice",
    packSize: "5 kg Bag",
    category: "Household",
    store: "Reliance Smart Bazaar",
    orderedAgo: "2 weeks ago",
    price: 540,
    iconKey: "bag",
  },
  {
    id: "po-8",
    name: "Eco Dishwash Liquid",
    packSize: "750 ml",
    category: "Household",
    store: "FreshMart Central",
    orderedAgo: "2 weeks ago",
    price: 175,
    iconKey: "sparkles",
  },
];

function ItemIcon({ iconKey }: { iconKey: PreviousOrderItem["iconKey"] }) {
  const cls = "w-5 h-5 text-deep-teal";
  switch (iconKey) {
    case "milk":
      return <Milk className={cls} aria-hidden="true" />;
    case "apple":
      return <Apple className={cls} aria-hidden="true" />;
    case "croissant":
      return <Croissant className={cls} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={cls} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "bag":
    default:
      return <ShoppingBag className={cls} aria-hidden="true" />;
  }
}

interface QuickBrowseProps {
  location: string;
  searchQuery: string;
}

export function QuickBrowse({ location, searchQuery }: QuickBrowseProps) {
  const [activeCategory, setActiveCategory] =
    useState<OrderCategory>("All items");
  const [reorderedIds, setReorderedIds] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleItems = PREVIOUS_ORDERS.filter((item) => {
    const matchesCategory =
      activeCategory === "All items" || item.category === activeCategory;
    const matchesQuery =
      normalizedQuery === "" ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.store.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const toggleReorder = (id: string) => {
    setReorderedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="previously-ordered"
      className="w-full max-w-5xl mx-auto px-page-margin py-section flex flex-col items-center text-center gap-gutter-lg"
    >
      <div className="flex flex-col items-center gap-gutter-xs">
        <div className="inline-flex items-center justify-center gap-gutter-sm">
          <RotateCcw className="w-4 h-4 text-emerald-green" aria-hidden="true" />
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Previously ordered
          </h2>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <span className="font-mono text-mono-sm text-deep-teal tabular-nums">
            REORDER GROCERIES &amp; ESSENTIALS
          </span>
          <span className="text-light-outline-variant" aria-hidden="true">
            •
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            {location}
          </span>
        </div>
      </div>

      <div
        className="flex flex-wrap items-center justify-center gap-gutter-sm"
        role="group"
        aria-label="Filter previously ordered items"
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

      {/* Centered Flex Wrap so 1 or many cards always stay middle-aligned */}
      <div className="w-full flex flex-wrap items-stretch justify-center gap-gutter-md pt-gutter-sm">
        {visibleItems.length > 0 ? (
          visibleItems.map((item) => {
            const isAdded = Boolean(reorderedIds[item.id]);
            return (
              <article
                key={item.id}
                className="w-full max-w-[280px] sm:w-[225px] p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center text-center justify-between gap-gutter-sm shadow-sm transition-shadow duration-state-change hover:shadow-md"
              >
                <div className="flex flex-col items-center gap-gutter-xs w-full">
                  <span className="w-11 h-11 rounded-full bg-light-surface-container-low inline-flex items-center justify-center">
                    <ItemIcon iconKey={item.iconKey} />
                  </span>
                  <h3 className="font-headline text-label-lg text-light-on-surface line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="font-mono text-mono-sm text-deep-teal">
                    {item.packSize}
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant line-clamp-1">
                    {item.store} • {item.orderedAgo}
                  </p>
                </div>

                <div className="w-full flex items-center justify-center gap-gutter-sm pt-gutter-xs border-t border-light-surface-variant">
                  <span className="font-headline text-label-lg text-light-on-surface">
                    ₹{item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleReorder(item.id)}
                    className={`inline-flex items-center justify-center gap-1 min-h-[36px] px-3 py-1 rounded-full font-label text-label-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean-blue ${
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
                        <span>Reorder</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })
        ) : (
          <div className="w-full max-w-md p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No previously ordered items match &ldquo;{searchQuery}&rdquo; in{" "}
              {activeCategory}.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
