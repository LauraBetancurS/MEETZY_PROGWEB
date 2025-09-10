export default function MenuItem({ icon, label }) {
  return (
    <button className="sb-item" type="button">
      <span className="sb-item__icon" aria-hidden>{icon}</span>
      <span className="sb-item__label">{label}</span>
    </button>
  );
}
