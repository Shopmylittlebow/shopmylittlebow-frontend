import React from 'react'
import '../Styles/HeroStyle.css'

function Hero() {
  return (
    <div className='hero-section'>
        <div className='hero-section__image'>
            <img src='src/assets/logo.webp' alt="Hero" className='hero-section__image-img'/>
        </div>
        <div className='hero-section__content'>
            <h1 className='hero-section__content-title'>Shop all</h1>
             <h1 className='hero-section__content-subtitle'>New Arrivals</h1>
             <p className='hero-section__content-description'>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.</p>
             <button className='hero-section__content-button'>Shop new arrivals</button>
        </div>
    </div>
  )
}

export default Hero