// Uses the same styles as Product
import PageNav from "../components/PageNav";
import styles from "./Product.module.css";
import { Link } from "react-router-dom";

function PricingIllustration() {
  return (
    <svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: "100%", maxHeight: "320px" }}>
      <defs>
        <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="bgGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      {/* Background */}
      <rect width="400" height="320" rx="20" fill="url(#bgGrad2)" />
      {/* Main pricing card */}
      <rect x="110" y="40" width="180" height="240" rx="16" fill="url(#cardGrad)" opacity="0.9" />
      {/* Card shine */}
      <rect x="110" y="40" width="180" height="80" rx="16" fill="rgba(255,255,255,0.12)" />
      {/* Star badge */}
      <circle cx="200" cy="72" r="28" fill="rgba(255,255,255,0.2)" />
      <text x="200" y="79" textAnchor="middle" fontSize="22" fill="white">⭐</text>
      {/* Price */}
      <text x="200" y="138" textAnchor="middle" fontSize="32" fontWeight="800" fill="white">$9</text>
      <text x="200" y="158" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.75)">/month</text>
      {/* Divider */}
      <line x1="130" y1="172" x2="270" y2="172" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      {/* Feature checkmarks */}
      {[190, 210, 230].map((y, i) => (
        <g key={i}>
          <circle cx="145" cy={y} r="8" fill="rgba(255,255,255,0.2)" />
          <text x="145" y={y + 4} textAnchor="middle" fontSize="10" fill="white">✓</text>
          <rect x="162" y={y - 5} width={["80","68","75"][i]} height="10" rx="5" fill="rgba(255,255,255,0.25)" />
        </g>
      ))}
      {/* CTA button area */}
      <rect x="135" y="252" width="130" height="18" rx="9" fill="rgba(255,255,255,0.35)" />
      {/* Floating pins decoration */}
      <path d="M68 100 C63 100,58 105,58 110 C58 117,68 128,68 128 C68 128,78 117,78 110 C78 105,73 100,68 100 Z" fill="#EF4444" opacity="0.85" />
      <circle cx="68" cy="110" r="4.5" fill="white" />
      <path d="M330 180 C325 180,320 185,320 190 C320 197,330 208,330 208 C330 208,340 197,340 190 C340 185,335 180,330 180 Z" fill="#f59e0b" opacity="0.85" />
      <circle cx="330" cy="190" r="4.5" fill="white" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <div>
          <h2>
            Simple pricing.
            <br />
            Just $9/month.
          </h2>
          <p>
            One plan. Everything included. Track unlimited destinations,
            add personal notes, and explore your journey history — all for less
            than a cup of coffee per week.
          </p>
          <Link to="/app" className="cta-button">Start tracking free →</Link>
        </div>
        <PricingIllustration />
      </section>
    </main>
  );
}

