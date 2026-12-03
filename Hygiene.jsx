import { useState } from "react";
import { api } from "../api.js";
import { useTask } from "../useTask.js";
import Dropzone from "../components/Dropzone.jsx";
import Status from "../components/Status.jsx";
import { HygieneResult } from "../components/Results.jsx";

export default function Hygiene() {
  const [file, setFile] = useState(null);
  const [state, run] = useTask();
  return (
    <>
      <div className="panel">
        <Dropzone kind="video" label="Choose a kitchen video (10 to 30 seconds works best)" onFile={setFile} />
        <button className="primary" disabled={!file || state.loading} onClick={() => run(() => api.hygiene(file))}>Run hygiene audit</button>
      </div>
      <Status {...state} text="Reviewing the video. This can take up to a minute…" />
      {state.data && <HygieneResult d={state.data} />}
    </>
  );
}
