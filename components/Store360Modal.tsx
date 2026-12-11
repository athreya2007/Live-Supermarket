"use client";

import React, { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";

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

export function Store360Modal({ storeName, stops, onClose }: Store360ModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ReturnType<NonNullable<Window["pannellum"]>["viewer"]> | null>(null);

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
        },
        scenes,
      });

      viewerRef.current = viewer;
    };

    ensureAssets().catch(() => {});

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
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ocean-blue/85 hover:bg-ocean-blue border border-white/25 backdrop-blur-md text-light-on-primary font-label text-label-sm shadow-md transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <span className="px-3 py-1 rounded-full bg-ocean-blue/75 border border-white/20 backdrop-blur-md text-light-on-primary font-label text-label-sm">
          {storeName}
        </span>
      </div>

      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
