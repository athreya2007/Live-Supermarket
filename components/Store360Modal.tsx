"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ShoppingCart } from "lucide-react";

export interface Stop360 {
  id: string;
  label: string;
  panorama: string;
}

interface Store360ModalProps {
  storeName: string;
  stops: Stop360[];
  onClose: () => void;
}

declare global {
  interface Window {
    pannellum?: {
      viewer: (
        container: HTMLElement | string,
        config: Record<string, unknown>
      ) => {
        loadScene: (sceneId: string) => void;
        on: (event: string, cb: (sceneId: string) => void) => void;
        destroy: () => void;
      };
    };
  }
}

interface AnnotationItem {
  pitch: number;
  yaw: number;
  w?: number;
  h?: number;
  name: string;
}

export function Store360Modal({ storeName, stops, onClose }: Store360ModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ReturnType<NonNullable<Window["pannellum"]>["viewer"]> | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (!selectedItem) return;
    const timer = setTimeout(() => setSelectedItem(null), 2500);
    return () => clearTimeout(timer);
  }, [selectedItem]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!stops.length || !containerRef.current) return;

    const ensureAssets = async () => {
      if (!document.getElementById("pannellum-css")) {
        const link = document.createElement("link");
        link.id = "pannellum-css";
        link.rel = "stylesheet";
        link.href = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
        document.head.appendChild(link);
      }

      if (!window.pannellum) {
        await new Promise<void>((resolve, reject) => {
          const existing = document.getElementById("pannellum-js") as HTMLScriptElement | null;
          if (existing) {
            existing.addEventListener("load", () => resolve(), { once: true });
            return;
          }
          const script = document.createElement("script");
          script.id = "pannellum-js";
          script.src = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load Pannellum"));
          document.body.appendChild(script);
        });
      }

      if (!containerRef.current || !window.pannellum) return;

      let catalog: Record<string, AnnotationItem[]> = {};
      try {
        const res = await fetch("/annotations.json");
        if (res.ok) catalog = await res.json();
      } catch {
        // ignore missing annotations
      }

      const hotspotElements: { div: HTMLElement; baseW: number; baseH: number }[] = [];
      const scenes: Record<string, unknown> = {};
      stops.forEach((stop, idx) => {
        const hotSpots: Record<string, unknown>[] = [];
        if (idx < stops.length - 1) {
          hotSpots.push({
            pitch: -10,
            yaw: 0,
            type: "scene",
            text: `Move Forward (${stops[idx + 1].label})`,
            sceneId: stops[idx + 1].id,
          });
        }
        if (idx > 0) {
          hotSpots.push({
            pitch: -10,
            yaw: 180,
            type: "scene",
            text: `Move Back (${stops[idx - 1].label})`,
            sceneId: stops[idx - 1].id,
          });
        }

        const items = (catalog[stop.id] ?? []).filter(
          (item) => item.pitch >= -30 && item.pitch <= 30
        );
        items.forEach((item) => {
          hotSpots.push({
            pitch: item.pitch,
            yaw: item.yaw,
            type: "info",
            createTooltipFunc: (div: HTMLElement) => {
              const cosPitch = Math.max(0.25, Math.cos((item.pitch * Math.PI) / 180));
              const baseW = Math.max(12, Math.round((item.w ?? 28) * cosPitch));
              const baseH = item.h ?? 28;
              hotspotElements.push({ div, baseW, baseH });

              div.style.width = `${baseW}px`;
              div.style.height = `${baseH}px`;
              div.style.marginLeft = `${-Math.round(baseW / 2)}px`;
              div.style.marginTop = `${-Math.round(baseH / 2)}px`;
              div.style.border = "1px dashed rgba(255,255,255,0.4)";
              div.style.borderRadius = "4px";
              div.style.background = "transparent";
              div.style.cursor = "pointer";
              div.style.pointerEvents = "auto";
              div.style.zIndex = "5";
              div.title = item.name;
              div.onmousedown = (e) => e.stopPropagation();
              div.ontouchstart = (e) => e.stopPropagation();
              div.onmouseenter = () => {
                div.style.border = "2px solid rgba(155,233,181,0.95)";
                div.style.background = "rgba(255,255,255,0.15)";
              };
              div.onmouseleave = () => {
                div.style.border = "1px dashed rgba(255,255,255,0.4)";
                div.style.background = "transparent";
              };
              div.onclick = (e) => {
                e.stopPropagation();
                setSelectedItem(item.name);
                setCartItems((prev) => [...prev, item.name]);
              };
            },
          });
        });

        scenes[stop.id] = {
          title: `${storeName} — ${stop.label}`,
          type: "equirectangular",
          panorama: stop.panorama,
          hotSpots,
        };
      });

      const viewer = window.pannellum.viewer(containerRef.current, {
        default: {
          firstScene: stops[0].id,
          sceneFadeDuration: 400,
          autoLoad: true,
          hfov: 100,
        },
        scenes,
      });

      viewer.on("zoomchange", (hfov: unknown) => {
        const scale = 100 / (typeof hfov === "number" ? hfov : 100);
        hotspotElements.forEach(({ div, baseW, baseH }) => {
          const w = Math.round(baseW * scale);
          const h = Math.round(baseH * scale);
          div.style.width = `${w}px`;
          div.style.height = `${h}px`;
          div.style.marginLeft = `${-Math.round(w / 2)}px`;
          div.style.marginTop = `${-Math.round(h / 2)}px`;
        });
      });

      viewerRef.current = viewer;
    };

    ensureAssets().catch(() => { });

    return () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
  }, [storeName, stops]);

  return (
    <div
      className="fixed inset-0 z-50 bg-ocean-blue flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${storeName} 360° view`}
    >
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ocean-blue/90 hover:bg-ocean-blue border border-white/25 backdrop-blur-md text-light-on-primary font-label text-base font-semibold shadow-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-3 relative">
          <span className="px-4 py-2 rounded-full bg-ocean-blue/90 border border-white/25 backdrop-blur-md text-light-on-primary font-headline text-base font-bold shadow-md">
            {storeName}
          </span>

          <button
            type="button"
            onClick={() => setCartOpen((prev) => !prev)}
            aria-label="Toggle cart"
            className="relative inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-ocean-blue/85 hover:bg-ocean-blue border border-white/25 backdrop-blur-md text-light-on-primary font-label shadow-md transition-colors"
          >
            <ShoppingCart className="w-6 h-6 text-soft-mint" aria-hidden="true" />
            <span className="font-mono text-base font-bold leading-none">{cartItems.length}</span>
          </button>

          {cartOpen && (
            <div className="absolute top-13 right-0 w-64 max-h-72 overflow-y-auto rounded-xl bg-ocean-blue/95 border border-white/25 backdrop-blur-xl p-3 shadow-xl text-light-on-primary">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/15">
                <span className="font-label text-label-sm text-soft-mint">
                  Clicked Items ({cartItems.length})
                </span>
                {cartItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCartItems([])}
                    className="font-label text-label-sm text-white/70 hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>
              {cartItems.length === 0 ? (
                <p className="font-body text-body-md text-white/70">
                  Click any item in the 360° view to add it here.
                </p>
              ) : (
                <ul className="flex flex-col gap-1.5">
                  {cartItems.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="px-2.5 py-1.5 rounded-md bg-white/10 font-body text-body-md truncate"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      <div ref={containerRef} className="w-full h-full" />

      {selectedItem && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-ocean-blue/90 border border-soft-mint/60 backdrop-blur-md text-light-on-primary font-label text-label-sm shadow-lg">
          Selected: <span className="text-soft-mint font-semibold">{selectedItem}</span>
        </div>
      )}
      {selectedItem && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 px-5 py-3 rounded-full bg-ocean-blue/95 border border-soft-mint/50 backdrop-blur-md text-light-on-primary font-label text-base font-semibold shadow-xl"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-green shrink-0" aria-hidden="true" />
          <span>{selectedItem} added to cart</span>
        </div>
      )}
    </div>
  );
}
