"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { freshState, readState, subscribeState, writeState, type DemoState } from "./store";

export function useDemoState() {
  const [state, setState] = useState<DemoState>(() => freshState());
  const current = useRef(state);
  useEffect(() => {
    const saved = readState(); current.current = saved; setState(saved);
    return subscribeState(() => { const next = readState(); current.current = next; setState(next); });
  }, []);
  const update = useCallback((fn: (previous: DemoState) => DemoState) => {
    const next = fn(current.current); current.current = next; writeState(next); setState(next);
  }, []);
  return [state, update] as const;
}
