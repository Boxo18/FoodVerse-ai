const Chips = ({ items }) => <ul className="chips">{items.map((i, k) => <li key={k}>{i}</li>)}</ul>;
const Macro = ({ label, value, unit }) => <div className="macro"><b>{value}</b><small>{label}{unit ? ` (${unit})` : ""}</small></div>;

export function NutritionResult({ d }) {
  return (
    <section className="card">
      <h3>{d.dish_name}</h3>
      <p className="muted">{d.serving_size}</p>
      <div className="macros">
        <Macro label="Calories" value={d.calories} unit="kcal" />
        <Macro label="Protein" value={d.protein_g} unit="g" />
        <Macro label="Carbs" value={d.carbs_g} unit="g" />
        <Macro label="Fat" value={d.fat_g} unit="g" />
        <Macro label="Fiber" value={d.fiber_g} unit="g" />
        <Macro label="Health score" value={`${d.health_score}/10`} />
      </div>
      <p>{d.summary}</p>
      <h4>Ingredients</h4><Chips items={d.ingredients} />
      {d.allergens.length > 0 && (<><h4>Possible allergens</h4><Chips items={d.allergens} /></>)}
      {d.healthier_swaps.length > 0 && (<><h4>Healthier swaps</h4><ul>{d.healthier_swaps.map((s, i) => <li key={i}>{s}</li>)}</ul></>)}
    </section>
  );
}

const tone = { Fresh: "ok", "Moderately Fresh": "warn", Spoiled: "bad" };
export function FreshnessResult({ d }) {
  return (
    <section className="card">
      <h3>{d.item}</h3>
      <p><span className={`pill ${tone[d.status]}`}>{d.status}</span> <span className="muted">{Math.round(d.confidence * 100)}% confidence · {d.safe_to_eat ? "looks safe to eat" : "not recommended to eat"}</span></p>
      <h4>What the model saw</h4><ul>{d.visual_signs.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h4>Storage advice</h4><p>{d.storage_advice}</p>
    </section>
  );
}

export function HygieneResult({ d }) {
  const level = d.overall_score >= 80 ? "ok" : d.overall_score >= 60 ? "warn" : "bad";
  return (
    <section className="card">
      <h3>Hygiene score <span className={`pill ${level}`}>{d.overall_score}/100</span></h3>
      <p>{d.summary}</p>
      <ul className="checks">
        {d.checks.map((c, i) => (
          <li key={i}><b className={c.compliant ? "okt" : "badt"}>{c.compliant ? "Pass" : "Fail"}</b> <strong>{c.name}</strong><span className="muted"> {c.note}</span></li>
        ))}
      </ul>
      {d.violations.length > 0 && (<><h4>Violations</h4><ul>{d.violations.map((v, i) => <li key={i}>{v}</li>)}</ul></>)}
      <h4>Recommendations</h4><ul>{d.recommendations.map((v, i) => <li key={i}>{v}</li>)}</ul>
    </section>
  );
}

export function RecipeResult({ d }) {
  return (
    <section className="card">
      <h3>{d.title}</h3>
      <p className="muted">Serves {d.servings} · {d.prep_time_min} min prep · {d.cook_time_min} min cooking</p>
      <h4>Ingredients</h4><ul>{d.ingredients.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h4>Steps</h4><ol>{d.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      {d.tips.length > 0 && (<><h4>Tips</h4><ul>{d.tips.map((s, i) => <li key={i}>{s}</li>)}</ul></>)}
    </section>
  );
}

export function MealPlanResult({ d }) {
  return (
    <>
      {d.days.map((day, i) => (
        <section className="card" key={i}>
          <h3>{day.day} <span className="muted">{day.total_calories} kcal</span></h3>
          <ul className="checks">
            {day.meals.map((m, j) => (
              <li key={j}><strong>{m.type}:</strong> {m.name} <span className="muted">{m.calories} kcal. {m.description}</span></li>
            ))}
          </ul>
        </section>
      ))}
      <section className="card"><h3>Shopping list</h3><Chips items={d.shopping_list} /><p className="muted">{d.notes}</p></section>
    </>
  );
}
