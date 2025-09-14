import  { useState, useEffect } from 'react';
import { Download, Mail, Phone, MapPin, Github, Linkedin, Code, Database, TestTube, Server, ChevronDown, Calendar, Instagram  } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId :any) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
   // link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Kiran Gangurde Resume - Download would be implemented with actual PDF file');
    link.href = "https://drive.google.com/file/d/1XWzLSoGBLrroyUi9ZvzUOxSETp6lKOzZ/view?usp=drive_link"
    link.download = 'Kiran_Gangurde_Resume.pdf';
    link.click();
  };

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Kiran Gangurde
            </div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-colors ${activeSection === item ? 'text-purple-400' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-800/20 to-pink-800/20"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-1">
              <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-purple-600 flex items-center justify-center text-4xl font-bold text-white">
                  KG
                </div>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Kiran Gangurde
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Full-Stack Software Developer
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Experienced Full-Stack Developer with 3+ years in software development, testing, and system implementation. 
            Proficient in modern web technologies and passionate about creating scalable solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button 
              onClick={downloadResume}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <Download size={20} />
              Download Resume
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-2 border border-purple-400 hover:bg-purple-400 hover:text-black px-6 py-3 rounded-full font-semibold transition-all duration-300"
            >
              <Mail size={20} />
              Get In Touch
            </button>
          </div>
          <div className="animate-bounce">
            <ChevronDown size={32} className="mx-auto text-purple-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black/20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-1 mb-8">
                <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-purple-400 via-pink-400 to-purple-600 flex items-center justify-center text-8xl font-bold text-white">
                    KG
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am a passionate Full-Stack Software Developer with over 3 years of experience in building 
                scalable web applications and robust backend systems. My journey began with a mechanical engineering 
                background, which gave me a unique problem-solving perspective that I bring to software development.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                I specialize in modern web technologies including React.js, Next.js, Node.js, and various database 
                management systems. I have extensive experience in both development and quality assurance, ensuring 
                that every project I work on meets the highest standards of performance and security.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">3+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">10+</div>
                  <div className="text-sm text-gray-400">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <div className="flex items-center mb-4">
                <Code className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Material-UI', 'Hero UI'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-600/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <div className="flex items-center mb-4">
                <Server className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express.js', 'REST API', 'Sequelize ORM', 'Core Java'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-600/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <div className="flex items-center mb-4">
                <Database className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Database</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Oracle Database', 'MS SQL Server', 'MongoDB'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-600/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <div className="flex items-center mb-4">
                <TestTube className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Testing</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Manual Testing', 'Automation Testing', 'API Testing', 'Security Testing', 'Selenium'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-600/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20 md:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-4">
                <Code className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Tools & Platforms</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Git', 'GitHub', 'Jira', 'VS Code', 'Postman', 'Burp Suite', 'Nmap', 'PM2', 'IIS Server'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-600/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-black/20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Key Projects
          </h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-8 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-purple-300">Task Management and HRMS System</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Next.js', 'TypeScript', 'Node.js', 'Oracle', 'Tailwind'].map((tech, techIndex) => (
                  <span key={techIndex} className="px-3 py-1 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">Comprehensive Human Resource Management System with integrated task management capabilities for organizational workflow optimization.</p>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-300 mb-3">Key Features:</h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Task assignment and tracking with real-time updates
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Leave management with approval workflows
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Team progress analysis dashboard
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Role-based access control and authentication
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-8 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-purple-300">REST API for CTS Mobile Application</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Node.js', 'Express.js', 'MS SQL Server'].map((tech, techIndex) => (
                  <span key={techIndex} className="px-3 py-1 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">Robust REST API infrastructure for Cheque Truncation System (CTS) mobile application serving banking operations.</p>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-300 mb-3">Key Features:</h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Cheque scanning utility with image processing
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Secure batch upload services
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    NPCI guidelines compliance
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Security protocols and data encryption
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-8 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-purple-300">Dashboard and MIS Reporting System</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {['React.js', 'Node.js', 'Bootstrap'].map((tech, techIndex) => (
                  <span key={techIndex} className="px-3 py-1 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">Comprehensive dashboard and Management Information System (MIS) for real-time monitoring and reporting of banking operations.</p>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-300 mb-3">Key Features:</h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Interactive visualization dashboards
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Real-time transaction monitoring
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Comprehensive reporting with filters
                  </li>
                  <li className="text-gray-300 text-sm flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Advanced search functionality
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-8 backdrop-blur-sm border border-purple-500/20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-purple-300">Software Developer</h3>
                  <p className="text-xl text-gray-300">Adroit Corporate Services</p>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Calendar size={16} className="mr-2" />
                    Oct 2023 - Present
                  </div>
                  <div className="flex items-center text-gray-400">
                    <MapPin size={16} className="mr-2" />
                    Mumbai
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-300 mb-3">Key Responsibilities:</h4>
                <ul className="space-y-2">
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Designed and developed end-to-end web applications using React.js, Next.js and Node.js
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Built responsive and accessible UI with Tailwind CSS and Material UI
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Conducted comprehensive testing including manual, automation, and security testing
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Designed and developed REST APIs with proper authentication
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Enhanced performance by optimizing SQL queries and database design
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-8 backdrop-blur-sm border border-purple-500/20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-purple-300">Front end Developer</h3>
                  <p className="text-xl text-gray-300">Maxis Software</p>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Calendar size={16} className="mr-2" />
                    May 2022 - Sep 2023
                  </div>
                  <div className="flex items-center text-gray-400">
                    <MapPin size={16} className="mr-2" />
                    Mumbai
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-300 mb-3">Key Responsibilities:</h4>
                <ul className="space-y-2">
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Transformed wireframe designs into fully functional web applications
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Developed responsive interfaces using HTML5, CSS3, JavaScript, and jQuery
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Implemented modern UI frameworks including Bootstrap and Material-UI
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Integrated React.js for efficient client-side API consumption
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-8 backdrop-blur-sm border border-purple-500/20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-purple-300">Associate</h3>
                  <p className="text-xl text-gray-300">WNS Global Services</p>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <div className="flex items-center text-gray-400 mb-1">
                    <Calendar size={16} className="mr-2" />
                    Nov 2019 - May 2022
                  </div>
                  <div className="flex items-center text-gray-400">
                    <MapPin size={16} className="mr-2" />
                    Mumbai
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-purple-300 mb-3">Key Responsibilities:</h4>
                <ul className="space-y-2">
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Maintained quality assurance processes and customer service standards
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Resolved complex customer queries and technical issues
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    Conducted usability testing and implemented bug fixes
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            I'm always interested in new opportunities and exciting projects. Let's connect!
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <Mail className="text-purple-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-300">kirangangurde863@gmail.com</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <Phone className="text-purple-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-gray-300">+91 8007426473</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20">
              <MapPin className="text-purple-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-gray-300">Mumbai, India</p>
            </div>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="https://github.com/kiran3311" className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-110">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/kiran-gangurde-99268b264/" className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-110">
              <Linkedin size={24} />
            </a>
             <a href="https://www.instagram.com/kiran__1726/" className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-110">
              <Instagram size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400">
        <p>&copy; 2025 Kiran Gangurde. All rights reserved.</p>
      </footer>
    </div>
    </>
  );
};

export default Portfolio;