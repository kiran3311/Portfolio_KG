import { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Code,
  Database,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Home,
  Phone,
  User,
  Layers,
  Briefcase,
  Contact,
  Server,
  Shield,
  TestTube,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const current = sectionIds.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.18 }
    );

    const nodes = document.querySelectorAll('.reveal');
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = 'https://drive.google.com/file/d/1fZ_lPd_UxQIqG31SFieeMswHo1yH2ex1/view?usp=sharing';
    link.download = 'Kiran_Gangurde_Resume.pdf';
    link.click();
  };

  const skillIcons: Record<string, LucideIcon> = {
    JavaScript: Code,
    TypeScript: Code,
    SQL: Database,
    Java: Code,
    HTML5: Code,
    CSS3: Code,
    'React.js': Code,
    'Next.js': Code,
    Bootstrap: Code,
    'Tailwind CSS': Code,
    'Material UI': Code,
    DevExtreme: Code,
    jQuery: Code,
    'Node.js': Server,
    'Express.js': Server,
    '.NET Core Web API': Server,
    'Sequelize ORM': Server,
    'MS SQL Server': Database,
    'Oracle Database': Database,
    MongoDB: Database,
    'Firebase Firestore': Database,
    JWT: Shield,
    RBAC: Shield,
    'API Security': Shield,
    Encryption: Shield,
    Postman: Wrench,
    PM2: Wrench,
    'IIS Server': Wrench,
    Firebase: Wrench,
    'Burp Suite': Wrench,
    Nmap: Wrench,
    Jira: Wrench,
    Agile: TestTube,
    Scrum: TestTube,
    'Test-Driven Development (TDD)': TestTube,
    'Secure SDLC': TestTube,
    Git: Github,
    GitHub: Github,
    'Branching & Merge Workflows': Github,
  };

  const skillLogoMap: Record<string, string> = {
    JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    Bootstrap: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
    'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    'Material UI': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg',
    DevExtreme: 'https://cdn.simpleicons.org/devexpress/0EA5E9',
    jQuery: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg',
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    '.NET Core Web API': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg',
    'Sequelize ORM': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sequelize/sequelize-original.svg',
    'MS SQL Server':
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
    'Oracle Database': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg',
    MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    'Firebase Firestore': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
    JWT: 'https://cdn.simpleicons.org/jsonwebtokens/FFFFFF',
    Postman: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
    Firebase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
    Jira: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg',
    Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    GitHub: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    IIS: 'https://cdn.simpleicons.org/microsoft/7FBA00',
    'IIS Server': 'https://cdn.simpleicons.org/microsoft/7FBA00',
  };

  const renderSkillBadge = (skill: string, index: number) => {
    const Icon = skillIcons[skill] ?? Code;
    const logo = skillLogoMap[skill];
    return (
      <span key={index} className="px-3 py-1 bg-emerald-600/20 rounded-full text-sm inline-flex items-center gap-1.5">
        {logo ? (
          <img src={logo} alt={`${skill} logo`} className="w-3.5 h-3.5 object-contain" loading="lazy" />
        ) : (
          <Icon size={14} className="text-emerald-300" />
        )}
        {skill}
      </span>
    );
  };

  const renderTechBadge = (tech: string, index: number) => {
    const Icon = skillIcons[tech] ?? Code;
    const logo = skillLogoMap[tech];
    return (
      <span
        key={index}
        className="px-3 py-1 bg-gradient-to-r from-emerald-600/30 to-green-600/30 rounded-full text-sm font-medium inline-flex items-center gap-1.5"
      >
        {logo ? (
          <img src={logo} alt={`${tech} logo`} className="w-3.5 h-3.5 object-contain" loading="lazy" />
        ) : (
          <Icon size={14} className="text-emerald-200" />
        )}
        {tech}
      </span>
    );
  };

  return (
    <>
      <style>{`
        @keyframes spinPulse {
          0% { transform: rotate(0deg) scale(1); opacity: 0.85; }
          50% { transform: rotate(180deg) scale(1.08); opacity: 1; }
          100% { transform: rotate(360deg) scale(1); opacity: 0.85; }
        }
        @keyframes floatArrow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(9px); }
        }
        .loader-ring { animation: spinPulse 1.2s linear infinite; }
        .arrow-float { animation: floatArrow 1.8s ease-in-out infinite; }
        .reveal {
          opacity: 0;
          transform: translateY(24px) scale(0.985);
          transition: opacity 700ms ease, transform 700ms ease;
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      `}</style>

      {isLoading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950">
          <div className="loader-ring w-16 h-16 rounded-full border-4 border-emerald-500 border-t-transparent" />
          <p className="mt-4 text-emerald-300 tracking-wide">Loading Portfolio...</p>
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white">
        <nav
          className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="text-lg md:text-xl font-bold bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent leading-none">
                Kiran Gangurde
              </div>
              <div className="hidden md:flex space-x-8">
                {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize transition-colors ${
                      activeSection === item ? 'text-emerald-400' : 'hover:text-emerald-300'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <nav className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md border border-emerald-500/30 rounded-full px-2 py-1 shadow-lg">
          <div className="flex items-center gap-1">
            {[
              { id: 'home', icon: Home },
              { id: 'about', icon: User },
              { id: 'skills', icon: Layers },
              { id: 'projects', icon: Code },
              { id: 'experience', icon: Briefcase },
              { id: 'contact', icon: Contact },
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`p-2.5 rounded-full transition-colors ${
                  activeSection === id ? 'bg-emerald-500 text-black' : 'text-emerald-300'
                }`}
                aria-label={id}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </nav>

        <section
          id="home"
          className="scroll-mt-24 min-h-screen pt-20 md:pt-0 flex items-center justify-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/30 to-green-900/20" />
          <div className="relative z-10 text-center max-w-4xl mx-auto px-4 reveal reveal-visible">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 p-1 shadow-[0_0_30px_rgba(16,185,129,0.35)]">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl font-bold text-white">
                  KG
                </div>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-300 bg-clip-text text-transparent">
              Kiran Gangurde
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">Full Stack Software Developer</p>
            <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Full Stack Software Developer with 3+ years of experience designing, developing, and deploying
              scalable enterprise and fintech web applications using React.js, Next.js, Node.js, and .NET Core.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                onClick={downloadResume}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              >
                <Download size={20} />
                Download Resume
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center gap-2 border border-emerald-400 hover:bg-emerald-400 hover:text-black px-6 py-3 rounded-full font-semibold transition-all duration-300"
              >
                <Mail size={20} />
                Get In Touch
              </button>
            </div>
            <div className="arrow-float">
              <ChevronDown size={32} className="mx-auto text-emerald-400" />
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 py-20 bg-black/20">
          <div className="max-w-6xl mx-auto px-4 reveal">
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">
              Professional Summary
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-r from-emerald-500 to-green-500 p-1 mb-8">
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-8xl font-bold text-white">
                    KG
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  Full Stack Software Developer with 3+ years of experience designing, developing, and deploying
                  scalable enterprise and fintech web applications using React.js, Next.js, Node.js, and .NET Core.
                  Strong expertise in RESTful API development, JWT authentication, role-based access control (RBAC),
                  SQL optimization, and secure coding practices.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Proven track record of improving application performance by up to 35% through database indexing,
                  query optimization, and backend tuning. Experienced in Agile/Scrum environments delivering
                  production-ready, high-performance solutions.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Expertise in Full Stack Development, RESTful API Design, Microservices Architecture, JWT
                  Authentication, RBAC, SQL Optimization, Performance Tuning, Secure Coding, and Agile/Scrum delivery.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="text-center p-4 bg-gradient-to-r from-emerald-600/10 to-green-600/10 rounded-lg border border-emerald-500/20">
                    <div className="text-2xl font-bold text-emerald-400">3+</div>
                    <div className="text-sm text-gray-300">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-emerald-600/10 to-green-600/10 rounded-lg border border-emerald-500/20">
                    <div className="text-2xl font-bold text-emerald-400">35%</div>
                    <div className="text-sm text-gray-300">Performance Gains</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 py-20">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent reveal">
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex items-center mb-4">
                  <Code className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['JavaScript', 'TypeScript', 'SQL', 'Java', 'HTML5', 'CSS3'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex items-center mb-4">
                  <Code className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Frontend</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'DevExtreme', 'jQuery'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex items-center mb-4">
                  <Server className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Backend</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express.js', '.NET Core Web API', 'Sequelize ORM'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex items-center mb-4">
                  <Database className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Databases</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['MS SQL Server', 'Oracle Database', 'MongoDB', 'Firebase Firestore'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex items-center mb-4">
                  <Shield className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Auth & Security</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['JWT', 'RBAC', 'API Security', 'Encryption'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex items-center mb-4">
                  <Wrench className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Tools & Platforms</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Postman', 'PM2', 'IIS Server', 'Firebase', 'Burp Suite', 'Nmap', 'Jira'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20 md:col-span-2 lg:col-span-1">
                <div className="flex items-center mb-4">
                  <TestTube className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Methodologies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Agile', 'Scrum', 'Test-Driven Development (TDD)', 'Secure SDLC'].map(renderSkillBadge)}
                </div>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20 md:col-span-2 lg:col-span-2">
                <div className="flex items-center mb-4">
                  <Github className="text-emerald-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold">Version Control</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Git', 'GitHub', 'Branching & Merge Workflows'].map(renderSkillBadge)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 py-20 bg-black/20">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent reveal">
              Key Projects
            </h2>
            <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4 text-emerald-300">
                  Enterprise HRMS & Task Management System
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Next.js', 'TypeScript', 'Node.js', 'Sequelize', 'Oracle Database', 'Tailwind CSS'].map(renderTechBadge)}
                </div>
                <ul className="grid md:grid-cols-2 gap-2">
                  {[
                    'Developed enterprise HRMS platform used by 200+ employees',
                    'Built task assignment, tracking, and real-time status update modules',
                    'Implemented leave management workflows with multi-level approval system',
                    'Designed JWT-based authentication and role-based access control',
                    'Optimized backend queries reducing API response time by 30%',
                    'Developed dashboards for performance analytics and reporting',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4 text-emerald-300">REST API - CTS Mobile Banking Application</h3>
                <div className="flex flex-wrap gap-2 mb-4">{['Node.js', 'Express.js', 'MS SQL Server'].map(renderTechBadge)}</div>
                <ul className="grid md:grid-cols-2 gap-2">
                  {[
                    'Designed and developed secure REST APIs for cheque truncation workflows',
                    'Implemented batch processing modules with advanced validation and error handling',
                    'Integrated cheque image processing utilities compliant with NPCI guidelines',
                    'Applied encryption standards to protect financial transactions',
                    'Strengthened API security and data protection mechanisms',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4 text-emerald-300">Banking Dashboard & MIS Reporting System</h3>
                <div className="flex flex-wrap gap-2 mb-4">{['React.js', 'Node.js', 'Express.js'].map(renderTechBadge)}</div>
                <ul className="grid md:grid-cols-2 gap-2">
                  {[
                    'Built real-time dashboards monitoring 5,000+ daily banking transactions',
                    'Implemented advanced filtering, search, and export features for MIS reporting',
                    'Developed request tracking modules (Accepted, Rejected, Pending, Error)',
                    'Improved operational visibility for internal banking teams',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4 text-emerald-300">
                  Enterprise CRM System (Admin, Finance, Asset & IOM Modules)
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">{['React.js', 'DevExtreme', '.NET Core Web API', 'MS SQL Server', 'IIS'].map(renderTechBadge)}</div>
                <ul className="grid md:grid-cols-2 gap-2">
                  {[
                    'Designed and developed end-to-end CRM platform centralizing multiple business operations',
                    'Built Admin module with role-based access and configuration management',
                    'Developed Finance module for invoices, payments, and financial reporting',
                    'Implemented Asset lifecycle tracking and management system',
                    'Integrated frontend and backend APIs ensuring secure data exchange',
                    'Deployed application on IIS Server with performance monitoring',
                    'Improved operational efficiency by 25% through centralized automation',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 py-20">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent reveal">
              Professional Experience
            </h2>
            <div className="space-y-8">
              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-emerald-300">Software Developer</h3>
                    <p className="text-xl text-gray-300">Plexitech Pvt Ltd</p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <div className="flex items-center justify-end text-gray-400 mb-1">
                      <Calendar size={16} className="mr-2" />
                      Oct 2025 - Present
                    </div>
                    <div className="flex items-center justify-end text-gray-400">
                      <MapPin size={16} className="mr-2" />
                      India
                    </div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {[
                    'Developed scalable and responsive enterprise web applications using React.js and complex reusable UI components',
                    'Designed and integrated RESTful APIs using Node.js and .NET Core Web API',
                    'Optimized MS SQL Server databases, stored procedures, and indexing strategies, improving system performance by 25%',
                    'Implemented secure authentication and role-based authorization mechanisms',
                    'Collaborated with cross-functional teams to deliver production-ready software in Agile sprints',
                    'Improved frontend-backend communication efficiency through API response tuning',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-emerald-300">Software Developer</h3>
                    <p className="text-xl text-gray-300">Adroit Corporate Services</p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <div className="flex items-center justify-end text-gray-400 mb-1">
                      <Calendar size={16} className="mr-2" />
                      Oct 2023 - Sep 2025
                    </div>
                    <div className="flex items-center justify-end text-gray-400">
                      <MapPin size={16} className="mr-2" />
                      Mumbai
                    </div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {[
                    'Designed and developed full-stack applications using React.js, Next.js, Node.js, and Express.js',
                    'Built secure REST APIs with JWT-based authentication and RBAC',
                    'Reduced API response time by 30-35% through SQL query optimization and indexing',
                    'Conducted security testing and mitigated vulnerabilities including XSS and SQL Injection',
                    'Developed scalable database schemas and improved system reliability',
                    'Deployed and maintained applications on IIS and PM2 servers',
                    'Delivered fintech and enterprise solutions used by 200+ internal users',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-8 backdrop-blur-sm border border-emerald-500/20">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-emerald-300">Frontend Developer</h3>
                    <p className="text-xl text-gray-300">Maxis Software</p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <div className="flex items-center justify-end text-gray-400 mb-1">
                      <Calendar size={16} className="mr-2" />
                      May 2022 - Aug 2023
                    </div>
                    <div className="flex items-center justify-end text-gray-400">
                      <MapPin size={16} className="mr-2" />
                      Mumbai
                    </div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {[
                    'Converted UI/UX wireframes into responsive web applications using React.js',
                    'Developed reusable modular components reducing development time by 20%',
                    'Integrated frontend applications with backend APIs',
                    'Implemented Bootstrap and Material UI for consistent design systems',
                  ].map((item, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className="text-emerald-400 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                  <h3 className="text-xl font-bold text-emerald-300">Associate - WNS Global Services</h3>
                  <p className="text-gray-400 mt-2">Nov 2019 - Apr 2022</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                  <h3 className="text-xl font-bold text-emerald-300">QA Engineer - Narkhede Switchgear</h3>
                  <p className="text-gray-400 mt-2">Aug 2018 - Oct 2019</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-20 bg-black/20 pb-28 md:pb-20">
          <div className="max-w-4xl mx-auto px-4 text-center reveal">
            <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              I&apos;m available for full-time, contract, and remote roles in enterprise and fintech projects.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <Mail className="text-emerald-400 mx-auto mb-4" size={32} />
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-gray-300">kirangangurde863@gmail.com</p>
              </div>

              <div className="bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <Phone className="text-emerald-400 mx-auto mb-4" size={32} />
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-gray-300">+91 8007426473</p>
              </div>

              <div className="bg-gradient-to-br from-emerald-600/10 to-green-600/10 rounded-xl p-6 backdrop-blur-sm border border-emerald-500/20">
                <MapPin className="text-emerald-400 mx-auto mb-4" size={32} />
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-gray-300">Pune | Mumbai | Nashik</p>
              </div>
            </div>

            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com/kiran3311"
                className="bg-gradient-to-r from-emerald-600 to-green-600 p-3 rounded-full hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/kiran-gangurde-99268b264/"
                className="bg-gradient-to-r from-emerald-600 to-green-600 p-3 rounded-full hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://www.instagram.com/kiran__1726/"
                className="bg-gradient-to-r from-emerald-600 to-green-600 p-3 rounded-full hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-110"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </section>

        <footer className="py-8 text-center text-gray-400">
          <p>&copy; 2026 Kiran Gangurde. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default Portfolio;
