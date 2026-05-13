import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import { useInView } from 'react-intersection-observer'

type CertificateAssetType = 'pdf' | 'image'

interface Certificate {
  id: string
  title: string
  provider: string
  category: string
  date: string
  assetType: CertificateAssetType
  assetUrl: string
  verifyUrl?: string
  credentialId?: string
  description: string
  highlights: string[]
  accent: string
}

const certificateAssets = {
  professionalEthicalHacking: new URL('../Certificate/Professional Ethical Hacking.pdf', import.meta.url).href,
  kaliLinux: new URL('../Certificate/Ethical Hacking With Kali Linux.pdf', import.meta.url).href,
  ethicalPrinciples: new URL('../Certificate/Introduction to Ethical Hacking Principals.pdf', import.meta.url).href,
  metasploit: new URL('../Certificate/Exploitation and Penetration Testing with Metasploit.pdf', import.meta.url).href,
  wireshark: new URL('../Certificate/Network Traffic Analysis with Wireshark.pdf', import.meta.url).href,
  incidentResponse: new URL('../Certificate/Incedent Report.pdf', import.meta.url).href,
  capstone: new URL('../Certificate/ethical Hacking Capstone project.pdf', import.meta.url).href,
  beginnerEthicalHacking: new URL('../Certificate/Simple Learn - Ethical Hacking For Begginers.pdf', import.meta.url).href,
  criticalInfrastructure: new URL('../Certificate/introduction_to_cip.png', import.meta.url).href,
  aiBusiness: new URL('../Certificate/Hp life ai for business professionals .pdf', import.meta.url).href,
  agile: new URL('../Certificate/Hp life Agile Methology.pdf', import.meta.url).href,
  resumeInterview: new URL('../Certificate/HP Life Resume Writing and Job Interviewing.pdf', import.meta.url).href,
  targetAudience: new URL('../Certificate/Hp Life Your Target Audience.pdf', import.meta.url).href,
  excel: new URL('../Certificate/Coursera excel.pdf', import.meta.url).href,
  wordpress: new URL('../Certificate/Coursera wordpress.pdf', import.meta.url).href,
  aiEnhancedSoftware: new URL('../Certificate/KULASHEKARAM DANUSSUTHAN .pdf', import.meta.url).href,
  psychology: new URL('../Certificate/introduction to psycology.pdf', import.meta.url).href
}

const certificates: Certificate[] = [
  {
    id: 'ibm-ethical-hacking-professional',
    title: 'IBM Ethical Hacking with Open Source Tools',
    provider: 'IBM Skills Network / Coursera',
    category: 'Professional Certificate',
    date: 'May 13, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.professionalEthicalHacking,
    verifyUrl: 'https://coursera.org/verify/professional-cert/XSSXLBVC8XLV',
    description:
      'A six-course professional credential covering ethical hacking methods, responsible security practice, and open-source defensive and offensive tooling.',
    highlights: ['Kali Linux', 'Wireshark', 'Metasploit', 'OpenVAS', 'Incident response'],
    accent: '#f97316'
  },
  {
    id: 'ethical-hacking-kali-linux',
    title: 'Ethical Hacking with Kali Linux',
    provider: 'IBM / Coursera',
    category: 'Cybersecurity',
    date: 'February 5, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.kaliLinux,
    verifyUrl: 'https://coursera.org/verify/O37MVHW6KNZL',
    description:
      'Completed training on Kali Linux as a practical environment for ethical hacking labs, reconnaissance, and security assessment workflows.',
    highlights: ['Kali Linux', 'Ethical hacking', 'Security labs'],
    accent: '#38bdf8'
  },
  {
    id: 'ethical-hacking-principles',
    title: 'Introduction to Ethical Hacking Principles',
    provider: 'SkillUp / Coursera',
    category: 'Cybersecurity',
    date: 'February 5, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.ethicalPrinciples,
    verifyUrl: 'https://coursera.org/verify/UYKRKGFWYZTS',
    description:
      'Foundation course focused on ethical hacking concepts, professional boundaries, legal awareness, and responsible security research practices.',
    highlights: ['Security ethics', 'Responsible disclosure', 'Hacking principles'],
    accent: '#22c55e'
  },
  {
    id: 'metasploit-penetration-testing',
    title: 'Exploitation and Penetration Testing with Metasploit',
    provider: 'IBM / Coursera',
    category: 'Cybersecurity',
    date: 'February 7, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.metasploit,
    verifyUrl: 'https://coursera.org/verify/CLT1FITCRS1H',
    description:
      'Practical course on using Metasploit in controlled penetration testing scenarios while keeping testing activity ethical and documented.',
    highlights: ['Metasploit', 'Penetration testing', 'Exploit validation'],
    accent: '#fb7185'
  },
  {
    id: 'wireshark-network-analysis',
    title: 'Network Traffic Analysis with Wireshark',
    provider: 'SkillUp / Coursera',
    category: 'Cybersecurity',
    date: 'February 12, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.wireshark,
    verifyUrl: 'https://coursera.org/verify/SB4JFGXJ0YRZ',
    description:
      'Completed coursework in reading packet captures, inspecting network traffic, and using Wireshark to support investigation and troubleshooting.',
    highlights: ['Wireshark', 'Packet analysis', 'Network diagnostics'],
    accent: '#2dd4bf'
  },
  {
    id: 'openvas-incident-response',
    title: 'Incident Response and Defense with OpenVAS',
    provider: 'IBM / Coursera',
    category: 'Cybersecurity',
    date: 'April 24, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.incidentResponse,
    verifyUrl: 'https://coursera.org/verify/FNW07PC9G6FD',
    description:
      'Training in vulnerability assessment and response workflows using OpenVAS, with emphasis on defensive analysis after a security event.',
    highlights: ['OpenVAS', 'Incident response', 'Vulnerability assessment'],
    accent: '#a3e635'
  },
  {
    id: 'ethical-hacking-capstone',
    title: 'Ethical Hacking Capstone Project: Breach, Response, AI',
    provider: 'IBM / Coursera',
    category: 'Cybersecurity',
    date: 'May 13, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.capstone,
    verifyUrl: 'https://coursera.org/verify/FCYGHR2I9D6I',
    description:
      'Capstone project credential applying breach analysis, response planning, and AI-aware security thinking across a practical final scenario.',
    highlights: ['Capstone project', 'Breach response', 'AI security awareness'],
    accent: '#facc15'
  },
  {
    id: 'ethical-hacking-101',
    title: 'Ethical Hacking 101: Beginners Guide to Ethical Hacking',
    provider: 'Simplilearn',
    category: 'Cybersecurity',
    date: 'December 24, 2025',
    assetType: 'pdf',
    assetUrl: certificateAssets.beginnerEthicalHacking,
    credentialId: '9631450',
    description:
      'Introductory ethical hacking certificate covering the beginner-level vocabulary and mindset needed before deeper hands-on security labs.',
    highlights: ['Security basics', 'Ethical hacking vocabulary', 'Beginner pathway'],
    accent: '#60a5fa'
  },
  {
    id: 'critical-infrastructure-protection',
    title: 'Introduction to Critical Infrastructure Protection',
    provider: 'OPSWAT Academy',
    category: 'Infrastructure Security',
    date: 'Issued March 23, 2026',
    assetType: 'image',
    assetUrl: certificateAssets.criticalInfrastructure,
    verifyUrl: 'https://learn.opswatacademy.com/certificate/fWT_SIk_bw',
    credentialId: 'fWT_SIk_bw',
    description:
      'OPSWAT Academy credential recognizing completion of the Introduction to CIP program, with 0.30 CPE credits and a March 23, 2027 expiration date.',
    highlights: ['Critical infrastructure', 'CIP fundamentals', '0.30 CPE credits'],
    accent: '#06b6d4'
  },
  {
    id: 'introduction-to-psychology',
    title: 'Introduction to Psychology',
    provider: 'Yale University / Coursera',
    category: 'Psychology',
    date: 'May 8, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.psychology,
    verifyUrl: 'https://coursera.org/verify/AAFZR00UCSIS',
    description:
      'Completed Yale University coursework introducing core psychology concepts, human behavior, cognition, emotion, development, and social thinking.',
    highlights: ['Human behavior', 'Cognition', 'Social psychology'],
    accent: '#818cf8'
  },
  {
    id: 'ai-business-professionals',
    title: 'AI for Business Professionals',
    provider: 'HP LIFE',
    category: 'Business Technology',
    date: 'December 13, 2025',
    assetType: 'pdf',
    assetUrl: certificateAssets.aiBusiness,
    credentialId: '96e51a24-813b-49be-9d75-ca9ee1bde1dc',
    description:
      'Coursework on practical AI use in business, including prompt quality, ethical use, standalone tools, integrated features, and professional growth.',
    highlights: ['AI tools', 'Prompting', 'Ethical use'],
    accent: '#c084fc'
  },
  {
    id: 'agile-project-management',
    title: 'Agile Project Management',
    provider: 'HP LIFE',
    category: 'Project Management',
    date: 'December 14, 2025',
    assetType: 'pdf',
    assetUrl: certificateAssets.agile,
    credentialId: '0635df26-9934-43e5-ac4a-59d9448a006e',
    description:
      'Training in Agile delivery, minimum viable products, iterative and incremental development, Scrum, Kanban, and team workflow improvement.',
    highlights: ['Scrum', 'Kanban', 'MVP thinking'],
    accent: '#84cc16'
  },
  {
    id: 'resume-writing-interviewing',
    title: 'Resume Writing and Job Interviewing',
    provider: 'HP LIFE',
    category: 'Career Development',
    date: 'January 2, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.resumeInterview,
    credentialId: 'c32cea30-18e0-4721-b916-d0b3826da227',
    description:
      'Career-readiness course covering tailored resumes, cover letters, interview preparation, and self-assessment for job search clarity.',
    highlights: ['Resume writing', 'Interview preparation', 'Self-assessment'],
    accent: '#f59e0b'
  },
  {
    id: 'target-audience',
    title: 'Your Target Audience',
    provider: 'HP LIFE',
    category: 'Business Skills',
    date: 'March 13, 2026',
    assetType: 'pdf',
    assetUrl: certificateAssets.targetAudience,
    credentialId: '4311aaff-433d-40e7-abf5-d145da0bbcac',
    description:
      'Coursework on learning from customers through better questions, surveys, interviews, focus groups, and audience research.',
    highlights: ['Audience research', 'Surveys', 'Customer interviews'],
    accent: '#10b981'
  },
  {
    id: 'microsoft-excel',
    title: 'Getting Started with Microsoft Excel',
    provider: 'Coursera Project Network',
    category: 'Productivity',
    date: 'December 12, 2025',
    assetType: 'pdf',
    assetUrl: certificateAssets.excel,
    verifyUrl: 'https://coursera.org/verify/SBQ0XI2UR2I6',
    description:
      'Guided Coursera project focused on basic Microsoft Excel workflows, spreadsheet structure, and practical productivity foundations.',
    highlights: ['Excel basics', 'Spreadsheets', 'Productivity'],
    accent: '#16a34a'
  },
  {
    id: 'wordpress-website',
    title: 'Build a Free Website with WordPress',
    provider: 'Coursera Project Network',
    category: 'Web Foundations',
    date: 'December 12, 2025',
    assetType: 'pdf',
    assetUrl: certificateAssets.wordpress,
    verifyUrl: 'https://coursera.org/verify/FMKEMPUV4MIJ',
    description:
      'Guided project credential for building a free WordPress website and understanding the basics of web publishing with a managed CMS.',
    highlights: ['WordPress', 'CMS publishing', 'Website setup'],
    accent: '#0ea5e9'
  },
  {
    id: 'ai-enhanced-software-development',
    title: 'AI-Enhanced Software Development with English Proficiency',
    provider: 'Stanford College of Higher Education',
    category: 'Participation',
    date: 'July 12-13, 2024',
    assetType: 'pdf',
    assetUrl: certificateAssets.aiEnhancedSoftware,
    description:
      'Certificate of participation for a two-day program on AI-enhanced software development with English proficiency development.',
    highlights: ['AI-assisted development', 'English proficiency', 'Workshop participation'],
    accent: '#e879f9'
  }
]

function Certificates() {
  const { ref, inView } = useInView({
    threshold: 0.18,
    triggerOnce: true
  })
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)
  const loopedCertificates = useMemo(() => [...certificates, ...certificates], [])

  useEffect(() => {
    if (!selectedCertificate) return

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCertificate(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCertificate])

  const openAdjacentCertificate = (direction: number) => {
    if (!selectedCertificate) return

    const currentIndex = certificates.findIndex((certificate) => certificate.id === selectedCertificate.id)
    const nextIndex = (currentIndex + direction + certificates.length) % certificates.length
    setSelectedCertificate(certificates[nextIndex])
  }

  return (
    <section className="certificates" id="certificates" ref={ref}>
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 34 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="section-kicker">Credential Orbit</div>
        <div className="section-header split-header">
          <div>
            <h2>Certificates</h2>
            <p>
              Verified learning across ethical hacking, infrastructure security, psychology, AI,
              Agile delivery, productivity, and career development.
            </p>
          </div>
          <div className="certificate-count">
            <span>{certificates.length}</span>
            credentials
          </div>
        </div>

        <div className="certificate-rail" aria-label="Certificate carousel">
          <div className="certificate-track">
            {loopedCertificates.map((certificate, index) => (
              <button
                className="certificate-card"
                key={`${certificate.id}-${index}`}
                onClick={() => setSelectedCertificate(certificate)}
                style={{ '--accent': certificate.accent } as CSSProperties}
                type="button"
              >
                <span className="certificate-provider">{certificate.provider}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.date}</p>
                <div className="certificate-tags">
                  {certificate.highlights.slice(0, 2).map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
                <div className="certificate-card-footer">
                  <span>{certificate.category}</span>
                  <span>Details</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="certificate-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.article
              className="certificate-modal-shell"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
              style={{ '--accent': selectedCertificate.accent } as CSSProperties}
            >
              <button
                className="modal-close-button"
                onClick={() => setSelectedCertificate(null)}
                type="button"
                aria-label="Close certificate details"
              >
                X
              </button>

              <div className="certificate-preview-panel">
                {selectedCertificate.assetType === 'image' ? (
                  <img src={selectedCertificate.assetUrl} alt={`${selectedCertificate.title} certificate`} />
                ) : (
                  <iframe
                    src={`${selectedCertificate.assetUrl}#toolbar=0&view=FitH`}
                    title={`${selectedCertificate.title} certificate preview`}
                  />
                )}
              </div>

              <div className="certificate-modal-content">
                <span className="modal-provider">{selectedCertificate.provider}</span>
                <h3 id="certificate-modal-title">{selectedCertificate.title}</h3>
                <p className="modal-description">{selectedCertificate.description}</p>

                <dl className="certificate-facts">
                  <div>
                    <dt>Date</dt>
                    <dd>{selectedCertificate.date}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{selectedCertificate.category}</dd>
                  </div>
                  {selectedCertificate.credentialId && (
                    <div>
                      <dt>Credential ID</dt>
                      <dd>{selectedCertificate.credentialId}</dd>
                    </div>
                  )}
                </dl>

                <div className="modal-highlights">
                  {selectedCertificate.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>

                <div className="certificate-actions">
                  <a href={selectedCertificate.assetUrl} target="_blank" rel="noopener noreferrer">
                    Open certificate
                  </a>
                  {selectedCertificate.verifyUrl && (
                    <a href={selectedCertificate.verifyUrl} target="_blank" rel="noopener noreferrer">
                      Verify credential
                    </a>
                  )}
                </div>

                <div className="modal-stepper">
                  <button type="button" onClick={() => openAdjacentCertificate(-1)} aria-label="Previous certificate">
                    {'<'}
                  </button>
                  <button type="button" onClick={() => openAdjacentCertificate(1)} aria-label="Next certificate">
                    {'>'}
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certificates
