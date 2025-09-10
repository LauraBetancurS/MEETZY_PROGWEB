export default function SidebarCard({ title, children }) {
  return (
    <aside className="sb-card">
      <h2 className="sb-title">{title}</h2>
      <div className="sb-content">{children}</div>
    </aside>
  );
}
