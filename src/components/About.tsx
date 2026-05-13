import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const focusPoints = [
  'Building dependable front-end and back-end features',
  'Practicing cybersecurity with ethical, documented lab work',
  'Improving communication, planning, and delivery habits'
]

const stats = [
  { number: '5+', label: 'Project builds' },
  { number: '17', label: 'Certificates scanned' },
  { number: '2026', label: 'Active learning path' },
  { number: 'HND', label: 'Software Engineering' }
]

function About() {
  const { ref, inView } = useInView({
    threshold: 0.25,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 32, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        damping: 20,
        stiffness: 100
      }
    }
  }

  return (
    <section className="about" id="about" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-kicker" variants={itemVariants}>
          Profile
        </motion.div>
        <motion.div className="section-header split-header" variants={itemVariants}>
          <div>
            <h2>About Me</h2>
            <p>
              A software engineering student in Trincomalee, Eastern Province, building a strong
              base in web development, databases, and applied cybersecurity.
            </p>
          </div>
        </motion.div>

        <div className="about-content">
          <motion.article className="about-story" variants={itemVariants}>
            <h3>Grounded, curious, and implementation-focused.</h3>
            <p>
              I enjoy learning how systems fit together, from interface details to server-side logic
              and database structure. My current work is shaped by C#, PHP, JavaScript, MySQL, and
              hands-on practice through small full-stack projects.
            </p>
            <p>
              Alongside software development, I am building a cybersecurity foundation through
              ethical hacking, network traffic analysis, incident response, and infrastructure
              protection certificates.
            </p>
          </motion.article>

          <motion.div className="focus-panel" variants={itemVariants}>
            <h3>Current Focus</h3>
            <ul>
              {focusPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div className="about-stats" variants={itemVariants}>
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong>{stat.number}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default About
