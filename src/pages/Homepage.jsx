import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import PageNav from "../components/PageNav";
import styles from "./Homepage.module.css";

export default function Homepage() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.2 } });

    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, delay: 0.2 }
    )
    .fromTo(subtitleRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0 }, 
      "-=0.8"
    )
    .fromTo(buttonRef.current, 
      { opacity: 0, scale: 0.9 }, 
      { opacity: 1, scale: 1, ease: "back.out(1.7)" }, 
      "-=0.6"
    );
  }, []);

  return (
    <main className={styles.homepage}>
      <PageNav />

      <section ref={sectionRef}>
        <h1 ref={titleRef}>
          You travel the world.
          <br />
          GlobeLog keeps track of your adventures.
        </h1>
        <h2 ref={subtitleRef}>
          A premium world map that tracks your footsteps into every city you can think
          of. Never forget your wonderful experiences, and show your friends how
          you have wandered the world.
        </h2>
        <div ref={buttonRef}>
          <Link to="/login" className="cta-button">
            Start tracking now
          </Link>
        </div>
      </section>
    </main>
  );
}
