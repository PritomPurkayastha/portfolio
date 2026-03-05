import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaYoutube, FaChartBar } from 'react-icons/fa'
import './Projects.css'

const projects = [
    {
        icon: <FaYoutube />,
        title: 'YouTube Clone',
        description: 'A full-featured YouTube clone with video playback, search, and responsive design.',
        points: [
            'Built with React, TypeScript, and Tailwind CSS for a modern UI',
            'Integrated YouTube API for video data, search, and related videos',
            'Implemented custom video player with playback controls',
            'Mobile-first responsive layout for all screen sizes',
            'Efficient API handling with dynamic content updates',
        ],
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'YouTube API'],
        link: 'https://pritompurkayastha.github.io/youtube-clone-react-ts/',
    },
    {
        icon: <FaChartBar />,
        title: 'Sorting Visualizer',
        description: 'An interactive tool to visualize sorting algorithms in real-time with dynamic animations.',
        points: [
            'Implemented Bubble Sort, Insertion Sort, and Selection Sort',
            'Real-time visual feedback on sorting progress',
            'Adjustable array size and sorting speed controls',
            'Dynamic animations representing data movement',
        ],
        tags: ['HTML', 'CSS', 'JavaScript', 'Algorithms'],
        link: 'https://delicate-mochi-9a9bba.netlify.app/',
    },
]

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">Projects</span>
                    <h2 className="section-title">Things I've Built</h2>
                    <p className="section-subtitle">
                        Personal projects that showcase my skills and passion for frontend development
                    </p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, i) => (
                        <motion.a
                            key={i}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card glass-card"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            viewport={{ once: true, margin: '-60px' }}
                        >
                            <span className="project-icon">{project.icon}</span>
                            <div className="project-title">
                                {project.title}
                                <FaExternalLinkAlt className="project-link-icon" />
                            </div>
                            <p className="project-description">{project.description}</p>
                            <div className="project-points">
                                {project.points.map((point, j) => (
                                    <div key={j} className="project-point">{point}</div>
                                ))}
                            </div>
                            <div className="project-tags">
                                {project.tags.map((tag, j) => (
                                    <span key={j} className="project-tag">{tag}</span>
                                ))}
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    )
}
