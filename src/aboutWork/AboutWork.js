import React, { useEffect, useRef } from "react";
import "./AboutWork.css";
import { IoIosArrowRoundForward } from "react-icons/io";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function AboutWork() {
  const containerRef = useRef(null);
  const quoteRef = useRef(null);
  const paraRef = useRef(null);
  const rightSectionRef = useRef(null);
  const imgsRef = useRef([]);
  const lifestyleTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate main container fade-in
      gsap.from(containerRef.current, {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });

      // Animate left quote
      gsap.from(quoteRef.current, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quoteRef.current,
          start: "top 80%",
        },
      });

      // Animate first paragraph
      gsap.from(paraRef.current, {
        x: -80,
        opacity: 0,
        duration: 1.2,
        delay: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 85%",
        },
      });

      // Animate right section
      gsap.from(rightSectionRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.2,
        delay: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rightSectionRef.current,
          start: "top 85%",
        },
      });

      // Animate lifestyle images
      gsap.from(imgsRef.current, {
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: imgsRef.current[0],
          start: "top 85%",
        },
      });

      // Animate lifestyle text
      gsap.from(lifestyleTextRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: lifestyleTextRef.current,
          start: "top 85%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="aboutWork">
      <div className="aboutWork-container" ref={containerRef}>
        <div className="aboutWork-quote" ref={quoteRef}>
          <p>
                “Code is not just logic— <br /> it’s an expression of how we think.”

          </p>
        </div>

        <div className="aboutWork-first-para" ref={paraRef}>
          <p>“Design is not just what it looks like and feels like. Design is how it works.”</p>
        </div>

        <div className="aboutWork-right-section" ref={rightSectionRef}>
          <div className="aboutWork-second-para">
            <h5 className="aboutWork-philosophy">My Philosophy</h5>
            <p style={{ textAlign: "center" }}>
Whether I’m building a full-stack app, animating a user interface,
              or designing a new game mechanic— <strong>I blend logic with creativity</strong>.  
              Every project I work on should reflect clarity, performance, and
              a touch of emotion in design.        </p>
          </div>

          <div className="aboutWork-lifeStyle">
            <div className="aboutWork-lifeStyle-imgs">
              <img
                className="aboutWork-lifeStyle-img1"
                ref={(el) => (imgsRef.current[0] = el)}
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
              />
              <img
                className="aboutWork-lifeStyle-img2"
                ref={(el) => (imgsRef.current[1] = el)}
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt=""
              />
            </div>

            <div className="aboutWork-lifeStyle-texts" ref={lifestyleTextRef}>
              <h5 className="aboutWork-lifestyle-text-head">
                Lifestyle <IoIosArrowRoundForward className="lifestyle-icon" />
              </h5>
              <div className="aboutWork-lifestyle-text-paras">
                <p className="aboutWork-lifestyle-text-para1">
 My workflow balances deep focus with creativity—coffee, lo-fi beats,
                  and a clear goal are all I need to build something that stands out.                </p>
                <p className="aboutWork-lifestyle-text-para2">
 My workflow balances deep focus with creativity—coffee, lo-fi beats,
                  and a clear goal are all I need to build something that stands out.                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutWork;
