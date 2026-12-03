import React from 'react'
import Header from '../Components/Header'
import AwningShape from '../Components/AwningShape'
import Hero from '../Components/Hero'
import ItemScroller from '../Components/ItemScroller'
import LandingBody from '../Components/landing_body'
import Footer from '../Components/footer'

function LandinaPage() {
  return (
    <div className='body'>
      <Header/>
      <AwningShape/>
      <Hero/>
      <ItemScroller/>
      <LandingBody/>
      <Footer/>
    </div>
  )
}

export default LandinaPage