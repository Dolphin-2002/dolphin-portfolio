import { motion } from 'framer-motion'
import profileImage from '../image/profile.jpg'

const heroMetrics = [
  { value: 'HND', label: 'Software Engineering' },
  { value: '17', label: 'Verified credentials' },
  { value: 'Full-stack', label: 'Web development focus' }
]

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 28, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        damping: 18,
        stiffness: 110
      }
    }
  }

  return (
    <section className="hero" id="home">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-copy" variants={itemVariants}>
          <span className="hero-kicker">Software Engineering Student / Full-stack Developer</span>
          <h1>Kulashekaram Danussuthan</h1>
          <p>
            I build practical web systems with a growing cybersecurity focus, clean interface
            thinking, and the discipline to keep learning beyond the classroom.
          </p>

          <div className="hero-actions">
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore work
            </motion.a>
            <motion.a
              href="#certificates"
              className="btn btn-secondary"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              View credentials
            </motion.a>
            <motion.a
              href="https://drive.google.com/file/d/1Bppp16oNoHDYR2W3B016jeah-8jkF-4n/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Resume
            </motion.a>
          </div>
        </motion.div>

        <motion.div className="hero-visual" variants={itemVariants}>
          <div className="portrait-planet">
            <img src={profileImage} alt="Kulashekaram Danussuthan" />
            <span className="planet-ring planet-ring-one" />
            <span className="planet-ring planet-ring-two" />
          </div>
          <div className="signal-card signal-card-top">
            <span>Primary path</span>
            <strong>Full-stack development</strong>
          </div>
          <div className="signal-card signal-card-bottom">
            <span>Security orbit</span>
            <strong>Ethical hacking labs</strong>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-metrics"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
      >
        {heroMetrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default Hero
