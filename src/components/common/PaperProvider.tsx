'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface PaperState {
  /** Question id to the index of the option the visitor filled in */
  picks: Record<string, number>;
  showAll: boolean;
  pick: (id: string, option: number) => void;
  toggleAll: () => void;
  reset: () => void;
}

const PaperContext = createContext<PaperState | null>(null);

export function PaperProvider({ children }: { children: React.ReactNode }) {
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [showAll, setShowAll] = useState(false);

  // The first answer counts, like on a real sheet
  const pick = useCallback((id: string, option: number) => {
    setPicks((prev) => (id in prev ? prev : { ...prev, [id]: option }));
  }, []);
  const toggleAll = useCallback(() => setShowAll((on) => !on), []);
  const reset = useCallback(() => {
    setPicks({});
    setShowAll(false);
  }, []);

  const value = useMemo(
    () => ({ picks, showAll, pick, toggleAll, reset }),
    [picks, showAll, pick, toggleAll, reset],
  );

  return <PaperContext.Provider value={value}>{children}</PaperContext.Provider>;
}

export function usePaper(): PaperState {
  const state = useContext(PaperContext);
  if (!state) throw new Error('usePaper must be used inside PaperProvider');
  return state;
}
