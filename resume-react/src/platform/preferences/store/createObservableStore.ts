export interface ObservableStore<T> {
  getSnapshot: () => T;
  setSnapshot: (updater: T | ((current: T) => T)) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createObservableStore<T>(initialSnapshot: T): ObservableStore<T> {
  let snapshot = initialSnapshot;
  const listeners = new Set<() => void>();

  return {
    getSnapshot: () => snapshot,
    setSnapshot: (updater) => {
      const nextSnapshot = typeof updater === "function"
        ? (updater as (current: T) => T)(snapshot)
        : updater;

      if (Object.is(snapshot, nextSnapshot)) {
        return;
      }

      snapshot = nextSnapshot;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
