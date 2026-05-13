import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface Repo {
  id: number | string
  name: string
  description?: string
  language?: string
  html_url?: string
  updated_at?: string
}

interface Project {
  id: number | string
  title: string
  description: string
  tags: string[]
  updatedAt?: string
  link: string
}

const languageAccents: Record<string, string> = {
  JavaScript: '#facc15',
  TypeScript: '#38bdf8',
  PHP: '#a78bfa',
  'C#': '#22c55e',
  Java: '#f97316',
  Python: '#60a5fa',
  HTML: '#fb7185',
  CSS: '#2dd4bf',
  Unknown: '#94a3b8'
}

const formatRepoName = (name: string) =>
  name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())

const formatUpdatedDate = (date?: string) => {
  if (!date) return 'Recently maintained'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric'
  }).format(new Date(date))
}

function Projects() {
  const { ref, inView } = useInView({
    threshold: 0.16,
    triggerOnce: true
  })
  const [projects, setProjects] = useState<Project[]>([])
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('https://api.github.com/users/Dolphin-2002/repos')
        if (!response.ok) throw new Error('Unable to load repositories')

        const repos: Repo[] = await response.json()
        const mappedProjects = repos
          .filter((repo) => repo.name !== 'dolphin-portfolio')
          .sort((first, second) => {
            const firstDate = first.updated_at ? new Date(first.updated_at).getTime() : 0
            const secondDate = second.updated_at ? new Date(second.updated_at).getTime() : 0
            return secondDate - firstDate
          })
          .map((repo) => ({
            id: repo.id,
            title: formatRepoName(repo.name),
            description:
              repo.description ||
              'Public repository from my learning path, project practice, or coursework experiments.',
            tags: [repo.language || 'Unknown'],
            updatedAt: repo.updated_at,
            link: repo.html_url || 'https://github.com/Dolphin-2002'
          }))

        setProjects(mappedProjects)
      } catch (error) {
        console.error('Error fetching repos:', error)
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const visibleProjects = projects.slice(0, showAllProjects ? projects.length : 6)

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

  const projectVariants = {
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
    <section className="projects" id="projects" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-kicker" variants={projectVariants}>
          Build Log
        </motion.div>
        <motion.div className="section-header split-header" variants={projectVariants}>
          <div>
            <h2>Projects</h2>
            <p>
              Public repositories from my GitHub, presented as a running record of practice,
              coursework, and full-stack experiments.
            </p>
          </div>
          <a className="section-link" href="https://github.com/Dolphin-2002" target="_blank" rel="noopener noreferrer">
            GitHub profile
          </a>
        </motion.div>

        {isLoading && <div className="project-empty">Loading repositories from GitHub...</div>}

        {!isLoading && hasError && (
          <div className="project-empty">
            GitHub repositories are temporarily unavailable. The profile link is still available above.
          </div>
        )}

        {!isLoading && !hasError && (
          <>
            <motion.div className="projects-grid" variants={containerVariants}>
              {visibleProjects.map((project) => {
                const primaryTag = project.tags[0] || 'Unknown'
                const accent = languageAccents[primaryTag] || languageAccents.Unknown

                return (
                  <motion.article
                    key={project.id}
                    className="project-card"
                    variants={projectVariants}
                    whileHover={{ y: -8 }}
                    style={{ borderColor: `${accent}55` }}
                  >
                    <span className="project-accent" style={{ backgroundColor: accent }} />
                    <div className="project-header">
                      <span>{primaryTag}</span>
                      <time>{formatUpdatedDate(project.updatedAt)}</time>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-button">
                      View repository
                    </a>
                  </motion.article>
                )
              })}
            </motion.div>

            {projects.length > 6 && (
              <motion.div className="projects-footer" variants={projectVariants}>
                <button className="view-more-button" type="button" onClick={() => setShowAllProjects(!showAllProjects)}>
                  {showAllProjects ? 'Show fewer repositories' : 'View all repositories'}
                </button>
              </motion.div>
            )}
          </>
        )}
      </motion.div>
    </section>
  )
}

export default Projects
