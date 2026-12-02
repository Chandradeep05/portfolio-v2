"use client";

import React, { Suspense, createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  DEFAULT_PALETTE,
  PALETTE_CHANGE_EVENT,
  PALETTE_STORAGE_KEY,
  type VisitorPaletteId,
  isValidVisitorPalette,
} from "@/lib/palette";

interface PaletteContextValue {
  palette: VisitorPaletteId;
  setPalette: (next: VisitorPaletteId) => void;
}

const PaletteContext = createContext<PaletteContextValue>({
  palette: DEFAULT_PALETTE,
  setPalette: () => {},
});

function readClientPalette(): VisitorPaletteId {
  if (typeof document === "undefined") {
    return DEFAULT_PALETTE;
  }

  const domPalette = document.documentElement.dataset.palette;
  if (isValidVisitorPalette(domPalette)) {
    return domPalette;
  }

  try {
    const stored = window.sessionStorage.getItem(PALETTE_STORAGE_KEY);
    if (isValidVisitorPalette(stored)) {
      return stored;
    }
  } catch {
    // Gracefully handle blocked sessionStorage
  }

  return DEFAULT_PALETTE;
}

function subscribePalette(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onChange = () => callback();
  window.addEventListener(PALETTE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener(PALETTE_CHANGE_EVENT, onChange);
  };
}

function PaletteQuerySync({ onSync }: { onSync: (next: VisitorPaletteId) => void }) {
  const searchParams = useSearchParams();
  const queryPalette = searchParams.get("palette");

  useEffect(() => {
    if (isValidVisitorPalette(queryPalette)) {
      onSync(queryPalette);
    }
  }, [queryPalette, onSync]);

  return null;
}

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const palette = useSyncExternalStore(
    subscribePalette,
    readClientPalette,
    () => DEFAULT_PALETTE
  );

  const applyPalette = useCallback((next: VisitorPaletteId) => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.palette = next;
    }
    try {
      window.sessionStorage.setItem(PALETTE_STORAGE_KEY, next);
    } catch {
      // Ignore sessionStorage unavailability
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(PALETTE_CHANGE_EVENT));
    }
  }, []);

  const setPalette = useCallback(
    (next: VisitorPaletteId) => {
      applyPalette(next);
      // Clean explicit ?palette query param on interactive user selection so navigation reflects session state
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (params.has("palette")) {
          params.delete("palette");
          const qs = params.toString();
          router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
        }
      }
    },
    [applyPalette, pathname, router]
  );

  return (
    <PaletteContext.Provider value={{ palette, setPalette }}>
      <Suspense fallback={null}>
        <PaletteQuerySync onSync={applyPalette} />
      </Suspense>
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  return useContext(PaletteContext);
}
