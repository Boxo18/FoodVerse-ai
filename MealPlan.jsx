import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useTask } from "../useTask.js";
import Status from "../components/Status.jsx";
import { MealPlanResult } from "../components/Results.jsx";

const FIELDS = [
  ["goal", "Goal", "text"],
  ["diet", "Diet", "text"],
  ["allergies", "Allergies", "text"],
  ["calories_target", "Daily calories", "number"],
  ["days", "Number of days", "number"],
  ["preferences", "Preferences", "text"],
];

export default function MealPlan() {
  const [p, setP] = useState(null);
  const [state, run] = useTask();
  useEffect(() => { api.profile().then(setP).catch(() => setP({ goal: "", diet: "", allergies: "", calories_target: 2000, days: 3, preferences: "" })); }, []);
  if (!p) return <p className="status">Loading your profile…</p>;

  const set = (k, type) => (e) => setP({ ...p, [k]: type === "number" ? Number(e.target.value) : e.target.value });
  return (
    <>
      <div className="panel grid">
        {FIELDS.map(([k, label, type]) => (
          <label className="field" key={k}>{label}<input type={type} value={p[k]} onChange={set(k, type)} min={type === "number" ? 1 : undefined} max={k === "days" ? 7 : undefined} /></label>
        ))}
        <button className="primary" disabled={state.loading} onClick={() => run(() => api.mealplan(p))}>Create meal plan</button>
      </div>
      <Status {...state} text="Planning your meals…" />
      {state.data && <MealPlanResult d={state.data} />}
    </>
  );
}
