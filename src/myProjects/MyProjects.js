import React, { useRef, useEffect, useState } from "react";
import "./MyProjects.css";
import gsap from "gsap";
import nike from "../images/nike.png"
import infinite from "../images/infinite.png"
import amoungUs from "../images/amongus.png"
import portfolio from "../images/portfolio.png"
import blog from "../images/blog.png"
import ats from "../images/ats.png"
import { useNavigate } from "react-router-dom";

function MyProjects() {
  const imgRef = useRef(null);
  const leftRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  // const navigate = useNavigate();

  const projects = [
    {
      name: "Nike",
      img: nike,
      path: "https://mern-ecom-frontend-6n2z.vercel.app/",
    },
    {
      name: "Infinite Solution",
      img:infinite,
      path: "https://infinity-solutions-frontend.vercel.app",
    },
    {
      name: "Among Us",
      img: amoungUs,
      path: "https://not-among-us.vercel.app/",
    },
    {
      name: "Portfolio",
      img: portfolio,
      path: "https://anish-portfolio-a.vercel.app/",
    },
        {
      name: "Blog Website",
      img: blog,
      path: "https://blogproject-a042e.web.app/",
    },
            {
      name: "Resume Ats Score",
      img: ats,
      path: "https://ats-frontend-gules.vercel.app/",
    },
  ];

  useEffect(() => {
    const left = leftRef.current;
    const img = imgRef.current;

    const handleMouseMove = (e) => {
      const rect = left.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const offsetY = y - rect.height / 2;

      gsap.to(img, {
        y: offsetY * 0.9,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    left.addEventListener("mousemove", handleMouseMove);
    return () => left.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleProjectHover = (index) => {
    setActiveProject(index);

    // Animate image reveal
    gsap.fromTo(
      imgRef.current,
      { opacity: 0, scale: 1.1, rotate: 3 },
      { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: "power3.out" }
    );

    // Animate text hover
    gsap.to(`.myProject-list:nth-child(${index + 1})`, {
      x: 25,
      color: "#000",
      letterSpacing: "-0.1vw",
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const handleProjectLeave = (index) => {
    setActiveProject(null);

    // Reset text
    gsap.to(`.myProject-list:nth-child(${index + 1})`, {
      x: 0,
      color: "#3c4141",
      letterSpacing: "-0.3vw",
      duration: 0.2,
      ease: "power2.inOut",
    });
  };


  return (
    <div className="myProject" ref={leftRef}>
      <div className="myProject-left">
        <ul className="myProject-lists">
          {projects.map((project, index) => (
  <li
  key={index}
  className={`myProject-list ${activeProject === index ? "active" : ""}`}
  onMouseEnter={() => handleProjectHover(index)}
  onMouseLeave={() => handleProjectLeave(index)}
  onClick={() => window.open(project.path, "_blank")}
>
  {project.name.toUpperCase()}
</li>

          ))}
        </ul>
      </div>

      <div className="myProject-right">
        <div      ref={imgRef} className="myProject-img-container">

        <img
     
          className="myProject-img"
          src={
              activeProject !== null
              ? projects[activeProject].img
              : projects[0].img
            }
            alt="Project Preview"
            />
            <span className="myProject-img-number">0{activeProject+1}</span>
        </div>
      </div>
    </div>
  );
}

export default MyProjects;
