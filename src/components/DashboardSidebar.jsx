import { Outlet } from "react-router-dom";
import DashboardNav from "./DashboardNav";
import Logo from "./Logo";

function DashboardSidebar() {
  return (
    <div className="app-sidebar">
      <Logo />
      <DashboardNav />

      <Outlet />

      <footer style={{ marginTop: 'auto', paddingTop: '2rem' }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
          &copy; Copyright {new Date().getFullYear()} by GlobeLog Inc.
        </p>
      </footer>
    </div>
  );
}

export default DashboardSidebar;
