import React from 'react'
import "./Hero.css"
import heroImg from "../../images/profile.jpg"
function Hero() {
  return (
    <div className='hero'>
        <div className="hero-top">
            <h1 className='hero-title'>WEB DESIGNER</h1>
            <p className='hero-subtitle'>Frontend Developer</p>
        </div>

        <div className="hero-photo-container">
            <div className="hero-photo-left">
                <ul className='hero-lists'>
                    <li className='hero-list'>/HTML</li>
                    <li className='hero-list'>/CSS</li>
                    <li className='hero-list'>/JAVASCRIPT</li>
                    <li className='hero-list'>/REACT</li>
                </ul>
            </div>
            <div className="hero-photo-right">
                <img className='hero-photo' src={heroImg} alt="" />
            </div>
        </div>
        <p className='hero-para'>I’m experienced web and ux/ui designer, who design memorable web experiences for brands OF ALL SIZES</p>

        <div className='hero-footer'>
            <div className="hero-footer-top">
                <div>

                    <p className='hero-footer-light'>RECENT WORK</p>
                    <p className='hero-footer-bold' style={{marginTop:'5px'}}>VIEW PROJECTS</p>
                </div>
            </div>
            <div className="hero-footer-bottom">
                 <p className='hero-footer-light'>AVAILABLE FOR COLLABORATION</p>
                <p className='hero-footer-bold' style={{fontSize:"18px", marginLeft:"150px"}}>anishgehlot25@gmail.com</p>
             
            </div>

        </div>
    </div>
  )
}

export default Hero