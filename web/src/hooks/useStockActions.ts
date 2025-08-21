import { useCallback, useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { addHolding, removeHolding } from '../store/holdingSlice';
import { HoldingStockDTO } from '@the5ers/shared-types';

// Optional: add name when available (from search results)
export function useStockActions() {
  const dispatch = useAppDispatch();
  const [busySet, setBusySet] = useState<Set<string>>(new Set());

  const mark = (sym: string, on: boolean) =>
    setBusySet((prev) => {
      const s = new Set(prev);
      on ? s.add(sym) : s.delete(sym);
      return s;
    });

  const isBusy = useCallback((sym: string) => busySet.has(sym), [busySet]);

  const add = useCallback(
    async ({ symbol, name }: HoldingStockDTO) => {
      mark(symbol, true);
      try {
        await dispatch(addHolding({ symbol, name: name ?? symbol })).unwrap();
      } finally {
        mark(symbol, false);
      }
    },
    [dispatch]
  );

  const remove = useCallback(
    async (symbol: string) => {
      mark(symbol, true);
      try {
        await dispatch(removeHolding(symbol)).unwrap();
      } finally {
        mark(symbol, false);
      }
    },
    [dispatch]
  );

  return { add, remove, isBusy };
}
