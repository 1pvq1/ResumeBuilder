import { useMemo, useSyncExternalStore } from "react";
import type { ObservableStore } from "./createObservableStore";

interface SelectedStore<TSelection> {
  getSnapshot: () => TSelection;
  subscribe: (listener: () => void) => () => void;
}

function createSelectedStore<TSnapshot, TSelection>(
  store: ObservableStore<TSnapshot>,
  selector: (snapshot: TSnapshot) => TSelection,
  isEqual: (left: TSelection, right: TSelection) => boolean,
): SelectedStore<TSelection> {
  let selection = selector(store.getSnapshot());

  const updateSelection = () => {
    const nextSelection = selector(store.getSnapshot());
    if (isEqual(selection, nextSelection)) return false;
    selection = nextSelection;
    return true;
  };

  return {
    getSnapshot: () => selection,
    subscribe: (listener) => {
      const unsubscribe = store.subscribe(() => {
        if (updateSelection()) listener();
      });
      if (updateSelection()) listener();
      return unsubscribe;
    },
  };
}

export function useStoreSelector<TSnapshot, TSelection>(
  store: ObservableStore<TSnapshot>,
  selector: (snapshot: TSnapshot) => TSelection,
  isEqual: (left: TSelection, right: TSelection) => boolean = Object.is,
) {
  const selectedStore = useMemo(
    () => createSelectedStore(store, selector, isEqual),
    [isEqual, selector, store],
  );

  return useSyncExternalStore(selectedStore.subscribe, selectedStore.getSnapshot, selectedStore.getSnapshot);
}
