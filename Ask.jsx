import { useRef, useState } from "react";
import { api } from "../api.js";
import { useTask } from "../useTask.js";
import Status from "../components/Status.jsx";

export default function Ask() {
  const [q, setQ] = useState("");
  const [audio, setAudio] = useState(null);
  const [recording, setRecording] = useState(false);
  const rec = useRef(null);
  const [state, run] = useTask();

  const toggleRecord = async () => {
    if (recording) { rec.current.stop(); return; }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    rec.current = new MediaRecorder(stream);
    rec.current.ondataavailable = (e) => chunks.push(e.data);
    rec.current.onstop = () => {
      const type = rec.current.mimeType || "audio/webm";
      setAudio(new File(chunks, "question.webm", { type: type.split(";")[0] }));
      stream.getTracks().forEach((t) => t.stop());
      setRecording(false);
    };
    rec.current.start();
    setRecording(true);
  };

  return (
    <>
      <div className="panel">
        <label className="field">Your question
          <textarea rows={3} value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Is it safe to reheat rice the next day?" />
        </label>
        <div className="row">
          <button type="button" className="ghost" onClick={toggleRecord}>{recording ? "Stop recording" : "Record a voice question"}</button>
          {audio && <><audio src={URL.createObjectURL(audio)} controls /><button type="button" className="ghost" onClick={() => setAudio(null)}>Remove</button></>}
        </div>
        <button className="primary" disabled={(!q && !audio) || state.loading} onClick={() => run(() => api.query(q, audio))}>Ask</button>
      </div>
      <Status {...state} text="Thinking…" />
      {state.data && (
        <section className="card">
          <p className="muted">You asked: {state.data.transcript}</p>
          <p>{state.data.answer}</p>
        </section>
      )}
    </>
  );
}
