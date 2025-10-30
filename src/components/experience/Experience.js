import React, { useState } from "react";
import "./Experience.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import myImage from "../../images/profile.jpg";

gsap.registerPlugin(ScrollTrigger);

function Experience() {
  const [activeImage, setActiveImage] = useState(4);

  const sectionImages = {
    intro: myImage,
    education:
      "https://application.cdgi.edu.in/wp-content/uploads/2025/05/instituteIcon-1727433701622.png",
    skills: "https://www.uptime.eu/wp-content/uploads/2021/07/logos.png",
    languages: "/images/language.jpg",
    experiences:
      "https://plaksha-university-bucket.s3.ap-southeast-1.amazonaws.com/public/assets/1719921521171992152117-min.png",
  };

  // ✅ Animate center image on change
  useGSAP(() => {
    gsap.fromTo(
      ".center-image",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
    );
  }, [activeImage]);

  // ✅ Animate each section when scrolling into view
  useGSAP(() => {
    gsap.utils.toArray(".section").forEach((section, i) => {
      gsap.from(section, {
        opacity: 0,
        y: 80,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top-=100 80%", // when top of section hits 80% of viewport
          toggleActions: "play none none reverse",
        },
        delay: i * 0.1,
      });
    });

    gsap.from(".aboutme-center", {
      opacity: 0,
      scale: 0.9,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".aboutme-center",
        start: "top 85%",
      },
    });

    // gsap.from(".aboutme-right", {
    //   x: 100,
    //   opacity: 0,
    //   duration: 1,
    //   ease: "power2.out",
    //   scrollTrigger: {
    //     trigger: ".aboutme-right",
    //     start: "top 80%",
    //   },
    // });
  }, []);

  return (
    <div className="aboutme">
      <div className="aboutme-container">
        {/* LEFT SECTION */}
        <div className="aboutme-left">
          <div
            className="section"
            onMouseEnter={() => setActiveImage(sectionImages.intro)}
          >
            <h3 className="section-title">INTRO</h3>
            <p className="section-text">
              As a Digital Art and Design at FPTU, I am passionate about
              capturing life's essence and expressing it through my work.
              <br />
              <br />
              When I am not working, I enjoy immersing myself in typography and
              experimenting with new techniques to create impactful designs.
            </p>
          </div>

          <div
            className="section"
            onMouseEnter={() => setActiveImage(sectionImages.education)}
          >
            <h3 className="section-title">EDUCATION</h3>
            <p className="edu">
              <span>[2022]</span> Chameli Devi Group of Institutions <br />
              <small>B.Tech in Computer Science and Engineering</small>
            </p>
          </div>

          <div
            className="section"
            onMouseEnter={() => setActiveImage(sectionImages.skills)}
          >
            <h3 className="section-title">SKILLS</h3>
            <div className="skills">
              <span>React</span>
              <span>Node</span>
              <span>Vue</span>
              <span>Nest</span>
              <span>MongoDb</span>
              <span>MySQL</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>Bootstrap</span>
            </div>
          </div>

          <div className="section">
            <h3 className="section-title">LANGUAGES</h3>
            <p className="section-text">English / Hindi</p>
          </div>
        </div>

        {/* CENTER SECTION */}
        <div className="aboutme-center">
          <div className="card-stack">
            {activeImage && (
              <img
                key={activeImage}
                src={activeImage}
                alt="active-section"
                className="center-image"
              />
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div
          className="aboutme-right"
          onMouseEnter={() => setActiveImage(sectionImages.experiences)}
        >
          <div className="section">
            <h3 className="section-title">EXPERIENCES</h3>
            <ul className="experience-list">
              <li>
                <span>[2022]</span> Nagarro
                <br />
                <small className="experience-list-small">
                  Developed a full-stack e-commerce platform using MERN (MongoDB, Express.js, React.js, Node.js)
                  with product catalog, shopping cart, payments, and order management.
                </small>
                <small className="experience-list-small">
                  Architected a SaaS business assessment platform with Vue.js, NestJS, and MySQL, improving reporting
                  efficiency by 40% and supporting multi-user role-based access.
                </small>
                <small className="experience-list-small">
                  Designed modular NestJS microservices with RESTful APIs, enabling scoring workflows, recommendation
                  engine, and real-time reporting.
                </small>
                <small className="experience-list-small">
                  Engineered a SaaS-based assessment platform using Vue.js & Quasar (frontend) and NestJS + MySQL
                  (backend), supporting multi-user role-based access.
                </small>
              </li>
            </ul>
          </div>

          <div className="socials">
            <div className="qr">
              <p>LinkedIn</p>
            </div>
            <div className="qr">
              <p>Behance</p>
            </div>
          </div>

       <div className="section">
  <button><span>Download CV</span></button>
</div>

        </div>
      </div>
    </div>
  );
}

export default Experience;
