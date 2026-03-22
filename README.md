<div align="center">
  <h1 align="center">🌍 GlobeLog</h1>
  <p align="center">
    <strong>A premium, animated React application to track your worldwide adventures.</strong>
  </p>
  <p align="center">
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-18.2+-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" /></a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" /></a>
    <a href="https://pigeon-maps.js.org/"><img src="https://img.shields.io/badge/Map-Pigeon%20Maps-0ea5e9?style=flat-square" alt="Pigeon Maps" /></a>
    <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" /></a>
  </p>
</div>

---

## 🌍 Overview

**GlobeLog** is a sophisticated, interactive map tracking application built with modern React. It allows users to document and visualize the places they've visited across the globe. Powered by Pigeon Maps for blazing-fast rendering and an ultra-polished glassmorphism UI, GlobeLog offers a premium experience with fluid GSAP animations and native light/dark mode support.

## 🚀 Key Features

*   **Interactive Map:** Click anywhere on the map to add a destination via reverse geocoding.
*   **Premium UI/UX:** Glassmorphism sidebar built entirely in pure Vanilla CSS (no Tailwind).
*   **GSAP Animations:** Staggered reveals, smooth route transitions, and hover micro-interactions.
*   **Light / Dark Mode:** Smooth animated theme switching with persistent toggle.
*   **Fully Responsive:** Mobile-first layout — sidebar and map stack cleanly on all screen sizes.
*   **Performance First:** `useMemo`, `useCallback`, `React.memo`, lazy-loaded routes, and `useReducer`-based state management.
*   **Inline SVG Graphics:** All icons and illustrations are inline SVG — no external image dependencies.

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18+ (Hooks & Context API) |
| Routing | React Router DOM v6 (lazy + Suspense) |
| Map Engine | [Pigeon Maps](https://pigeon-maps.js.org/) |
| Animation | GSAP (GreenSock) |
| Styling | Pure Vanilla CSS3 + CSS Variables |
| Mock API | json-server |
| Typography | [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts |

## 🏁 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

```bash
git clone https://github.com/sami-dev-dz/GlobeLog.git
cd globelog
npm install
```

### Environment Setup
```bash
cp .env.example .env
```

### Running Locally

```bash
npm start
```

> This single command starts **both** the Vite dev server (port 5173) and the json-server mock API (port 9000) simultaneously.

The app will be available at `http://localhost:5173`.

> **Login credentials:** `jack@example.com` / `qwerty`

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components (GlobeMap, PlacesList, Form…)
├── contexts/       # PlacesContext, MockAuthContext
├── hooks/          # useGeolocation, useUrlPosition
└── pages/          # Homepage, AppLayout, Login, Product, Pricing…
```

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: Add AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License.

---

<div align="center">
  <p>Track the World. Elegantly. 🌍</p>
</div>
