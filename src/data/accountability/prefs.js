// In-memory view preferences shared across the accountability pages
// (component toggles, unverified-leads switch, scope). Nothing is persisted:
// no localStorage, no cookies, no URL state.
import { useEffect, useState } from "react";
import { DEFAULT_COMPONENTS, SHOW_UNVERIFIED_LEADS_DEFAULT, DEFAULT_SCOPE } from "./config.js";

function makeStore(initial) {
  let value = initial;
  const listeners = new Set();
  const get = () => value;
  const set = (next) => {
    value = typeof next === "function" ? next(value) : next;
    listeners.forEach((fn) => fn(value));
  };
  const use = () => {
    const [v, setV] = useState(value);
    useEffect(() => {
      listeners.add(setV);
      setV(value);
      return () => listeners.delete(setV);
    }, []);
    return [v, set];
  };
  return { get, set, use };
}

export const componentToggles = makeStore([...DEFAULT_COMPONENTS]);
export const unverifiedLeads = makeStore(SHOW_UNVERIFIED_LEADS_DEFAULT);
export const scopePref = makeStore(DEFAULT_SCOPE); // "current" | "all"

export const useComponentToggles = componentToggles.use;
export const useUnverifiedLeads = unverifiedLeads.use;
export const useScope = scopePref.use;

export function toggleComponent(key) {
  componentToggles.set((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));
}

export function resetComponents() {
  componentToggles.set([...DEFAULT_COMPONENTS]);
}
