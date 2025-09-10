import SidebarCard from "../SidebarCard/SidebarCard.jsx";
import MenuItem from "../MenuItem/MenuItem.jsx";
import ActionButton from "../ActionButton/ActionButton.jsx";
import "./dashboardMenu.css";

export default function DashboardMenu() {
  return (
    <SidebarCard title="Meetzy">
      <nav className="sb-list" aria-label="Dashboard sections">
        <MenuItem icon="▦" label="Dashboard" />
        <MenuItem icon="🗓️" label="Eventos" />
        <MenuItem icon="👥" label="Comunidades" />
        <MenuItem icon="🔔" label="Notificaciones" />
        <MenuItem icon="👤" label="Perfil" />
      </nav>

      <div className="sb-divider" />

      <div className="sb-actions">
        <ActionButton label="Crea un recuerdo" />
        <ActionButton label="Crea una comunidad" />
        <ActionButton label="Votación de evento" />
      </div>
    </SidebarCard>
  );
}
