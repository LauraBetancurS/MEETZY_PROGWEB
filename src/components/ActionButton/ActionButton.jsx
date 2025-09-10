export default function ActionButton({ icon = "+", label, onClick }) {
  return (
    <button className="sb-action" type="button" onClick={onClick}>
      <span className="sb-action__icon" aria-hidden>{icon}</span>
      <span className="sb-action__label">{label}</span>
    </button>
  );
}
