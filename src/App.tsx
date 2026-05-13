import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Hero,
  Navigation,
  About,
  Projects,
  Skills,
  Certificates,
  Contact,
  ParticleBackground,
  CosmicScene3D
} from './components'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  }

  const pageTransition = {
    type: "tween" as const,
    ease: "anticipate" as const,
    duration: 0.8
  }

  if (isLoading) {
    return (
      <div className="loading-screen">
        <motion.div
          className="loading-animation"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse', ease: "easeInOut" }}
        >
          <span />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Preparing mission control
        </motion.h2>
      </div>
    )
  }

  return (
    <>
      <ParticleBackground />
      <CosmicScene3D />
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="app-container"
      >
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Projects />
        <Contact />
      </motion.div>
    </>
  )
}

export default App
