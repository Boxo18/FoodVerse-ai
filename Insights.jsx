import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useTask } from "../useTask.js";
import Status from "../components/Status.jsx";

const KIND = { nutrition: "Dishes analyzed", freshness: "Freshness checks", hygiene: "Hygiene audits", recipe: "Recipes", mealplan: "Meal plans", query: "Questions" };

export default function Insights() {
  const [state, run] = useTask();
  const load = (ai = false) => run(() => api.insights(ai));
  useEffect(() => { load(); }, []);
  const d = state.data;

  return (
    <>
      <Status {...state} text="Loading insights…" />
      {d && Object.keys(d.totals).length === 0 && <p className="status">No history yet. Analyze a dish to start building insights.</p>}
      {d && Object.keys(d.totals).length > 0 && (
        <>
          <div className="macros">
            {Object.entries(d.totals).map(([k, v]) => <div className="macro" key={k}><b>{v}</b><small>{KIND[k] || k}</small></div>)}
          </div>
          {d.alerts.length > 0 && (
            <section className="card alert"><h3>Alerts</h3><ul>{d.alerts.map((a, i) => <li key={i}>{a}</li>)}</ul></section>
          )}
          <section className="card">
            <h3>Nutrition averages</h3>
            <div className="macros">
              <div className="macro"><b>{d.nutrition.avg_calories ?? "–"}</b><small>Calories (kcal)</small></div>
              <div className="macro"><b>{d.nutrition.avg_protein_g ?? "–"}</b><small>Protein (g)</small></div>
              <div className="macro"><b>{d.nutrition.avg_carbs_g ?? "–"}</b><small>Carbs (g)</small></div>
              <div className="macro"><b>{d.nutrition.avg_fat_g ?? "–"}</b><small>Fat (g)</small></div>
              <div className="macro"><b>{d.nutrition.avg_health_score ?? "–"}</b><small>Health score</small></div>
              <div className="macro"><b>{d.avg_hygiene_score ?? "–"}</b><small>Hygiene score</small></div>
            </div>
          </section>
          <section className="card">
            <h3>Freshness results</h3>
            {Object.entries(d.freshness_counts).map(([k, v]) => {
              const max = Math.max(1, ...Object.values(d.freshness_counts));
              return <div className="bar" key={k}><span>{k}</span><i style={{ width: `${(v / max) * 100}%` }} className={k === "Fresh" ? "ok" : k === "Spoiled" ? "bad" : "warn"} /><em>{v}</em></div>;
            })}
          </section>
          <section className="card">
            <h3>AI summary</h3>
            {d.ai_summary ? <p>{d.ai_summary}</p> : <button className="ghost" onClick={() => load(true)}>Write a summary with recommendations</button>}
          </section>
          <section className="card">
            <h3>Recent activity</h3>
            <ul className="checks">{d.recent.map((r, i) => <li key={i}><strong>{KIND[r.kind] || r.kind}</strong> <span className="muted">{r.summary} · {r.created_at}</span></li>)}</ul>
          </section>
        </>
      )}
    </>
  );
}
