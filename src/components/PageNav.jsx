import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import styles from "./PageNav.module.css";

function PageNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
      <Logo />

      <button className={styles.mobileToggle} onClick={toggleMenu} aria-label="Toggle Navigation">
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <ul className={isOpen ? styles.show : ""}>
        <li>
          <NavLink to="/pricing" onClick={closeMenu}>Pricing</NavLink>
        </li>
        <li>
          <NavLink to="/product" onClick={closeMenu}>Product</NavLink>
        </li>
        <li>
          <NavLink to="/login" className={styles.ctaLink} onClick={closeMenu}>
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default PageNav;
