export default function Status({ loading, error, text = "Analyzing…" }) {
  if (loading) return <p className="status" role="status">{text}</p>;
  if (error) return <p className="status err" role="alert">{error}</p>;
  return null;
}
