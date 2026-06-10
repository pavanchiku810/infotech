


import React from 'react'

import Hero from '../Pages/Hero';
import InteractiveBackground from './InteractiveBackground';
import WhoWeAre from '../Pages/WhoWeAre';
import Build from '../Pages/Build';
import { Bubbles } from 'lucide-react';
import Footer from '../Footer/Footer';




const Home = () => {
  return (
    <div style={{ position: 'relative' }}>
      <InteractiveBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <WhoWeAre />
        <Build />
        <Footer />
      </div>
    </div>
  )
}

export default Home