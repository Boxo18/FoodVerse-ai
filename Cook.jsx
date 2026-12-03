import { useState } from "react";
import { api } from "../api.js";
import { useTask } from "../useTask.js";
import Dropzone from "../components/Dropzone.jsx";
import Status from "../components/Status.jsx";
import { RecipeResult } from "../components/Results.jsx";

export default function Cook() {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [state, run] = useTask();
  return (
    <>
      <div className="panel">
        <label className="field">What do you want to cook?
          <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. a high-protein vegetarian dinner in 30 minutes" />
        </label>
        <Dropzone kind="image" label="Or add a photo of your ingredients (optional)" onFile={setFile} />
        <button className="primary" disabled={(!text && !file) || state.loading} onClick={() => run(() => api.cook(text || "Suggest a recipe from this photo", file))}>Get recipe</button>
      </div>
      <Status {...state} text="Writing your recipe…" />
      {state.data && <RecipeResult d={state.data} />}
    </>
  );
}
