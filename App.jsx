import { useState } from "react";
import Analyze from "./pages/Analyze.jsx";
import Hygiene from "./pages/Hygiene.jsx";
import Cook from "./pages/Cook.jsx";
import MealPlan from "./pages/MealPlan.jsx";
import Ask from "./pages/Ask.jsx";
import Insights from "./pages/Insights.jsx";

const TABS = [
  { id: "analyze", label: "Analyze a dish", hint: "Nutrition and freshness from one photo", view: Analyze },
  { id: "hygiene", label: "Kitchen hygiene", hint: "Audit a short kitchen video", view: Hygiene },
  { id: "cook", label: "Cook", hint: "Recipes from a request or a photo", view: Cook },
  { id: "plan", label: "Meal plan", hint: "Plans built around your goals", view: MealPlan },
  { id: "ask", label: "Ask FoodVerse", hint: "Type or speak a food question", view: Ask },
  { id: "insights", label: "Insights", hint: "Your history, alerts and trends", view: Insights },
];

export default function App() {
  const [tab, setTab] = useState("analyze");
  const current = TABS.find((t) => t.id === tab);
  const View = current.view;

  return (
    <div className="shell">
      <nav className="side" aria-label="Main">
        <h1 className="brand">FoodVerse<span>AI</span></h1>
        <ul>
          {TABS.map((t) => (
            <li key={t.id}>
              <button className={t.id === tab ? "nav on" : "nav"} onClick={() => setTab(t.id)} aria-current={t.id === tab}>
                {t.label}
              </button>
            </li>
          ))}
        </ul>
        <p className="fine">Results are AI estimates, not medical or legal food-safety advice.</p>
      </nav>
      <main className="main">
        <header>
          <h2>{current.label}</h2>
          <p>{current.hint}</p>
        </header>
        <View />
      </main>
    </div>
  );
}
