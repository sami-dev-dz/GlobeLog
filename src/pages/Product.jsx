import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

function TravelIllustration() {
  return (
    <svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: "100%", maxHeight: "320px" }}>
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="globeGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      {/* Background circle */}
      <circle cx="200" cy="160" r="150" fill="url(#skyGrad)" />
      {/* Globe */}
      <circle cx="200" cy="165" r="100" fill="url(#globeGrad2)" opacity="0.85" />
      {/* Grid lines */}
      <ellipse cx="200" cy="165" rx="50" ry="100" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <ellipse cx="200" cy="165" rx="100" ry="50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <line x1="200" y1="65" x2="200" y2="265" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <line x1="100" y1="165" x2="300" y2="165" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      {/* Continent shapes */}
      <path d="M150 130 C135 128,120 148,132 168 C144 188,162 178,170 155 C178 132,165 132,150 130 Z" fill="rgba(255,255,255,0.85)" />
      <path d="M230 120 C210 115,215 165,235 188 C255 210,275 175,265 145 C255 120,250 125,230 120 Z" fill="rgba(255,255,255,0.85)" />
      {/* Flight arc */}
      <path d="M145 145 Q200 80 262 148" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6,4" />
      {/* Plane icon */}
      <g transform="translate(197,96) rotate(30)">
        <path d="M0 -8 L4 4 L0 2 L-4 4 Z" fill="#f59e0b" />
        <path d="M-6 1 L6 1" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Pin 1 */}
      <path d="M145 145 C140 145,135 150,135 155 C135 162,145 172,145 172 C145 172,155 162,155 155 C155 150,150 145,145 145 Z" fill="#EF4444" />
      <circle cx="145" cy="155" r="4" fill="white" />
      {/* Pin 2 */}
      <path d="M262 148 C257 148,252 153,252 158 C252 165,262 175,262 175 C262 175,272 165,272 158 C272 153,267 148,262 148 Z" fill="#EF4444" />
      <circle cx="262" cy="158" r="4" fill="white" />
      {/* Stars */}
      <circle cx="60" cy="50" r="2" fill="#f59e0b" opacity="0.7" />
      <circle cx="340" cy="40" r="1.5" fill="#f59e0b" opacity="0.6" />
      <circle cx="80" cy="260" r="1.5" fill="#10b981" opacity="0.6" />
      <circle cx="350" cy="250" r="2" fill="#3b82f6" opacity="0.7" />
    </svg>
  );
}

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <TravelIllustration />
        <div>
          <h2>About GlobeLog.</h2>
          <p>
            GlobeLog is your intelligent travel companion — designed to capture
            every journey, destination, and memory you make across the world.
            From hidden gems to iconic landmarks, log it all.
          </p>
          <p>
            Built for adventurers, backpackers, digital nomads, and anyone
            curious about the world. Mark your map, relive your stories, and
            inspire your next adventure.
          </p>
        </div>
      </section>
    </main>
  );
}

