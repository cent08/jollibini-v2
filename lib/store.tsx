"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { COLLECTIBLES } from "@/lib/data/collectibles";
import { DEFAULT_QUERY, type Query } from "@/lib/collection";
import type { ViewMode } from "@/lib/types";

const STORAGE_KEY = "jollibini-v2-tracker";

interface PersistedState {
  owned: string[];
  view: ViewMode;
  query: Omit<Query, "search">;
  /** Set once the 100% celebration has fired, so it doesn't replay on every load. */
  celebrated: boolean;
}

interface CollectionContextValue {
  hydrated: boolean;
  owned: ReadonlySet<string>;
  view: ViewMode;
  query: Query;
  /** True while the completion celebration (confetti + dialog) should show. */
  celebrationVisible: boolean;
  toggleOwned: (id: string) => void;
  markAll: (owned: boolean) => void;
  resetCollection: () => void;
  importOwned: (ids: string[]) => number;
  dismissCelebration: () => void;
  setView: (view: ViewMode) => void;
  setQuery: (patch: Partial<Query>) => void;
}

const CollectionContext = createContext<CollectionContextValue | null>(null);

const VALID_IDS = new Set(COLLECTIBLES.map((c) => c.id));

function loadPersisted(): PersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      owned: Array.isArray(parsed.owned)
        ? parsed.owned.filter((id): id is string => VALID_IDS.has(id as string))
        : [],
      view: parsed.view === "album" ? "album" : "grid",
      query: {
        ownership: parsed.query?.ownership ?? DEFAULT_QUERY.ownership,
        category: parsed.query?.category ?? DEFAULT_QUERY.category,
        member: parsed.query?.member ?? DEFAULT_QUERY.member,
        sort: parsed.query?.sort ?? DEFAULT_QUERY.sort,
      },
      celebrated: Boolean(parsed.celebrated),
    };
  } catch {
    return null;
  }
}

export function CollectionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [owned, setOwned] = useState<Set<string>>(new Set());
  const [view, setView] = useState<ViewMode>("grid");
  const [query, setQueryState] = useState<Query>(DEFAULT_QUERY);
  const [celebrated, setCelebrated] = useState(false);
  const [celebrationVisible, setCelebrationVisible] = useState(false);

  // Standard SSR-safe localStorage hydration: server HTML renders the
  // default state, then the client applies the saved state after mount.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect --
       localStorage can only be read on the client; hydrating after mount
       is the pattern that keeps server and client markup identical. */
    const persisted = loadPersisted();
    if (persisted) {
      setOwned(new Set(persisted.owned));
      setView(persisted.view);
      setQueryState((q) => ({ ...q, ...persisted.query }));
      setCelebrated(persisted.celebrated);
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const skipSave = useRef(true);
  useEffect(() => {
    if (!hydrated) return;
    // Skip the save triggered by hydration itself.
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    const state: PersistedState = {
      owned: Array.from(owned),
      view,
      query: {
        ownership: query.ownership,
        category: query.category,
        member: query.member,
        sort: query.sort,
      },
      celebrated,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or unavailable — tracking still works for the session.
    }
  }, [hydrated, owned, view, query, celebrated]);

  /** Fires the celebration the first time an action completes the collection. */
  const applyOwned = useCallback(
    (next: Set<string>) => {
      setOwned(next);
      if (next.size === VALID_IDS.size && !celebrated) {
        setCelebrated(true);
        setCelebrationVisible(true);
      }
      // Emptying the collection re-arms the celebration for the next 100%.
      if (next.size === 0) {
        setCelebrated(false);
        setCelebrationVisible(false);
      }
    },
    [celebrated],
  );

  const toggleOwned = useCallback(
    (id: string) => {
      const next = new Set(owned);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      applyOwned(next);
    },
    [owned, applyOwned],
  );

  const markAll = useCallback(
    (ownedAll: boolean) => {
      applyOwned(ownedAll ? new Set(VALID_IDS) : new Set());
    },
    [applyOwned],
  );

  const resetCollection = useCallback(() => {
    applyOwned(new Set());
  }, [applyOwned]);

  const importOwned = useCallback(
    (ids: string[]) => {
      const valid = ids.filter((id) => VALID_IDS.has(id));
      applyOwned(new Set(valid));
      return valid.length;
    },
    [applyOwned],
  );

  const dismissCelebration = useCallback(() => {
    setCelebrationVisible(false);
  }, []);

  const setQuery = useCallback((patch: Partial<Query>) => {
    setQueryState((q) => ({ ...q, ...patch }));
  }, []);

  const value = useMemo<CollectionContextValue>(
    () => ({
      hydrated,
      owned,
      view,
      query,
      celebrationVisible,
      toggleOwned,
      markAll,
      resetCollection,
      importOwned,
      dismissCelebration,
      setView,
      setQuery,
    }),
    [
      hydrated,
      owned,
      view,
      query,
      celebrationVisible,
      toggleOwned,
      markAll,
      resetCollection,
      importOwned,
      dismissCelebration,
      setQuery,
    ],
  );

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection(): CollectionContextValue {
  const ctx = useContext(CollectionContext);
  if (!ctx)
    throw new Error("useCollection must be used inside CollectionProvider");
  return ctx;
}
