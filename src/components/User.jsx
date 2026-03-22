import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/MockAuthContext";
import styles from "./User.module.css";

function AvatarSVG() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" style={{ borderRadius: "50%", display: "block" }}>
      <defs>
        <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="var(--color-brand--2)" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill="url(#avatarGrad)" />
      {/* Globe grid lines */}
      <ellipse cx="20" cy="20" rx="8" ry="14" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      <ellipse cx="20" cy="20" rx="14" ry="8" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      <line x1="20" y1="6" x2="20" y2="34" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      <line x1="6" y1="20" x2="34" y2="20" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      {/* Map pin */}
      <path d="M20 9 C16.5 9,13.5 12,13.5 15.5 C13.5 20,20 27,20 27 C20 27,26.5 20,26.5 15.5 C26.5 12,23.5 9,20 9 Z" fill="#EF4444" />
      <circle cx="20" cy="15.5" r="2.8" fill="white" />
    </svg>
  );
}

function User() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleClick() {
    logout();
    navigate("/");
  }

  return (
    <div className={styles.user}>
      <AvatarSVG />
      <span>Welcome, {user.name}</span>
      <button onClick={handleClick}>Logout</button>
    </div>
  );
}

export default User;



