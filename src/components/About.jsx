import { motion } from 'framer-motion'
import { FaRocket, FaShieldAlt, FaBolt, FaUsers } from 'react-icons/fa'
import { getYearsOfExperience } from '../utils/experience'
import './About.css'

const highlights = [
    { icon: <FaRocket />, title: 'Performance Expert', desc: 'Optimized LCP, CLS, and INP metrics for faster, smoother user experiences.' },
    { icon: <FaShieldAlt />, title: 'Security Focused', desc: 'Resolved rendering vulnerabilities that reduced attack surfaces and protected user data.' },
    { icon: <FaBolt />, title: 'Modern Frameworks', desc: 'Led Angular 19 & 20 migrations, keeping applications on cutting-edge technology.' },
    { icon: <FaUsers />, title: 'Team Player', desc: 'Cross-functional collaboration with product and backend teams in Agile environments.' },
]

export default function About() {
    return (
        <section className="section" id="about">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">About Me</span>
                    <h2 className="section-title">Crafting Digital Experiences</h2>
                    <p className="section-subtitle">
                        I turn complex problems into elegant, user-friendly interfaces
                    </p>
                </motion.div>

                <div className="about-grid">
                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <p>
                            I'm a Frontend Software Engineer with over {getYearsOfExperience()} years of experience building
                            scalable web applications. My expertise spans across React, Vue, and Angular,
                            allowing me to pick the right tool for every challenge.
                        </p>
                        <p>
                            At Halodoc, I lead the development of new features using Angular within a micro-frontend
                            architecture, ensuring seamless integration between independently deployed modules.
                            Previously at WorkLLama, I built and maintained Vue.js applications with a focus on
                            reusable components and responsive design.
                        </p>

                        <div className="about-stats">
                            <motion.div
                                className="stat-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                                viewport={{ once: true }}
                            >
                                <span className="stat-number">{getYearsOfExperience()}</span>
                                <span className="stat-label">Years Exp</span>
                            </motion.div>
                            <motion.div
                                className="stat-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.2 }}
                                viewport={{ once: true }}
                            >
                                <span className="stat-number">2</span>
                                <span className="stat-label">Companies</span>
                            </motion.div>
                            <motion.div
                                className="stat-card glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                viewport={{ once: true }}
                            >
                                <span className="stat-number">30%</span>
                                <span className="stat-label">Test Coverage ↑</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-highlights"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        {highlights.map((item, i) => (
                            <motion.div
                                key={i}
                                className="highlight-item glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <span className="highlight-icon">{item.icon}</span>
                                <div>
                                    <div className="highlight-title">{item.title}</div>
                                    <div className="highlight-desc">{item.desc}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
