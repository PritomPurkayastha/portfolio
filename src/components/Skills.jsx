import { motion } from 'framer-motion'
import {
    FaCode, FaReact, FaVuejs, FaAngular, FaHtml5, FaCss3Alt,
    FaGitAlt, FaJenkins, FaSass, FaBootstrap, FaNpm
} from 'react-icons/fa'
import {
    SiTypescript, SiJavascript, SiRedux, SiWebpack, SiVite,
    SiTailwindcss, SiJasmine
} from 'react-icons/si'
import { FaCubes, FaPaintBrush, FaWrench, FaFlask, FaBolt } from 'react-icons/fa'
import './Skills.css'

const categories = [
    {
        title: 'Languages',
        icon: <FaCode />,
        skills: [
            { name: 'JavaScript', icon: <SiJavascript /> },
            { name: 'TypeScript', icon: <SiTypescript /> },
        ],
    },
    {
        title: 'Frameworks',
        icon: <FaCubes />,
        skills: [
            { name: 'React.js', icon: <FaReact /> },
            { name: 'Vue.js', icon: <FaVuejs /> },
            { name: 'Angular', icon: <FaAngular /> },
        ],
    },
    {
        title: 'State Management',
        icon: <FaBolt />,
        skills: [
            { name: 'Redux', icon: <SiRedux /> },
            { name: 'Vuex', icon: <FaVuejs /> },
            { name: 'Context API', icon: <FaReact /> },
        ],
    },
    {
        title: 'Styling',
        icon: <FaPaintBrush />,
        skills: [
            { name: 'HTML5', icon: <FaHtml5 /> },
            { name: 'CSS3', icon: <FaCss3Alt /> },
            { name: 'SCSS', icon: <FaSass /> },
            { name: 'Bootstrap', icon: <FaBootstrap /> },
            { name: 'Tailwind', icon: <SiTailwindcss /> },
        ],
    },
    {
        title: 'Dev Tools',
        icon: <FaWrench />,
        skills: [
            { name: 'Webpack', icon: <SiWebpack /> },
            { name: 'NPM', icon: <FaNpm /> },
            { name: 'Git', icon: <FaGitAlt /> },
            { name: 'Jenkins', icon: <FaJenkins /> },
            { name: 'Vite', icon: <SiVite /> },
        ],
    },
    {
        title: 'Testing & Performance',
        icon: <FaFlask />,
        skills: [
            { name: 'Unit Testing', icon: <FaFlask /> },
            { name: 'TDD', icon: <FaFlask /> },
            { name: 'Karma', icon: <SiJasmine /> },
            { name: 'Jasmine', icon: <SiJasmine /> },
            { name: 'Core Web Vitals', icon: <FaBolt /> },
            { name: 'Lazy Loading', icon: <FaBolt /> },
        ],
    },
]

export default function Skills() {
    return (
        <section className="section" id="skills">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">Skills</span>
                    <h2 className="section-title">My Tech Stack</h2>
                    <p className="section-subtitle">
                        Technologies and tools I use to bring ideas to life
                    </p>
                </motion.div>

                <div className="skills-categories">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={i}
                            className="skill-category glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            viewport={{ once: true, margin: '-40px' }}
                        >
                            <div className="skill-category-title">
                                <span className="skill-category-icon">{cat.icon}</span>
                                {cat.title}
                            </div>
                            <div className="skill-items">
                                {cat.skills.map((skill, j) => (
                                    <div key={j} className="skill-item">
                                        <span className="skill-item-icon">{skill.icon}</span>
                                        {skill.name}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
