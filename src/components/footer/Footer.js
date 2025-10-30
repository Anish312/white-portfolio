import React, { useRef } from 'react'
import './Footer.css'
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SplitText from "gsap/SplitText";

function Footer() {

    const btnRefs = useRef([]); // array of refs
    
    useGSAP(() => {
        const splitTitle = new SplitText(".footer-animation-name", { type: "chars" });
        const chars = splitTitle.chars;
        const centerIndex = Math.floor(chars.length / 2);
        gsap.from(chars, {
          y: 290,
            stagger: { each: 0.05 , from: centerIndex },
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".footer-bottom",
                start: "top 80%",
                end: "bottom bottom",
        },
    });

    })
    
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
    <div className="footer">
        <div className="footer-top">
            <div className='footer-left'>
                <ul>
                    <li className='footer-nav'>ABOUT ME</li>
                    <li className='footer-nav'>WORK</li>
                    <li className='footer-nav'>CONTACT</li>
                </ul>
            </div>
            <div className='footer-right'>
                <h4 className='footer-phone'>+91-9179687007</h4>
                <h4 className='footer-email'>anishgehlot@gmail.com</h4>
                <div className='footer-social'>
                    <ul className='footer-social-list'>
                        <li className='footer-social-list-item'>INSTAGRAM</li>
                        <li className='footer-social-list-item'>LINKEDIN</li>
                        <li className='footer-social-list-item'>GITHUB</li>
                    </ul>
                </div>
                <div className='footer-address'>
                    <p className='footer-address-para'>ADDRESS:</p>
                    <p className='footer-address-para'>20 Sadhna Nagar, Madhya Pradesh<br></br>Indore</p>
                </div>
            </div>
        </div>
        <div className="footer-mid">
            <div className="footer-mid-links">
                {[
                { a: "Home", b: "Home" },
                { a: "ABOUT US", b: "ABOUT US" },
                { a: "SERVICE", b: "SERVICE" },
                ].map((item, i) => (
                <a
                    key={i}
                    ref={(el) => (btnRefs.current[i] = el)}
                    href="#"
                    className="footer-mid-button w-inline-block"
                >
                    <div className="footer-mid-div-block-3">
                    <div id="title-a">{item.a}</div>
                    <div className="text-block-3" id="title-aa">
                        {item.b}
                    </div>
                    </div>
                </a>
                ))}
            </div>
        </div>
        <div className="footer-bottom">
             <h1 className='footer-animation-name'>ANISH GEHLOT</h1>
            <div className='footer-bottom-end'>
                <p className='footer-bottom-para'>© 2023 Anish Gehlot. All rights reserved.</p>
                <p className='footer-bottom-para' style={{marginLeft:"100px"}}>Design by Anish Gehlot</p>
                <p className='footer-bottom-para'>All Rights Reserved.</p>
            </div>
        </div>
    </div>
  );
}

export default Footer