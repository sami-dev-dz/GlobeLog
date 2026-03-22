import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import GlobeMap from "../components/GlobeMap";
import DashboardSidebar from "../components/DashboardSidebar";
import User from "../components/User";

function AppLayout() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Sidebar slides in from left
      gsap.from(".app-sidebar", { x: -60, opacity: 0, duration: 0.9, ease: "power3.out" });
      // Map fades in
      gsap.from(".app-map-container", { opacity: 0, duration: 1.2, delay: 0.3 });
    }, containerRef);
    return () => ctx.revert();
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
