import { useState } from "react";
import { api } from "../api.js";
import { useTask } from "../useTask.js";
import Dropzone from "../components/Dropzone.jsx";
import Status from "../components/Status.jsx";
import { NutritionResult, FreshnessResult } from "../components/Results.jsx";

export default function Analyze() {
  const [file, setFile] = useState(null);
  const [note, setNote] = useState("");
  const [state, run] = useTask();

  const submit = () => run(async () => {
    const [nutrition, freshness] = await Promise.all([api.recognize(file, note), api.freshness(file)]);
    return { nutrition, freshness };
  });

  return (
    <>
      <div className="panel">
        <Dropzone kind="image" label="Choose a food photo" onFile={setFile} />
        <label className="field">Anything we should know? (optional)
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. homemade, about 300 g" />
        </label>
        <button className="primary" disabled={!file || state.loading} onClick={submit}>Analyze food</button>
      </div>
      <Status {...state} />
      {state.data && (<><NutritionResult d={state.data.nutrition} /><FreshnessResult d={state.data.freshness} /></>)}
    </>
  );
}
