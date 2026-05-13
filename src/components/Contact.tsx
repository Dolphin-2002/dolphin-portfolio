import { motion } from 'framer-motion'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useInView } from 'react-intersection-observer'

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

function Contact() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: 'Work',
    subject: '',
    message: ''
  })
  const [attachment, setAttachment] = useState<File | null>(null)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const contactMethods = [
    {
      title: 'LinkedIn',
      value: 'Connect professionally',
      link: 'https://www.linkedin.com/in/kulashekaram-danussuthan-b2a601335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
    },
    {
      title: 'GitHub',
      value: 'Review public repositories',
      link: 'https://github.com/Dolphin-2002'
    }
  ]

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setAttachment(event.target.files?.[0] || null)
  }

  const readAttachment = (file: File) =>
    new Promise<{ name: string; type: string; content: string | ArrayBuffer | null }>((resolve) => {
      const reader = new FileReader()
      reader.onload = () => {
        resolve({
          name: file.name,
          type: file.type,
          content: reader.result
        })
      }
      reader.readAsDataURL(file)
    })

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus('error')
      setStatusMessage('Please complete the required fields before sending.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setStatus('error')
      setStatusMessage('Please enter a valid email address.')
      return
    }

    setStatus('sending')
    setStatusMessage('Sending your message...')

    try {
      const submitData: {
        name: string
        email: string
        reason: string
        subject: string
        message: string
        attachment?: { name: string; type: string; content: string | ArrayBuffer | null }
      } = { ...formData }

      if (attachment) {
        submitData.attachment = await readAttachment(attachment)
      }

      const response = await fetch('/.netlify/functions/send-contact-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Message could not be sent.')
      }

      setFormData({
        name: '',
        email: '',
        reason: 'Work',
        subject: '',
        message: ''
      })
      setAttachment(null)
      setStatus('sent')
      setStatusMessage('Message sent. Thank you for reaching out.')
    } catch (error) {
      console.error('Submission error:', error)
      setStatus('error')
      setStatusMessage('Message could not be sent right now. Please try again later.')
    }
  }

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
    <section className="contact" id="contact" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-kicker" variants={itemVariants}>
          Contact
        </motion.div>
        <motion.div className="section-header split-header" variants={itemVariants}>
          <div>
            <h2>Let&apos;s Connect</h2>
            <p>Open to project conversations, collaboration, internships, and practical learning opportunities.</p>
          </div>
        </motion.div>

        <div className="contact-content">
          <motion.div className="contact-methods" variants={itemVariants}>
            {contactMethods.map((method) => (
              <a key={method.title} href={method.link} className="contact-method" target="_blank" rel="noopener noreferrer">
                <span>{method.title}</span>
                <strong>{method.value}</strong>
              </a>
            ))}
          </motion.div>

          <motion.form className="contact-form" onSubmit={handleSubmit} variants={itemVariants}>
            <div className="form-grid">
              <label className="form-group">
                <span>Name</span>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </label>
              <label className="form-group">
                <span>Email</span>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
              </label>
            </div>

            <div className="form-grid">
              <label className="form-group">
                <span>Reason</span>
                <select name="reason" value={formData.reason} onChange={handleInputChange}>
                  <option value="Work">Work inquiry</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Internship">Internship</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className="form-group">
                <span>Subject</span>
                <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required />
              </label>
            </div>

            <label className="form-group">
              <span>Message</span>
              <textarea name="message" value={formData.message} onChange={handleInputChange} rows={5} required />
            </label>

            <label className="file-input-wrapper">
              <span>Attachment</span>
              <input type="file" name="attachment" accept="image/*,application/pdf" onChange={handleFileChange} />
              <strong>{attachment ? attachment.name : 'Optional PDF or image'}</strong>
            </label>

            {statusMessage && <p className={`form-status ${status}`}>{statusMessage}</p>}

            <button type="submit" className="submit-button" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
          </motion.form>
        </div>

        <motion.footer className="portfolio-footer" variants={itemVariants}>
          <p>
            Made by <strong>Kulashekaram Danussuthan</strong> / 2026
          </p>
        </motion.footer>
      </motion.div>
    </section>
  )
}

export default Contact
