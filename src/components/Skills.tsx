import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skillGroups = [
  {
    title: 'Application Development',
    description: 'Building small full-stack systems and improving code structure across front-end and back-end work.',
    skills: ['C#', 'PHP', 'Java', 'Python', 'JavaScript'],
    accent: '#38bdf8'
  },
  {
    title: 'Web Interfaces',
    description: 'Creating responsive pages with clear layout, interaction states, and practical component structure.',
    skills: ['React', 'HTML', 'CSS', 'Vite', 'TypeScript'],
    accent: '#f97316'
  },
  {
    title: 'Data and Tooling',
    description: 'Using everyday engineering tools to keep projects organized, testable, and easier to maintain.',
    skills: ['MySQL', 'Git', 'VS Code', 'Visual Studio', 'XAMPP', 'phpMyAdmin'],
    accent: '#22c55e'
  },
  {
    title: 'Security Practice',
    description: 'Working through ethical hacking labs and defensive analysis with open-source security tools.',
    skills: ['Kali Linux', 'Wireshark', 'Metasploit', 'OpenVAS', 'Incident Response'],
    accent: '#facc15'
  }
]

function Skills() {
  const { ref, inView } = useInView({
    threshold: 0.18,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.12
      }
    }
  }

  const itemVariants = {
    hidden: { y: 34, opacity: 0 },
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
    <section className="skills" id="skills" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-kicker" variants={itemVariants}>
          Skill Map
        </motion.div>
        <motion.div className="section-header split-header" variants={itemVariants}>
          <div>
            <h2>Capabilities</h2>
            <p>
              A practical stack for student projects, web development, databases, and a growing
              cybersecurity practice.
            </p>
          </div>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <motion.article
              className="skill-card"
              key={group.title}
              variants={itemVariants}
              style={{ borderColor: `${group.accent}55` }}
              whileHover={{ y: -6 }}
            >
              <span className="skill-accent" style={{ backgroundColor: group.accent }} />
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-chip-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
