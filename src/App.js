import './App.css';
import AboutMe from './components/aboutMe/AboutMe';
import Hero from './components/hero/Hero';
import Navbar from './components/navbar/Navbar';
import Room from './components/room/Room';
import AboutWork from './aboutWork/AboutWork';
import Service from './components/service/Service';
import ContactSection from './components/contactMe/ContactMe';
import Footer from './components/footer/Footer';
import gsap from 'gsap';
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import { useLayoutEffect } from 'react';
import MyProjects from './myProjects/MyProjects';
import Candle from './components/candle/Candle';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollSmoother);

function App() {

  useLayoutEffect(() => {
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,      // scroll speed (1 = normal)
      effects: true,    // enables data-speed, data-lag, etc.
      smoothTouch: 0.1, // optional for touch devices
    });

    return () => {
      smoother.kill(); // cleanup on unmount
    };
  }, []);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <Navbar />
        <Hero />
        <AboutMe />
        {/* <Room /> */}
        <AboutWork />
        <MyProjects/>
        <Service />
        <ContactSection />
       
        <Footer />
      </div>
    </div>
  );
}

export default App;
