import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import GlobeMap from "../components/GlobeMap";
import DashboardSidebar from "../components/DashboardSidebar";
import User from "../components/User";

function AppLayout() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      // Desktop: Sidebar from left
      gsap.from(".app-sidebar", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
      });
      gsap.from(".app-map-container", {
        opacity: 0,
        scale: 1.05,
        duration: 1.5,
        delay: 0.2
      });
    });

    mm.add("(max-width: 900px)", () => {
      // Mobile: Sidebar from bottom
      gsap.from(".app-sidebar", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
      });
      gsap.from(".app-map-container", {
        y: -50,
        opacity: 0,
        duration: 1.2
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="app-container" ref={containerRef}>
      <DashboardSidebar />
      <GlobeMap />
      <User />
    </div>
  );
}

export default AppLayout;
