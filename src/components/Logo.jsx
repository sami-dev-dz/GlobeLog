import { Link } from "react-router-dom";

const GlobeIconSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
    <defs>
      <linearGradient id="lgGlobe" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="28" fill="url(#lgGlobe)" />
    <ellipse cx="32" cy="32" rx="14" ry="28" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
    <ellipse cx="32" cy="32" rx="28" ry="14" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
    <line x1="32" y1="4" x2="32" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
    <line x1="4" y1="32" x2="60" y2="32" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
    <path d="M32 10 C25 10,19 16,19 23 C19 32,32 46,32 46 C32 46,45 32,45 23 C45 16,39 10,32 10 Z" fill="#EF4444" />
    <circle cx="32" cy="23" r="5" fill="white" />
  </svg>
);

function Logo() {
  return (
    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none' }}>
      <GlobeIconSVG />
      <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-text-primary)' }}>GlobeLog</span>
    </Link>
  );
}

export default Logo;

