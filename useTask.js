import { useState } from "react";

/** Tracks loading / error / data for one async action. */
export function useTask() {
  const [state, setState] = useState({ loading: false, error: null, data: null });
  const run = async (fn) => {
    setState({ loading: true, error: null, data: null });
    try {
      const data = await fn();
      setState({ loading: false, error: null, data });
      return data;
    } catch (e) {
      setState({ loading: false, error: e.message, data: null });
    }
  };
  return [state, run];
}
