import { FaLinkedin, FaEnvelope, FaArrowUp, FaGithub } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <p className="footer-text">
                    © {new Date().getFullYear()} <span className="gradient-text">Pritom Purkayastha</span>. Built with React & ❤️
                </p>

                <div className="footer-links">
                    <a href="https://linkedin.com/in/pritom-purkayastha" target="_blank" rel="noopener noreferrer" className="footer-social">
                        <FaLinkedin />
                    </a>
                    <a href="mailto:prkpritom83@gmail.com" className="footer-social">
                        <FaEnvelope />
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social">
                        <FaGithub />
                    </a>
                </div>

                <button
                    className="back-to-top"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    aria-label="Back to top"
                >
                    <FaArrowUp />
                </button>
            </div>
        </footer>
    )
}
