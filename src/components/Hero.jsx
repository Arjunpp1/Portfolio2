import { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ['FULL STACK ARCHITECT', 'PRODUCT DEVELOPER', 'UI/UX ENTHUSIAST'];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setTypedText(isDeleting
        ? fullText.substring(0, typedText.length - 1)
        : fullText.substring(0, typedText.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && typedText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);

  const codeLines = [
    { key: 'l1', parts: [{ t: 'public', c: 'code-kw' }, { t: ' class ', c: '' }, { t: 'Innovation', c: 'code-type' }, { t: ' {', c: '' }] },
    { key: 'l2', parts: [{ t: '  private', c: 'code-kw' }, { t: ' String ', c: '' }, { t: 'focus', c: 'code-type' }, { t: ' = "Quality";', c: '' }] },
    { key: 'l3', parts: [{ t: '  public', c: 'code-kw' }, { t: ' void', c: 'code-kw' }, { t: ' build() {', c: '' }] },
    { key: 'l4', parts: [{ t: '    System.out.println("🚀 Ready");', c: '' }] },
    { key: 'l5', parts: [{ t: '  }', c: '' }] },
    { key: 'l6', parts: [{ t: '}', c: '' }] },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sections = ['home', 'projects', 'about', 'contact'];

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Trigger when section is in upper-mid area
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  const getNavClass = (sectionId) => {
    const baseClass = 'nav-segment';
    const isActive = activeSection === sectionId;

    if (sectionId === 'contact') {
      return isActive ? `${baseClass} nav-bg-red active` : `${baseClass} nav-text-white`;
    }

    // For other items, active state means red text, inactive means white text
    return isActive ? `${baseClass} nav-text-red active` : `${baseClass} nav-text-white`;
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background-effects">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>

      <div className="hero-content">
        <div className="hero-left fade-in-up">
          <div className="hero-intro">
            <span className="hero-badge">
              <span className="badge-dot pulse"></span>
              AVAILABLE FOR HIRE
            </span>
            <p className="hero-greeting">HELLO, I'M ARJUN P P,</p>
            <div className="typing-container">
              <span className="hero-role">{typedText}</span>
              <span className="cursor"></span>
            </div>
            <p className="hero-tagline">
              Developing robust digital experiences with precision and scale.
            </p>
          </div>
          <div className="hero-main-text">
            <h1 className="hero-title">
              <span className="title-word">CODE.</span>
              <span className="title-word highlight-red">CREATE.</span>
              <span className="title-word">REPEAT.</span>
            </h1>
          </div>
          <button
            className="btn-see-work-premium"
            onClick={() => scrollToSection('projects')}
          >
            <span>SEE MY WORK</span>
            <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        <div className="hero-right">
          <div className="floating-card-wrapper">
            <div className="glass-code-panel">
              <div className="panel-header">
                <div className="dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="panel-title">PortfolioEngine.java</div>
              </div>
              <div className="code-stream-viewport">
                <div className="code-stream-inner">
                  <div className="code-stream-block">
                    {codeLines.map((line) => (
                      <div key={`a-${line.key}`} className="code-line">
                        {line.parts.map((p, idx) => (
                          <span key={`${line.key}-${idx}`} className={p.c}>{p.t}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-status-badge">
              <span className="status-dot"></span>
              SYSTEM STATUS: OPTIMIZED
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-nav">
        <div className="bottom-nav-container">
          <a href="#home" className={getNavClass('home')} onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>#top</a>
          <a href="#projects" className={getNavClass('projects')} onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>work.jpg</a>
          <a href="#about" className={getNavClass('about')} onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>info.txt</a>
          <a href="#contact" className={getNavClass('contact')} onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>mailto:</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
