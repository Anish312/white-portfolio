import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Service.css";

function Service() {
  const [activeIndex, setActiveIndex] = useState(null);
  const boxRefs = useRef([]);
useEffect(() => {
  // Skip if nothing active
  if (activeIndex === null) return;

  const currentBox = boxRefs.current[activeIndex];
  if (!currentBox) return;

  const text = currentBox.querySelector(".service-text");
  const image = currentBox.querySelector(".service-image");
  const imageRef = currentBox.querySelector(".service-image-img");
  const ulItems = currentBox.querySelectorAll(".service-text > ul > li");
  const desc = currentBox.querySelector(".service-desc");
  const serviceId = currentBox.querySelector(".service-id");
    const serviceShow = currentBox.querySelector(".service-show");
    const serviceTitle = currentBox.querySelector(".service-title");
  // Kill any existing animations for these elements
  gsap.killTweensOf([text, image, ulItems, desc, imageRef,serviceTitle,serviceId]);

  // Create a timeline for clean sequencing
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Reset initial states
//   gsap.set(serviceShow, { display:"flex" , flexDirection: "column" ,x:0});
    gsap.set(serviceTitle, { x:0, y:0 });
  gsap.set([text, image, desc, ulItems], { opacity: 0 });
  gsap.set(ulItems, { y: -20 });
  gsap.set(imageRef, { height: 0, overflow: "hidden" });
  gsap.set(serviceId, { fontSize: "12px"});
  // Animate in
  tl.to(serviceId, { fontSize: "26px", duration: 0.3 })
  .to(serviceTitle, { opacity: 1, duration: 0.9 ,y:-70, x:200 , fontSize: "26px" , ease:"power3.out"})
    .to([text, image], { opacity: 1, duration: 0.3 })
    .to(imageRef, { height: 200, duration: 0.8, delay: 0.2 }, "<")
    .to(ulItems, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4 }, "-=0.3")
    .to(desc, { opacity: 1, duration: 0.4 }, "-=0.2");

  // Cleanup when leaving
  return () => {
    tl.kill();
        gsap.set(serviceTitle, { x: 0, y: 0, opacity: 1, fontSize: "26px",ease:"power3.out" });
        gsap.set(serviceId, { fontSize: "14px", duration: 0.3 })
  };
}, [activeIndex]);


  return (
    <div className="service">
        <div className="service-head">
            <h1 className="service-heading">SERVICES</h1>
            <p className="service-head-number">3/5</p>
        </div>
      <div className="service-container">

        {/* 01 */}
        <div
          className={`service-box ${activeIndex === 0 ? "active" : ""}`}
          onMouseEnter={() => setActiveIndex(0)}
          onMouseLeave={() => setActiveIndex(null)}
          ref={(el) => (boxRefs.current[0] = el)}
        >
          <div className="service-show">
            <div className="service-id">00–1</div>
            <div className="service-title">WEB DESIGN</div>
          </div>

          <div className="service-hide">
            <div className="service-text">
              <ul>
                <li>/VISUAL DESIGN</li>
                <li>/SOCIAL MEDIA DESIGN</li>
                <li>/PRESENTATION</li>
              </ul>
                <div className="service-image">
              <img className="service-image-img" src="https://th.bing.com/th/id/R.aa56df04454a3a6ad0f3633e37142e95?rik=l3LSOBthy9dlMg&riu=http%3a%2f%2fweknowyourdreams.com%2fimages%2fpicture%2fpicture-12.jpg&ehk=yoKHX4oZIcjHzrLqtBjq4omkitU8BEsaV72a0%2bHWp4M%3d&risl=&pid=ImgRaw&r=0" alt="Creative Design" />
                </div> 
            </div>

              <p className="service-desc">
                My creative design is about visuals that speak for the brand. From eye-catching social media and stylish presentations to thoughtful visual concepts – everything is designed to inspire, connect, and deliver the best digital solutions.
              </p>
          </div>
        </div>

        {/* 02 */}
        <div
          className={`service-box ${activeIndex === 1 ? "active" : ""}`}
          onMouseEnter={() => setActiveIndex(1)}
          onMouseLeave={() => setActiveIndex(null)}
          ref={(el) => (boxRefs.current[1] = el)}
        >
          <div className="service-show">
            <div className="service-id">00–2</div>
            <div className="service-title">UX/UI DESIGN</div>
          </div>

          <div className="service-hide">
            <div className="service-text">
              <ul>
                <li>/VISUAL DESIGN</li>
                <li>/SOCIAL MEDIA DESIGN</li>
                <li>/PRESENTATION</li>
              </ul>
                <div className="service-image">
              <img className="service-image-img" src="https://th.bing.com/th/id/R.aa56df04454a3a6ad0f3633e37142e95?rik=l3LSOBthy9dlMg&riu=http%3a%2f%2fweknowyourdreams.com%2fimages%2fpicture%2fpicture-12.jpg&ehk=yoKHX4oZIcjHzrLqtBjq4omkitU8BEsaV72a0%2bHWp4M%3d&risl=&pid=ImgRaw&r=0" alt="Creative Design" />
            </div> 
            </div>

              <p className="service-desc">
                My creative design is about visuals that speak for the brand. From eye-catching social media and stylish presentations to thoughtful visual concepts – everything is designed to inspire, connect, and deliver the best digital solutions.
              </p>
          </div>
        </div>

        {/* 03 */}
        <div
          className={`service-box ${activeIndex === 2 ? "active" : ""}`}
          onMouseEnter={() => setActiveIndex(2)}
          onMouseLeave={() => setActiveIndex(null)}
          ref={(el) => (boxRefs.current[2] = el)}
        >
          <div className="service-show">
            <div className="service-id">00–3</div>
            <div className="service-title">CREATIVE DESIGN</div>
          </div>

                   <div className="service-hide">
            <div className="service-text">
              <ul>
                <li>/VISUAL DESIGN</li>
                <li>/SOCIAL MEDIA DESIGN</li>
                <li>/PRESENTATION</li>
              </ul>
                <div className="service-image">
              <img className="service-image-img" src="https://th.bing.com/th/id/R.aa56df04454a3a6ad0f3633e37142e95?rik=l3LSOBthy9dlMg&riu=http%3a%2f%2fweknowyourdreams.com%2fimages%2fpicture%2fpicture-12.jpg&ehk=yoKHX4oZIcjHzrLqtBjq4omkitU8BEsaV72a0%2bHWp4M%3d&risl=&pid=ImgRaw&r=0" alt="Creative Design" />
            </div> 
            </div>

              <p className="service-desc">
                My creative design is about visuals that speak for the brand. From eye-catching social media and stylish presentations to thoughtful visual concepts – everything is designed to inspire, connect, and deliver the best digital solutions.
              </p>
          </div>
        </div>

        {/* 04 */}
        <div
          className={`service-box ${activeIndex === 3 ? "active" : ""}`}
          onMouseEnter={() => setActiveIndex(3)}
          onMouseLeave={() => setActiveIndex(null)}
          ref={(el) => (boxRefs.current[3] = el)}
        >
          <div className="service-show">
            <div className="service-id">00–4</div>
            <div className="service-title">PRODUCT AND APP DESIGN</div>
          </div>
          <div className="service-hide">
            <div className="service-text">
              <ul>
                <li>/VISUAL DESIGN</li>
                <li>/SOCIAL MEDIA DESIGN</li>
                <li>/PRESENTATION</li>
              </ul>
                <div className="service-image">
              <img className="service-image-img" src="https://th.bing.com/th/id/R.aa56df04454a3a6ad0f3633e37142e95?rik=l3LSOBthy9dlMg&riu=http%3a%2f%2fweknowyourdreams.com%2fimages%2fpicture%2fpicture-12.jpg&ehk=yoKHX4oZIcjHzrLqtBjq4omkitU8BEsaV72a0%2bHWp4M%3d&risl=&pid=ImgRaw&r=0" alt="Creative Design" />
            </div> 
            </div>

              <p className="service-desc">
                My creative design is about visuals that speak for the brand. From eye-catching social media and stylish presentations to thoughtful visual concepts – everything is designed to inspire, connect, and deliver the best digital solutions.
              </p>
          </div>
        </div>

        {/* 05 */}
        <div
          className={`service-box ${activeIndex === 4 ? "active" : ""}`}
          onMouseEnter={() => setActiveIndex(4)}
          onMouseLeave={() => setActiveIndex(null)}
          ref={(el) => (boxRefs.current[4] = el)}
        >
          <div className="service-show">
            <div className="service-id">00–5</div>
            <div className="service-title">DEVELOPMENT</div>
          </div>

          <div className="service-hide">
            <div className="service-text">
              <ul>
                <li>/VISUAL DESIGN</li>
                <li>/SOCIAL MEDIA DESIGN</li>
                <li>/PRESENTATION</li>
              </ul>
                <div className="service-image">
              <img className="service-image-img" src="https://th.bing.com/th/id/R.aa56df04454a3a6ad0f3633e37142e95?rik=l3LSOBthy9dlMg&riu=http%3a%2f%2fweknowyourdreams.com%2fimages%2fpicture%2fpicture-12.jpg&ehk=yoKHX4oZIcjHzrLqtBjq4omkitU8BEsaV72a0%2bHWp4M%3d&risl=&pid=ImgRaw&r=0" alt="Creative Design" />
            </div> 
            </div>

              <p className="service-desc">
                My creative design is about visuals that speak for the brand. From eye-catching social media and stylish presentations to thoughtful visual concepts – everything is designed to inspire, connect, and deliver the best digital solutions.
              </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
