import React, { useRef } from "react";
import "./AboutMe.css";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logo from "../../images/logo192.png";
import heroImg from "../../images/profile.jpg"
import Experience from "../experience/Experience";

gsap.registerPlugin(SplitText, ScrollTrigger);

function AboutMe() {
  const overlayRef = useRef(null);

useGSAP(() => {
  // --------------------------
  // Title Animation
  // --------------------------
  const splitTitle = new SplitText(".aboutMe-title", { type: "chars" });
  const titleChars = splitTitle.chars;
  const centerIndex = Math.floor(titleChars.length / 2);

  gsap.from(titleChars, {
    y: -150,
    // opacity: 0,
    stagger: { each: 0.05, from: centerIndex },
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".aboutMe",
      start: "top center",
      end: "top+=100px center-=300px",
      scrub: true,
    },
  });

  // --------------------------
  // Pin Head while scrolling both sections
  // --------------------------
  ScrollTrigger.create({
    trigger: ".aboutMe-first",
    start: "top top",
    endTrigger: ".aboutMe-second",
    end: "bottom bottom",
    pin: ".aboutMe-head",
    pinSpacing: false,
    scrub: true,
  });

  // --------------------------
  // Hide para container on scroll
  // --------------------------
  gsap.to(".aboutMe-para-container", {
    opacity: 0,
    y: -50,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".aboutMe-first",
      start: "top top",
      end: "bottom center",
      scrub: true,
    },
  });

  // --------------------------
  // Image Overlay Reveal
  // --------------------------
  gsap.to(overlayRef.current, {
    height: 0,
    ease: "power4.out",
    scrollTrigger: {
      trigger: ".aboutMe-second-image-container",
      start: "top 80%",
      end: "bottom top",
      scrub: 1.5,
    },
  });

  // --------------------------
  // AboutMe Second Animations
  // --------------------------
  const greetingSplit = new SplitText(".aboutMe-second-greeting", {
    type: "chars",
  });
  const nameSplit = new SplitText(".aboutMe-second-name");

  gsap.from(greetingSplit.chars, {
    opacity: 0,
    y: 50,
    // stagger: 0.05,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".aboutMe-second-greeting",
      start: "top 85%",
    },
  });

  gsap.from(nameSplit.chars, {
    opacity: 0,
    y: 60,
    // stagger: 0.04,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".aboutMe-second-name",
      start: "top 85%",
      end: "bottom+=200 bottom",
      scrub: true,
      toggleActions: "play none none reverse",  
      // markers: true,
      },
  });

  gsap.from(".aboutMe-second-exp", {
    opacity: 0,
    x: -50,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".aboutMe-second-exp",
      start: "top+-250 85%",
      end: "bottom+=250 bottom",
            scrub: true,
      toggleActions: "play none none reverse",
    },
  });

  gsap.from(".aboutMe-second-desc", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".aboutMe-second-desc",
      start: "top-=200 70%",
          end: "bottom 80%",

            scrub: true,
      toggleActions: "play none none reverse",
    },
  });
});

  return (
    <div className="aboutMe">
      <div className="aboutMe-title-container">
        <h4 className="aboutMe-title">ABOUT ME</h4>
      </div>

      {/* FIRST SECTION */}
      <div className="aboutMe-first aboutMe-section">
        <div className="aboutMe-head">
          <div className="aboutMe-head-left">2/5</div>
          <div className="aboutMe-head-right">About</div>
        </div>

        <div className="aboutMe-para-container">
          <p className="aboutMe-para">
            CRAFTING <br />
            <span className="aboutUs-highlight">
              EFFECTIVE CODE <br /> AND INTUITIVE DESIGN
            </span>
            <br />
            FOR THE WEB
          </p>
        </div>
      </div>

      {/* SECOND SECTION */}
      <div className="aboutMe-second">

        <div className="aboutMe-second-content">
          <div className="aboutMe-second-image-container">
            <img src={heroImg} alt="Profile" className="aboutMe-second-image" />
            <div ref={overlayRef} className="overlay"></div>
          </div>

          <div className="aboutMe-second-text">
            <div className="aboutMe-second-top">
              
              <h3 className="aboutMe-second-greeting">HELLO!</h3>
              <h1 className="aboutMe-second-name">I’M ANISH GEHLOT</h1>

            </div>
            <p className="aboutMe-second-exp">
              <span className="exp-label">MY EXPERIENCE ↘</span>
            </p>

            <p className="aboutMe-second-desc">
              A SENIOR UX/UI DESIGNER WITH OVER 4 YEARS OF EXPERIENCE IN CREATING
              DIGITAL PRODUCTS FOR INTERNATIONAL COMPANIES.
            </p>
          </div>
        </div>
      </div>
      <div className="aboutMe-third">
        <Experience />
      </div>
    </div>
  );
}

export default AboutMe;
