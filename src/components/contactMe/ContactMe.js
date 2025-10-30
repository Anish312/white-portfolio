import React from "react";
import "./ContactMe.css";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Candle from "../candle/Candle";

// Register GSAP plugins
gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

const ContactSection = () => {
  useGSAP(() => {
    // First title animation
    const splitTitle = new SplitText(".main-title-animation", { type: "chars" });
    const chars = splitTitle.chars;
    const centerIndex = Math.floor(chars.length / 2);

    gsap.from(chars, {
      y: -100,
      opacity: 0,
      stagger: { each: 0.05, from: centerIndex },
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        end: "20% 20%",
        scrub: true,
        toggleActions: "play none none reverse",
      },
    });

    // Second title animation
    const splitTitleSecond = new SplitText(".main-title-animation-second", { type: "chars" });
    const charsSecond = splitTitleSecond.chars;
    const centerIndexSecond = Math.floor(charsSecond.length / 2);

    gsap.from(charsSecond, {
      y: -100, // animate from below
      opacity: 0,
      stagger: { each: 0.05, from: centerIndexSecond },
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top+=40px 80%",
        end: "30% 40%",
        scrub: true,
        toggleActions: "play none none reverse",
      },
    });
  });

  return (
    <div className="contact-section">
      <h1 className="main-title">
           <span className="sub-line-first">Let’s start the conversation</span>
        <div className="main-title-animation">GREAT DESIGN</div>
           <span className="sub-line-second">STARTS WITH</span>
        <div className="main-title-animation-second">GREAT COLLABORATION</div>
      </h1>

      <form className="contact-form">
        <div className="form-group">
          <label>YOUR NAME*</label>
          <input type="text" />
        </div>

        <div className="form-group">
          <label>PHONE*</label>
          <input type="text" />
        </div>

        <div className="form-group">
          <label>YOUR EMAIL*</label>
          <input type="email" />
        </div>

        <div className="form-group">
          <label>HOW CAN I HELP YOU</label>
          <textarea rows="3" />
        </div>

        <button className="submit-button" type="submit">DISSCUSS THE PROJECT</button>
      </form>
       {/* <Candle/> */}
    </div>
  );
};

export default ContactSection;
