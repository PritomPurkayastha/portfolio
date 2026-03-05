import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaEnvelope, FaPhone, FaArrowDown } from 'react-icons/fa'
import { getYearsOfExperience } from '../utils/experience'
import './Hero.css'

const roles = ['Frontend Engineer', 'React Developer', 'Vue Specialist', 'Angular Expert']

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0)
    const [text, setText] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const currentRole = roles[roleIndex]
        let timeout

        if (!isDeleting && text === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 2000)
        } else if (isDeleting && text === '') {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
        } else {
            timeout = setTimeout(() => {
                setText(currentRole.substring(0, isDeleting ? text.length - 1 : text.length + 1))
            }, isDeleting ? 50 : 100)
        }

        return () => clearTimeout(timeout)
    }, [text, isDeleting, roleIndex])

    const scrollToWork = () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
    }

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="hero" id="hero">
            <div className="hero-shapes">
                <div className="hero-shape hero-shape-1"></div>
                <div className="hero-shape hero-shape-2"></div>
                <div className="hero-shape hero-shape-3"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Hello, I'm
                    </motion.p>

                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        Pritom Purkayastha
                    </motion.h1>

                    <motion.h2
                        className="hero-title"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <span className="typed-text">{text}</span>
                    </motion.h2>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                    >
                        Frontend Software Engineer with {getYearsOfExperience()} years of experience building scalable web
                        applications using React, Vue, and Angular. Passionate about performance
                        optimization and delivering high-quality user experiences.
                    </motion.p>

                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <button className="btn-primary" onClick={scrollToWork}>
                            View My Work <FaArrowDown />
                        </button>
                        <button className="btn-outline" onClick={scrollToContact}>
                            Contact Me
                        </button>
                    </motion.div>

                    <motion.div
                        className="hero-socials"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.75 }}
                    >
                        <a href="https://linkedin.com/in/pritom-purkayastha" target="_blank" rel="noopener noreferrer" className="hero-social-link">
                            <FaLinkedin />
                        </a>
                        <a href="mailto:prkpritom83@gmail.com" className="hero-social-link">
                            <FaEnvelope />
                        </a>
                        <a href="tel:+919706713272" className="hero-social-link">
                            <FaPhone />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
