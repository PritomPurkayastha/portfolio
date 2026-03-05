import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FaEnvelope, FaPhone, FaLinkedin, FaMapMarkerAlt, FaPaperPlane, FaCheck, FaExclamationTriangle } from 'react-icons/fa'
import './Contact.css'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const contactItems = [
    { icon: <FaEnvelope />, label: 'Email', value: 'prkpritom83@gmail.com', href: 'mailto:prkpritom83@gmail.com' },
    { icon: <FaPhone />, label: 'Phone', value: '+91 9706713272', href: 'tel:+919706713272' },
    { icon: <FaLinkedin />, label: 'LinkedIn', value: 'Pritom Purkayastha', href: 'https://linkedin.com/in/pritom-purkayastha' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: 'India', href: null },
]

export default function Contact() {
    const formRef = useRef(null)
    const [status, setStatus] = useState('idle') // idle | sending | success | error
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!formData.name || !formData.email || !formData.message) return

        setStatus('sending')

        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            )
            setStatus('success')
            setFormData({ name: '', email: '', message: '' })
            setTimeout(() => setStatus('idle'), 4000)
        } catch (error) {
            console.error('EmailJS Error:', error)
            setStatus('error')
            setTimeout(() => setStatus('idle'), 4000)
        }
    }

    return (
        <section className="section" id="contact">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">Contact</span>
                    <h2 className="section-title">Let's Work Together</h2>
                    <p className="section-subtitle">
                        Have a project in mind? I'd love to hear about it.
                    </p>
                </motion.div>

                <div className="contact-wrapper">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, margin: '-60px' }}
                    >
                        <p className="contact-intro">
                            I'm always open to discussing new projects, creative ideas, or opportunities to
                            be part of your vision. Feel free to reach out!
                        </p>
                        {contactItems.map((item, i) => (
                            <a
                                key={i}
                                href={item.href || '#'}
                                target={item.href?.startsWith('http') ? '_blank' : undefined}
                                rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="contact-item glass-card"
                            >
                                <span className="contact-icon">{item.icon}</span>
                                <div>
                                    <div className="contact-item-label">{item.label}</div>
                                    <div className="contact-item-value">{item.value}</div>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    <motion.form
                        ref={formRef}
                        className="contact-form"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, margin: '-60px' }}
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">Name</label>
                            <input
                                className="form-input"
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email</label>
                            <input
                                className="form-input"
                                type="email"
                                id="email"
                                name="email"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="message">Message</label>
                            <textarea
                                className="form-textarea"
                                id="message"
                                name="message"
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className={`form-submit ${status}`}
                            disabled={status === 'sending' || status === 'success'}
                        >
                            {status === 'idle' && <>Send Message <FaPaperPlane style={{ marginLeft: 8 }} /></>}
                            {status === 'sending' && <><span className="spinner"></span> Sending...</>}
                            {status === 'success' && <><FaCheck style={{ marginLeft: 0 }} /> Message Sent!</>}
                            {status === 'error' && <><FaExclamationTriangle style={{ marginLeft: 0 }} /> Failed — Try Again</>}
                        </button>

                        {status === 'success' && (
                            <p className="form-status success">✓ Your message has been sent successfully! I'll get back to you soon.</p>
                        )}
                        {status === 'error' && (
                            <p className="form-status error">Something went wrong. Please try emailing me directly at prkpritom83@gmail.com</p>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    )
}
