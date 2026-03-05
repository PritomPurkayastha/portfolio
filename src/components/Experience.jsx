import { motion } from 'framer-motion'
import './Experience.css'

const jobs = [
    {
        role: 'SDE1',
        company: 'Halodoc',
        location: 'Bengaluru, India',
        date: 'Dec 2024 — Present',
        points: [
            'Led development of multiple new features in Angular, collaborating with product and backend teams to design scalable solutions within Agile sprint cycles',
            'Developed features within a micro-frontend architecture, ensuring seamless integration between independently deployed Angular modules',
            'Successfully completed Angular 19 and 20 migration, modernizing the application framework and ensuring compatibility with latest features',
            'Increased unit test coverage by 30%, strengthening application reliability and reducing production bugs',
            'Improved web performance by optimizing LCP, CLS, and INP through lazy loading, efficient asset management, and layout stabilization',
            'Enhanced application security by resolving PDF rendering vulnerabilities that enabled script execution',
        ],
    },
    {
        role: 'Associate Software Engineer',
        company: 'WorkLLama',
        location: 'Bengaluru, India',
        date: 'Sep 2022 — Nov 2024',
        points: [
            'Developed and maintained two applications using Vue.js, TypeScript, and JavaScript, delivering improved user experiences',
            'Created reusable UI components to reduce redundancy and boost scalability',
            'Led the development of an intuitive, user-friendly interface ensuring responsiveness across all devices',
            'Improved performance by 25% with code refactoring and lazy loading for faster load times',
            'Leveraged TypeScript for strong typing and better code quality',
            'Participated in Agile methodologies including daily standups, sprint planning, and retrospectives',
        ],
    },
]

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">Experience</span>
                    <h2 className="section-title">Where I've Worked</h2>
                    <p className="section-subtitle">
                        Building impactful products at leading tech companies
                    </p>
                </motion.div>

                <div className="timeline">
                    {jobs.map((job, i) => (
                        <motion.div
                            key={i}
                            className="timeline-item"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            viewport={{ once: true, margin: '-60px' }}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-card glass-card">
                                <div className="timeline-header">
                                    <span className="timeline-role">{job.role}</span>
                                    <span className="timeline-date">{job.date}</span>
                                </div>
                                <div className="timeline-company">{job.company}</div>
                                <div className="timeline-location">{job.location}</div>
                                <div className="timeline-points">
                                    {job.points.map((point, j) => (
                                        <div key={j} className="timeline-point">{point}</div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
