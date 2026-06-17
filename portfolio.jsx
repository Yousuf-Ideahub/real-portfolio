import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: 'Seminar Hall Booking System',
      description: 'Full-stack web application for college seminar hall reservations with period-based booking, conflict detection, and approval workflows.',
      tech: ['Python Flask', 'MySQL', 'HTML/CSS', 'JavaScript'],
      highlights: ['Dual portal (Staff & Admin)', 'Real-time conflict detection', 'Approval workflow system'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Car Parking Ticket Booking',
      description: 'Ticket booking system for cricket stadium parking with intuitive UI and efficient database management.',
      tech: ['Python', 'SQL', 'HTML/CSS', 'JavaScript'],
      highlights: ['User-friendly interface', 'Real-time availability', 'Ticket generation'],
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  const skills = [
    {
      category: 'Programming',
      items: ['Python', 'JavaScript', 'SQL'],
      icon: '💻'
    },
    {
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'Responsive Design'],
      icon: '🎨'
    },
    {
      category: 'Backend',
      items: ['Flask', 'MySQL', 'REST APIs'],
      icon: '⚙️'
    },
    {
      category: 'Tools',
      items: ['VS Code', 'GitHub', 'Git'],
      icon: '🛠️'
    }
  ];

  const achievements = [
    {
      title: '1st Prize - Bot Creation from Prompt',
      category: 'Python Programming',
      year: '2024'
    },
    {
      title: '1st Prize - Bug Fixing Challenge',
      category: 'Python Debugging',
      year: '2024'
    },
    {
      title: 'Python for Data Science',
      category: 'NPTEL Certification',
      year: '2024'
    },
    {
      title: 'Web Development Fundamentals',
      category: 'Simplilearn Certifications',
      year: '2024'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white min-h-screen overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Yousuf
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Projects', 'Skills', 'Achievements'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 border-t border-slate-700 py-4 px-4 space-y-2">
            {['Home', 'About', 'Projects', 'Skills', 'Achievements'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-2 text-gray-300 hover:text-cyan-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <div className="space-y-2">
              <p className="text-cyan-400 text-lg font-semibold animate-pulse">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Muhammad <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">Yousuf A</span>
              </h1>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
              Pre-Final Year IT student @ SPCET with a passion for building <span className="text-cyan-300 font-semibold">full-stack web solutions</span>. Specialized in problem-solving, debugging, and creating responsive applications.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
                View My Work
              </a>
              <a href="#contact" className="px-8 py-3 border-2 border-cyan-400 rounded-lg font-semibold hover:bg-cyan-400/10 transition-all duration-300">
                Get In Touch
              </a>
            </div>
            <div className="flex gap-6 pt-4">
              <a href="https://github.com" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Github size={28} />
              </a>
              <a href="https://linkedin.com" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Linkedin size={28} />
              </a>
              <a href="mailto:yousufat5@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Mail size={28} />
              </a>
            </div>
          </div>

          {/* Profile Image Area */}
          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl opacity-20 blur-3xl"></div>
            <div className="relative w-80 h-80 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl p-1 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-900 rounded-xl flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-6xl mb-4">💻</div>
                  <p className="text-lg font-semibold">Full-Stack Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-cyan-400" size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 backdrop-blur">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a <span className="text-cyan-300 font-semibold">pre-final year BTech IT student</span> at St Peter's College of Engineering and Technology, Chennai, with a strong academic record (CGPA: 8.28).
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                My journey in tech has been driven by a love for <span className="text-purple-300 font-semibold">problem-solving</span> and <span className="text-purple-300 font-semibold">building practical solutions</span>. I've developed a strong foundation in full-stack development, with expertise in both frontend and backend technologies.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm currently seeking <span className="text-cyan-300 font-semibold">internship opportunities</span> where I can apply my technical skills, collaborate with experienced developers, and contribute to impactful projects.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500 transition-colors">
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">📚 Education</h3>
                <p className="text-gray-300">BTech Information Technology (Pre-Final Year)</p>
                <p className="text-gray-400 text-sm">St Peter's College of Engineering & Technology</p>
                <p className="text-cyan-400 font-semibold mt-2">CGPA: 8.28</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition-colors">
                <h3 className="text-xl font-semibold text-purple-400 mb-2">📍 Location</h3>
                <p className="text-gray-300">Chennai, Tamil Nadu, India</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-pink-500 transition-colors">
                <h3 className="text-xl font-semibold text-pink-400 mb-2">🎯 Focus</h3>
                <p className="text-gray-300">Full-Stack Web Development & Problem Solving</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-slate-800/30 border border-slate-700 rounded-lg overflow-hidden hover:border-cyan-500 transition-all duration-300 transform hover:scale-105"
              >
                <div className={`h-48 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-50 transition-opacity duration-300`}></div>
                
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{project.description}</p>
                  
                  <div>
                    <p className="text-sm font-semibold text-cyan-400 mb-2">Key Features:</p>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                          <span className="text-cyan-400">✓</span> {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-700/50 text-cyan-300 text-xs rounded-full border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50 backdrop-blur">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Skills & Expertise</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-4">{skillGroup.icon}</div>
                <h3 className="text-xl font-semibold text-purple-400 mb-4">{skillGroup.category}</h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((item, i) => (
                    <li key={i} className="text-gray-300 flex items-center gap-2">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <div className="text-center p-6 bg-slate-800/30 rounded-lg border border-slate-700">
              <p className="text-3xl font-bold text-cyan-400">8.28</p>
              <p className="text-gray-300 mt-2">Academic CGPA</p>
            </div>
            <div className="text-center p-6 bg-slate-800/30 rounded-lg border border-slate-700">
              <p className="text-3xl font-bold text-purple-400">2+</p>
              <p className="text-gray-300 mt-2">Production Projects</p>
            </div>
            <div className="text-center p-6 bg-slate-800/30 rounded-lg border border-slate-700">
              <p className="text-3xl font-bold text-pink-400">2</p>
              <p className="text-gray-300 mt-2">Competition Wins</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Achievements & Certifications</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500 transition-all duration-300 transform hover:translate-x-2"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl mt-1">🏆</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
                    <p className="text-cyan-400 text-sm mb-2">{achievement.category}</p>
                    <p className="text-gray-400 text-sm">{achievement.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-950 border-t border-slate-700">
        <div className="max-w-4xl mx-auto space-y-12 text-center">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Let's Connect</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              I'm actively seeking internship opportunities. Feel free to reach out for collaborations or just a friendly hello!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="mailto:yousufat5@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Mail size={20} /> Email Me
            </a>
            <a
              href="tel:8667257320"
              className="px-8 py-4 border-2 border-cyan-400 rounded-lg font-semibold hover:bg-cyan-400/10 transition-all duration-300"
            >
              Call: 8667257320
            </a>
          </div>

          <div className="flex justify-center gap-8 pt-8">
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110">
              <Github size={32} />
            </a>
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110">
              <Linkedin size={32} />
            </a>
            <a href="mailto:yousufat5@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110">
              <Mail size={32} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-700 py-8 px-4 text-center text-gray-400">
        <p>© 2024 Muhammad Yousuf A. Crafted with <span className="text-cyan-400">💙</span> for excellence.</p>
      </footer>
    </div>
  );
}