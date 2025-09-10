// src/pages/Dashboard.jsx
import DashboardMenu from "../components//DashboardMenu//DashboardMenu.jsx";


export default function Dashboard() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24, padding: 24 }}>
      <DashboardMenu />
      
    </div>
  );
}
