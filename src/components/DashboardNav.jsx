import { NavLink } from "react-router-dom";
import styles from "./DashboardNav.module.css";

function DashboardNav() {
  return (
    <nav className={styles.nav}>
      <ul>
        <li>
          <NavLink to="places">Places</NavLink>
        </li>
        <li>
          <NavLink to="regions">Regions</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default DashboardNav;
