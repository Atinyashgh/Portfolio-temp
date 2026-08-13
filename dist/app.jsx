// Auto-generated single bundle for browser execution without bundler
const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;


// --- src/components/Icons.jsx ---



// Reusable SVG Icon Wrapper
const IconWrapper = ({ size = 20, className = '', children, style = {} }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    {children}
  </svg>
);

const Code2 = (props) => (
  <IconWrapper {...props}>
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </IconWrapper>
);

const Cpu = (props) => (
  <IconWrapper {...props}>
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="6" height="6" x="9" y="9" rx="1" />
    <path d="M15 2v2" /><path d="M15 20v2" />
    <path d="M2 15h2" /><path d="M2 9h2" />
    <path d="M20 15h2" /><path d="M20 9h2" />
    <path d="M9 2v2" /><path d="M9 20v2" />
  </IconWrapper>
);

const Terminal = (props) => (
  <IconWrapper {...props}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" x2="20" y1="19" y2="19" />
  </IconWrapper>
);

const Layout = (props) => (
  <IconWrapper {...props}>
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <line x1="3" x2="21" y1="9" y2="9" />
    <line x1="9" x2="9" y1="21" y2="9" />
  </IconWrapper>
);

const Database = (props) => (
  <IconWrapper {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </IconWrapper>
);

const BrainCircuit = (props) => (
  <IconWrapper {...props}>
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
    <path d="M15 13a2 2 0 1 0-4 0" />
    <path d="M12 11v2" />
  </IconWrapper>
);

const Palette = (props) => (
  <IconWrapper {...props}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.71 1.7-1.63 0-.44-.18-.85-.46-1.15-.27-.31-.44-.72-.44-1.18 0-.92.75-1.67 1.67-1.67h1.53c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8Z" />
  </IconWrapper>
);

const FileCode = (props) => (
  <IconWrapper {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="m10 13-2 2 2 2" />
    <path d="m14 13 2 2-2 2" />
  </IconWrapper>
);

const Sparkles = (props) => (
  <IconWrapper {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" /><path d="M19 17v4" />
    <path d="M3 5h4" /><path d="M17 19h4" />
  </IconWrapper>
);

const Bot = (props) => (
  <IconWrapper {...props}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" /><path d="M20 14h2" />
    <path d="M15 13v2" /><path d="M9 13v2" />
  </IconWrapper>
);

const Globe = (props) => (
  <IconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </IconWrapper>
);

const Network = (props) => (
  <IconWrapper {...props}>
    <rect x="16" y="16" width="6" height="6" rx="1" />
    <rect x="2" y="16" width="6" height="6" rx="1" />
    <rect x="9" y="2" width="6" height="6" rx="1" />
    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
    <path d="M12 12V8" />
  </IconWrapper>
);

const BarChart3 = (props) => (
  <IconWrapper {...props}>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
  </IconWrapper>
);

const Table = (props) => (
  <IconWrapper {...props}>
    <path d="M12 3v18" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" /><path d="M3 15h18" />
  </IconWrapper>
);

const Github = (props) => (
  <IconWrapper {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </IconWrapper>
);

const Linkedin = (props) => (
  <IconWrapper {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </IconWrapper>
);

const Mail = (props) => (
  <IconWrapper {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </IconWrapper>
);

const ExternalLink = (props) => (
  <IconWrapper {...props}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </IconWrapper>
);

const Menu = (props) => (
  <IconWrapper {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </IconWrapper>
);

const X = (props) => (
  <IconWrapper {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconWrapper>
);

const ArrowRight = (props) => (
  <IconWrapper {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </IconWrapper>
);

const ArrowUp = (props) => (
  <IconWrapper {...props}>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </IconWrapper>
);

const GraduationsCap = (props) => (
  <IconWrapper {...props}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </IconWrapper>
);

const Target = (props) => (
  <IconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </IconWrapper>
);

const Compass = (props) => (
  <IconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </IconWrapper>
);

const FolderGit2 = (props) => (
  <IconWrapper {...props}>
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
    <circle cx="12" cy="13" r="2" />
    <path d="M14 13h3" />
    <path d="M7 13h3" />
  </IconWrapper>
);

const MessageSquare = (props) => (
  <IconWrapper {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </IconWrapper>
);

const Send = (props) => (
  <IconWrapper {...props}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </IconWrapper>
);

const CheckCircle2 = (props) => (
  <IconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </IconWrapper>
);

const Rocket = (props) => (
  <IconWrapper {...props}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71.79-1.81.2-2.55L4.5 16.5z" />
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-3.05 11a22.35 22.35 0 0 1-3.95 2L12 15z" />
  </IconWrapper>
);


// --- src/data/skills.js ---

const activeSkills = [
  { name: "Python", category: "Programming", icon: "Code2" },
  { name: "C", category: "Programming", icon: "Cpu" },
  { name: "C++", category: "Programming", icon: "Terminal" },
  { name: "HTML", category: "Web Technology", icon: "Layout" },
  { name: "SQL", category: "Database", icon: "Database" },
  { name: "Problem Solving", category: "Core Skill", icon: "BrainCircuit" },
  { name: "Canva", category: "Design Tool", icon: "Palette" },
  { name: "VS Code", category: "Development Tool", icon: "FileCode" }
];

const exploringSkills = [
  { name: "Machine Learning", description: "Predictive modeling & pattern analysis", icon: "Sparkles" },
  { name: "AI Fundamentals", description: "Core concepts of artificial intelligence", icon: "Bot" },
  { name: "Web Development", description: "Responsive & modern frontend interfaces", icon: "Globe" },
  { name: "Deep Learning", description: "Neural networks & computer vision", icon: "Network" },
  { name: "Data Analysis", description: "Extracting insights from complex datasets", icon: "BarChart3" },
  { name: "Data Handling", description: "Structured data pipelines & SQL/Excel workflows", icon: "Table" }
];


// --- src/data/projects.js ---

const projects = [
  {
    id: "buswise-ai",
    title: "BusWise AI",
    category: "AI / ML Concept",
    description: "An AI/ML-based college bus occupancy and crowd prediction concept designed to optimize campus transportation, track passenger volume, and reduce waiting times.",
    technologies: ["Python", "Machine Learning", "AI Concept", "Data Analysis"],
    githubUrl: null,
    demoUrl: null,
    isConcept: true
  },
  {
    id: "ai-smart-blind-crossing",
    title: "AI Smart Blind Crossing",
    category: "Computer Vision Safety Concept",
    description: "An AI-assisted road-crossing safety concept designed to help visually impaired pedestrians detect vehicles, assess traffic signals, and determine optimal crossing conditions safely.",
    technologies: ["Computer Vision", "AI Fundamentals", "Python", "Problem Solving"],
    githubUrl: null,
    demoUrl: null,
    isConcept: true
  },
  {
    id: "dental-clinic-data-management",
    title: "Dental Clinic Data Management",
    category: "Database System",
    description: "A comprehensive database management solution using Excel, MySQL, and Python to handle patient records, doctor allocations, appointment scheduling, treatments, billing, and report generation.",
    technologies: ["Python", "MySQL", "SQL", "Excel", "Data Handling"],
    githubUrl: null,
    demoUrl: null,
    isConcept: false
  },
  {
    id: "elevator-component-lifecycle",
    title: "Elevator Component Lifecycle Management",
    category: "Sustainable Tech Platform",
    description: "A sustainable circular-economy platform concept created to track, manage, and optimize the lifecycle, maintenance schedules, and recycling paths of industrial elevator components.",
    technologies: ["Web Development", "Problem Solving", "Circular Economy Concept", "Data Analysis"],
    githubUrl: null,
    demoUrl: null,
    isConcept: true
  }
];


// --- src/components/Navbar.jsx ---




function Navbar({ activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" className="nav-brand" onClick={(e) => handleNavClick(e, '#home')}>
          <Code2 size={22} style={{ color: 'var(--accent-color)' }} />
          <span>Atin Yash</span>
          <span className="brand-dot"></span>
        </a>

        <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`nav-link ${activeSection === link.name.toLowerCase() ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}


// --- src/components/CodeWindow.jsx ---




function CodeWindow() {
  return (
    <div className="code-window">
      <div className="code-header">
        <div className="code-dots">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
        </div>
        <div className="code-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Terminal size={14} /> developer.js
        </div>
        <div style={{ width: '40px' }}></div>
      </div>

      <div className="code-body">
        <div>
          <span className="code-keyword">const</span> <span className="code-variable">developer</span> = &#123;
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">name</span>: <span className="code-string">"Atin Yash"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">role</span>: <span className="code-string">"CSE Student"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">college</span>: <span className="code-string">"SRMIST, Ramapuram"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">year</span>: <span className="code-number">2</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">tagline</span>: <span className="code-string">"Turning 'What if?' into 'Let's build it.'"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">status</span>: <span className="code-string">"Building & Exploring"</span>,
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          <span className="code-property">interests</span>: [
        </div>
        <div style={{ paddingLeft: '2.5rem' }}>
          <span className="code-string">"AI & ML"</span>, <span className="code-string">"Software Engineering"</span>, <span className="code-string">"Web Development"</span>
        </div>
        <div style={{ paddingLeft: '1.25rem' }}>
          ]
        </div>
        <div>&#125;;</div>
        <div style={{ marginTop: '0.5rem' }}>
          <span className="code-comment">// Ready to solve real-world problems</span>
        </div>
      </div>
    </div>
  );
}


// --- src/components/Hero.jsx ---





function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const elem = document.querySelector(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-greeting">
            <Sparkles size={16} />
            <span>Developer & AI Enthusiast</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span style={{ color: 'var(--accent-color)' }}>Atin Yash</span>.
          </h1>

          <div className="hero-subtitle">
            Computer Science Engineering Student
          </div>

          <div className="hero-tagline">
            “Turning “What if?” into “Let’s build it.””
          </div>

          <p className="hero-description">
            CSE student exploring AI, software development, problem-solving, and creative technology. 
            Passionate about turning rough ideas into functional, real-world solutions.
          </p>

          <div className="hero-ctas">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => handleScrollTo(e, '#projects')}
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => handleScrollTo(e, '#contact')}
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}


// --- src/components/About.jsx ---




function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Compass size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">Driven by Curiosity & Code</h2>
          <p className="section-subtitle">
            Exploring the space where technology, creativity, and real-world problem-solving meet.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Biography */}
          <div className="about-bio">
            <p>
              I’m <strong>Atin Yash</strong> — a CSE core student who likes turning “What if?” into “Let’s build it.”
            </p>
            <p>
              Currently pursuing my <strong>2nd year of B.Tech in Computer Science and Engineering</strong> at 
              <strong> SRMIST, Ramapuram</strong>, I’m exploring the space where technology, creativity, and problem-solving meet.
            </p>
            <p>
              I enjoy experimenting with AI, building projects, breaking down complex ideas, and finding unconventional ways 
              to solve real-world problems. From a rough idea on paper to something that actually works, the building process is what excites me most.
            </p>
            <p>
              I’m still learning, still experimenting, and still asking <em>“Can this be done better?”</em>
            </p>
            <p style={{ fontWeight: 600, color: 'var(--accent-color)' }}>
              Currently building skills. Constantly building ideas.
            </p>
          </div>

          {/* Right Column: Education & Focus Cards */}
          <div className="about-cards-column">
            {/* Education Card */}
            <div className="info-card">
              <div className="info-card-header">
                <GraduationsCap size={22} className="info-card-icon" />
                <h3 className="info-card-title">Education</h3>
              </div>
              <div className="education-degree">B.Tech — Computer Science and Engineering</div>
              <div className="education-institution">
                SRM Institute of Science and Technology (SRMIST), Ramapuram
              </div>
              <span className="education-badge">2nd Year Student</span>
            </div>

            {/* Current Focus Card */}
            <div className="info-card">
              <div className="info-card-header">
                <Target size={22} className="info-card-icon" />
                <h3 className="info-card-title">Current Focus Areas</h3>
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                Active domains of study and practical project building:
              </p>
              <div className="focus-pills">
                <span className="focus-pill">AI & ML</span>
                <span className="focus-pill">Software Development</span>
                <span className="focus-pill">Web Development</span>
                <span className="focus-pill">Data & Problem Solving</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// --- src/components/Skills.jsx ---





function Skills() {
  const iconMap = {
    Code2: Code2,
    Cpu: Cpu,
    Terminal: Terminal,
    Layout: Layout,
    Database: Database,
    BrainCircuit: BrainCircuit,
    Palette: Palette,
    FileCode: FileCode,
    Sparkles: Sparkles,
    Bot: Bot,
    Globe: Globe,
    Network: Network,
    BarChart3: BarChart3,
    Table: Table
  };

  const renderIcon = (iconName) => {
    const IconComp = iconMap[iconName] || Code2;
    return <IconComp size={20} />;
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Code2 size={14} />
            <span>Skills & Interests</span>
          </div>
          <h2 className="section-title">Technical Toolset & Explorations</h2>
          <p className="section-subtitle">
            A snapshot of languages, tools, and computer science concepts I work with and am currently mastering.
          </p>
        </div>

        {/* Active Skills Block */}
        <div className="skills-block">
          <h3 className="skills-block-title">
            <Code2 size={22} style={{ color: 'var(--accent-color)' }} />
            Active Skills
          </h3>

          <div className="active-skills-grid">
            {activeSkills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-icon-wrapper">
                  {renderIcon(skill.icon)}
                </div>
                <div>
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-category">{skill.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Exploring Block */}
        <div className="skills-block" style={{ marginBottom: 0 }}>
          <h3 className="skills-block-title">
            <Rocket size={22} style={{ color: 'var(--accent-color)' }} />
            Currently Exploring
          </h3>

          <div className="exploring-grid">
            {exploringSkills.map((item) => (
              <div key={item.name} className="exploring-card">
                <div className="exploring-card-header">
                  <div className="exploring-icon">
                    {renderIcon(item.icon)}
                  </div>
                  <div className="exploring-title">{item.name}</div>
                </div>
                <p className="exploring-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// --- src/components/ProjectCard.jsx ---




function ProjectCard({ project }) {
  const { title, category, description, technologies, githubUrl, demoUrl } = project;

  return (
    <div className="project-card">
      <div>
        <div className="project-header">
          <h3 className="project-title">{title}</h3>
          <span className="project-badge">
            {category}
          </span>
        </div>

        <p className="project-description">{description}</p>

        <div className="project-tech-stack">
          {technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="project-actions">
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <Github size={16} />
            GitHub
          </a>
        ) : (
          <button
            disabled
            className="btn btn-disabled"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
            title="GitHub repository link coming soon"
          >
            <Github size={16} />
            Code Placeholder
          </button>
        )}

        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        ) : (
          <button
            disabled
            className="btn btn-disabled"
            style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}
            title="Demo link coming soon"
          >
            <ExternalLink size={16} />
            Demo Placeholder
          </button>
        )}
      </div>
    </div>
  );
}


// --- src/components/Projects.jsx ---






function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Featured Work</span>
          </div>
          <h2 className="section-title">Projects & Systems Concepts</h2>
          <p className="section-subtitle">
            A showcase of practical database applications, AI/ML concepts, and software engineering ideas I'm building.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}


// --- src/components/Contact.jsx ---




function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Let's Build Something.</h2>
          <p className="section-subtitle">
            Have an idea, project, or problem worth solving? Let’s connect and explore what we can build.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Links */}
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
              Direct Channels
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Feel free to reach out via email or connect with me on GitHub and LinkedIn.
            </p>

            <div className="contact-info-list">
              <a href="mailto:hatinyash@gmail.com" className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">hatinyash@gmail.com</div>
                </div>
              </a>

              <a
                href="https://github.com/Atinyashgh"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon-wrapper">
                  <Github size={22} />
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">github.com/Atinyashgh</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/atin-yash-aa03b6392/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-icon-wrapper">
                  <Linkedin size={22} />
                </div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">atin-yash-aa03b6392</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Send a Message
            </h3>

            {submitted && (
              <div className="form-toast">
                <CheckCircle2 size={20} />
                <span>Thanks! Backend integration coming soon.</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Alex Johnson"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Your Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. alex@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Tell me about your idea or project..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


// --- src/components/Footer.jsx ---




function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-copy">
          © 2026 <strong>Atin Yash</strong>. All rights reserved. CSE Student & Developer.
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/Atinyashgh"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title="GitHub"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/atin-yash-aa03b6392/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title="LinkedIn"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="mailto:hatinyash@gmail.com"
            className="social-link"
            title="Email Atin Yash"
            aria-label="Send Email"
          >
            <Mail size={20} />
          </a>

          <button
            onClick={scrollToTop}
            className="social-link"
            title="Back to top"
            aria-label="Scroll back to top"
            style={{ marginLeft: '1rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '1rem' }}
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}


// --- src/App.jsx ---










function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-app">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}


// --- src/main.jsx ---





const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
