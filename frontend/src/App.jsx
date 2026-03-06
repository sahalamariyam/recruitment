import React, { useState, useEffect } from 'react'
import { Briefcase, MapPin, Mail, ChevronRight, User, Award, CheckCircle, ExternalLink } from 'lucide-react'

// Constants
const WEBAPP_API_URL = 'http://localhost:5000/api/status'
const GFORM_LINK = '<INSERT_GFORM_LINK_HERE>'

// Components
const Navbar = () => (
    <nav className="navbar">
        <div className="container navbar-content">
            <div>
                <h1 style={{ color: '#1E3A8A', margin: 0, fontSize: '1.5rem', fontWeight: '800' }}>
                    ADISHANKARA
                </h1>
                <p style={{ color: '#4B5563', fontSize: '0.8rem', fontWeight: '600', letterSpacing: '0.1em' }}>
                    INSTITUTE OF ENGINEERING & TECHNOLOGY
                </p>
                <p style={{ color: '#1E3A8A', fontSize: '0.9rem', fontWeight: '600', marginTop: '4px' }}>
                    AI-Powered Recruitment System
                </p>
            </div>
        </div>
    </nav>
)

const HeroSection = () => (
    <section className="hero">
        <div className="container">
            <h1>Excellence in Engineering Education</h1>
            <p>Join our academic community and contribute to shaping the future of engineering. Adi Shankara Institute is seeking dedicated faculty members for various departments.</p>
        </div>
    </section>
)

const AboutSection = () => (
    <section className="section">
        <div className="container">
            <div className="about-card">
                <h2 className="section-title">About the Institute</h2>
                <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#4B5563' }}>
                    Adi Shankara Institute of Engineering and Technology (ASIET) is a premier self-financing engineering college in Kerala, established in 2001. We are committed to providing top-quality technical education and fostering innovation and research among our students and faculty.
                </p>
            </div>
        </div>
    </section>
)

const DepartmentCard = ({ name, icon: Icon, onClick }) => (
    <div className="card dept-card" onClick={onClick}>
        <div className="dept-icon">
            <Icon size={32} />
        </div>
        <h3 className="card-title">{name}</h3>
        <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>View Vacancies</p>
    </div>
)

const VacancyCard = ({ title, status, onClick }) => (
    <div className="card vacancy-card">
        <div>
            <h3 className="card-title" style={{ margin: 0 }}>{title}</h3>
            <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>Status: {status}</p>
        </div>
        <button className="btn btn-primary" onClick={onClick}>
            View Details <ChevronRight size={18} style={{ marginLeft: '8px' }} />
        </button>
    </div>
)

const JobDescriptionCard = ({ title, content }) => (
    <div className="card job-description-card">
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Job Description – {title}</h2>
        <div className="job-description-content">
            <p>{content}</p>
        </div>
    </div>
)

const ResultCard = ({ result }) => {
    if (!result) return null;

    // Logic: Score is out of 100, display as score/10
    const displayScore = (result.score / 10).toFixed(1);

    return (
        <div className="card result-card">
            <h3 className="card-title">Resume Evaluation Result</h3>
            <div style={{ margin: '1.5rem 0' }}>
                <p style={{ fontSize: '0.9rem', color: '#6B7280' }}>Candidate: <strong>{result.name}</strong></p>
                <div className="score-display">{displayScore} / 10</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle size={20} color={result.status === 'Shortlisted' || result.status === 'Strongly Recommended' ? '#10B981' : '#F59E0B'} />
                    <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{result.status}</span>
                </div>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>Our AI system analyzed your profile based on industrial standards and academic requirements.</p>
        </div>
    )
}

const StatusCheckSection = () => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)

    const handleCheckScore = async () => {
        if (!email) return;
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch(`${WEBAPP_API_URL}?email=${email}`);
            const data = await response.json();

            if (response.ok) {
                setResult(data);
            } else {
                setError(data.error || "Failed to fetch application status.");
            }
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch application status. Please check your email and try again.");
            setLoading(false);
        }
    }

    return (
        <section className="status-check-section" id="check-status">
            <div className="container">
                <h2 className="section-title">Check Application Status</h2>
                <div className="form-group">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="input-field"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button
                        className="btn btn-primary"
                        onClick={handleCheckScore}
                        disabled={loading}
                    >
                        {loading ? 'Checking...' : 'Check Score'}
                    </button>
                </div>

                {error && <div style={{ color: 'red', textAlign: 'center', marginTop: '1rem' }}>{error}</div>}
                <ResultCard result={result} />
            </div>
        </section>
    )
}

const Footer = () => (
    <footer>
        <div className="container">
            <p>&copy; 2026 Adi Shankara Institute of Engineering and Technology</p>
            <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>AI-Powered Recruitment System | Professional Institutional Portal</p>
        </div>
    </footer>
)

// Main App Component
export default function App() {
    const [page, setPage] = useState('home'); // home, cse-vacancy

    const navigateTo = (p) => {
        setPage(p);
        window.scrollTo(0, 0);
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <main style={{ flex: 1 }}>
                {page === 'home' && (
                    <>
                        <HeroSection />
                        <AboutSection />

                        <section className="section">
                            <div className="container">
                                <h2 className="section-title">Departments</h2>
                                <div className="department-grid">
                                    <DepartmentCard
                                        name="Computer Science & Engineering (CSE)"
                                        icon={Briefcase}
                                        onClick={() => navigateTo('cse-vacancy')}
                                    />
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {page === 'cse-vacancy' && (
                    <div className="container section">
                        <div style={{ marginBottom: '2rem' }}>
                            <button
                                onClick={() => navigateTo('home')}
                                style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', color: '#1E3A8A', fontWeight: 600 }}
                            >
                                <ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} /> Back to Home
                            </button>
                        </div>

                        <h2 className="card-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                            Associate Professor – Computer Science & Engineering
                        </h2>
                        <div style={{ marginBottom: '2rem' }}>
                            <span className="status-badge status-open">Status: Open</span>
                        </div>

                        <JobDescriptionCard
                            title="Associate Professor (CSE)"
                            content="Adi Shankara Institute of Engineering and Technology is seeking a qualified and research-oriented Associate Professor in Computer Science & Engineering. The candidate should possess strong expertise in core CSE subjects such as Artificial Intelligence, Machine Learning, Data Structures, Python, DBMS, and related areas, along with proven teaching experience and quality research publications. The role involves delivering undergraduate and postgraduate courses, mentoring students, contributing to academic development, and actively engaging in research, innovation, and institutional growth."
                        />

                        <div style={{ textAlign: 'center', margin: '3rem 0' }}>
                            <a
                                href={GFORM_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary btn-large"
                            >
                                Apply via Google Form <ExternalLink size={20} style={{ marginLeft: '10px' }} />
                            </a>
                        </div>
                    </div>
                )}

                <StatusCheckSection />
            </main>

            <Footer />
        </div>
    );
}
