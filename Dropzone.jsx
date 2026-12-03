import { useEffect, useState } from "react";

/** File picker with preview. kind: "image" | "video" | "audio". */
export default function Dropzone({ kind, label, onFile }) {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!file) return setUrl(null);
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  const pick = (f) => { setFile(f); onFile(f); };

  return (
    <label className={file ? "drop filled" : "drop"}>
      <input type="file" accept={`${kind}/*`} onChange={(e) => e.target.files[0] && pick(e.target.files[0])} />
      {url && kind === "image" && <img src={url} alt="Selected upload preview" />}
      {url && kind === "video" && <video src={url} controls muted />}
      {url && kind === "audio" && <audio src={url} controls />}
      <span>{file ? `${file.name} (choose another)` : label}</span>
    </label>
  );
}
