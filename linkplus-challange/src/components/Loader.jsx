export default function Loader({ label = "Loading..." }) {
  return (
    <div role="status" aria-live="polite" className="loader">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
