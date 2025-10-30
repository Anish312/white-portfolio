import React, { useRef } from "react";
import "./Navbar.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(SplitText);

function Navbar() {
  const btnRefs = useRef([]); // array of refs

  useGSAP(() => {
    btnRefs.current.forEach((btn) => {
      if (!btn) return;

      // Find the child divs inside this button
      const titleA = btn.querySelector("#title-a");
      const titleAA = btn.querySelector("#title-aa");

      if (!titleA || !titleAA) return;

      const split = new SplitText(titleA, { type: "chars" });
      const splitb = new SplitText(titleAA, { type: "chars" });

      let isComplete = true;

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => (isComplete = true),
      });
      tl.fromTo(
        split.chars,
        { y: 0},
        { duration: 0.5, y: -20, stagger: 0.05 }
      );

      tl.fromTo(
        splitb.chars,
        { y: 0 },
        { duration: 0.5, y: -25, stagger: 0.05 },
        "<"
      );

      const handleEnter = () => {
        if (!isComplete) return;
        isComplete = false;
        tl.restart();
      };

      const handleLeave = () => {
        if (!isComplete) return;
        isComplete = false;
        tl.restart();
      };

      btn.addEventListener("mouseenter", handleEnter);
      btn.addEventListener("mouseleave", handleLeave);

      // cleanup
      return () => {
        btn.removeEventListener("mouseenter", handleEnter);
        btn.removeEventListener("mouseleave", handleLeave);
      };
    });
  });

  return (
    <div className="navbar">
      <div className="navbar-logo">
        ANISH <br /> GEHLOT
      </div>
      <div className="navbar-links">
        {[
          { a: "Home", b: "Home" },
          { a: "ABOUT US", b: "ABOUT US" },
          { a: "SERVICE", b: "SERVICE" },
        ].map((item, i) => (
          <a
            key={i}
            ref={(el) => (btnRefs.current[i] = el)}
            href="#"
            className="button w-inline-block"
          >
            <div className="div-block-3">
              <div id="title-a">{item.a}</div>
              <div className="text-block-3" id="title-aa">
                {item.b}
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="navbar-contact">CONTACT ME</div>
    </div>
  );
}

export default Navbar;
