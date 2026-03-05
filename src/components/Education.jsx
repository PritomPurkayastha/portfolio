import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'
import './Education.css'

export default function Education() {
    return (
        <section className="section" id="education">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">Education</span>
                    <h2 className="section-title">Academic Background</h2>
                </motion.div>

                <motion.div
                    className="education-card-wrapper"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-60px' }}
                >
                    <div className="education-card glass-card">
                        <div className="education-icon">
                            <FaGraduationCap />
                        </div>
                        <div className="education-degree">B.Sc in Computer Science</div>
                        <div className="education-school">Gurucharan College</div>
                        <div className="education-location">Silchar, India</div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
