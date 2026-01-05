'use client';
import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, MapPin, Download, ExternalLink, Calendar, Briefcase, Code, Award } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    'Programming': [
      { name: 'Python', level: 90 },
      { name: 'R', level: 85 },
      { name: 'SQL', level: 85 },
      { name: 'React.js', level: 80 },
      { name: 'HTML/CSS', level: 85 }
    ],
    'Data Analytics': [
      { name: 'Geospatial Data', level: 88 },
      { name: 'Statistical Analysis', level: 90 },
      { name: 'Data Visualization', level: 88 },
      { name: 'Power BI', level: 80 }
    ],
    'Geospatial & Tools': [
      { name: 'ArcGIS Pro', level: 85 },
      { name: 'QGIS', level: 80 },
      { name: 'Tableau', level: 82 },
      { name: 'FME', level: 78 }
    ]
  };

  const experiences = [
    {
      title: 'Software Support Engineer',
      company: 'Radio Computing Services India',
      location: 'Mumbai, India',
      period: 'October 2023 - April 2024',
      achievements: [
        'Improved client efficiency by 20% through strategic configuration of Zetta and Gselector broadcast software for 50+ radio stations',
        'Resolved 95% of technical issues within SLA timeframes, maintaining 24/7 support for global broadcast networks',
        'Collaborated with cross-functional teams to troubleshoot complex software problems and implement client-specific solutions',
        'Managed client relationships for major radio stations, ensuring seamless software deployment and ongoing support'
      ]
    },
    {
      title: 'Web Developer Intern',
      company: 'Sahu Technologies',
      location: 'Mumbai, Maharashtra',
      period: 'May 2022 - July 2022',
      achievements: [
        'Developed 5+ responsive web templates using HTML, CSS, and JavaScript for client websites',
        'Built Python-based employee management system with database integration and user authentication',
        'Created automated calculator application in Python, reducing manual calculation time by 60%'
      ]
    }
  ];

  const projects = [
    {
      title: 'Soccer Accessibility in Greater Boston',
      description: 'Conducted spatial equity analysis of soccer facility accessibility for immigrant populations across Greater Boston using ArcGIS Pro network analysis, Census ACS demographic data, and multi-modal transportation modeling to identify underserved neighborhoods.',
      tech: ['ArcGIS Pro', 'FME', 'Python', 'Network Analysis'],
      category: 'Geospatial Analytics'
    },
    {
      title: 'Suicide Data Analysis & Visualization in India',
      description: 'Conducted statistical analysis of suicide mortality trends in India using WHO and government datasets, performing hypothesis testing with SciPy to identify significant demographic and temporal patterns.',
      tech: ['Python', 'SciPy', 'Matplotlib', 'Seaborn', 'Plotly'],
      category: 'Statistical Analysis'
    },
    {
      title: 'Walmart Sales & Inventory Analytics',
      description: 'Built time series forecasting model and interactive dashboard for KPI monitoring. Implemented ML algorithms for predictive inventory management.',
      tech: ['R', 'Machine Learning', 'Time Series', 'Dashboard'],
      category: 'Machine Learning'
    },
    {
      title: 'Gym Database Management System',
      description: 'Designed relational database with member, employee, and transaction tables. Automated member registration and attendance tracking with optimized SQL queries.',
      tech: ['SQL', 'Python', 'Database Design', 'Automation'],
      category: 'Database Systems'
    }
  ];

  const education = [
    {
      degree: 'Master of Science in Data Analytics and Computational Social Science',
      institution: 'University of Massachusetts Amherst',
      location: 'Amherst, MA',
      period: 'August 2024 - May 2026 (Expected)',
      gpa: '3.2/4.0'
    },
    {
      degree: 'Bachelor of Engineering in Information Technology',
      institution: 'Thakur College of Engineering and Technology',
      location: 'Mumbai, India',
      period: 'August 2019 - June 2023',
      gpa: '8.05/10 (Distinction)'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/50" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center md:justify-end order-1 md:order-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-6xl font-bold">
                    NK
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="space-y-6 order-2 md:order-1">
              <div className="space-y-2">
                <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Nachiketh Kadkol
                </h1>
                <p className="text-2xl md:text-3xl text-purple-300 font-light">
                  Data Analytics & Software Engineer
                </p>
              </div>

              <p className="text-lg text-slate-300 leading-relaxed">
                Data Analytics graduate student with 1+ years of software engineering experience. 
                Proven expertise in Python, SQL, and geospatial data analysis. Delivered 20% improvement in 
                client efficiency through broadcast software optimization.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors">
                  <MapPin className="w-5 h-5" />
                  <span>Amherst, MA 01002</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors">
                  <Mail className="w-5 h-5" />
                  <a href="mailto:kadkolnachiket@gmail.com">kadkolnachiket@gmail.com</a>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors">
                  <Phone className="w-5 h-5" />
                  <a href="tel:+14133150883">+1 (413) 315-0883</a>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 pt-4">
                <a href="https://www.linkedin.com/in/nachiketh-kadkol" target="_blank" rel="noopener noreferrer" 
                   className="p-3 bg-white/10 rounded-lg hover:bg-purple-600 transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://github.com/nachikethkadkol" target="_blank" rel="noopener noreferrer"
                   className="p-3 bg-white/10 rounded-lg hover:bg-purple-600 transition-all duration-300 hover:scale-110">
                  <Github className="w-6 h-6" />
                </a>
                <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-105 flex items-center gap-2 font-semibold">
                  <Download className="w-5 h-5" />
                  Download Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Skills
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                <h3 className="text-xl font-bold mb-6 text-purple-300">{category}</h3>
                <div className="space-y-4">
                  {skillList.map(skill => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">{skill.name}</span>
                        <span className="text-purple-400 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-purple-300 mb-2">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-slate-300 mb-1">
                      <Briefcase className="w-4 h-4" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-purple-400 bg-purple-500/20 px-4 py-2 rounded-lg whitespace-nowrap">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-semibold">{exp.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mt-6">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-3 text-slate-300">
                      <span className="text-purple-400 mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.03] cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                    <Code className="w-6 h-6 text-purple-400" />
                  </div>
                  <span className="text-xs bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-purple-300 group-hover:text-purple-200 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs bg-slate-700/50 text-slate-300 px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Education
          </h2>

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-purple-300 mb-2">{edu.degree}</h3>
                    <p className="text-lg text-slate-300 font-semibold mb-2">{edu.institution}</p>
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-purple-400 bg-purple-500/20 px-4 py-2 rounded-lg mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-semibold">{edu.period}</span>
                    </div>
                    <div className="text-2xl font-bold text-pink-400">
                      GPA: {edu.gpa}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Achievements & Activities
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex items-center gap-4">
              <div className="p-4 bg-purple-500/20 rounded-full">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-purple-300 mb-1">Table Tennis Champion</h3>
                <p className="text-slate-400 text-sm">Played at DSA level in school</p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex items-center gap-4">
              <div className="p-4 bg-pink-500/20 rounded-full">
                <Award className="w-8 h-8 text-pink-400" />
              </div>
              <div>
                <h3 className="font-bold text-purple-300 mb-1">School Football Team</h3>
                <p className="text-slate-400 text-sm">Team member for 2 years</p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex items-center gap-4">
              <div className="p-4 bg-purple-500/20 rounded-full">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-purple-300 mb-1">Cultural Events</h3>
                <p className="text-slate-400 text-sm">Fashion show and dance performances</p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex items-center gap-4">
              <div className="p-4 bg-pink-500/20 rounded-full">
                <Award className="w-8 h-8 text-pink-400" />
              </div>
              <div>
                <h3 className="font-bold text-purple-300 mb-1">Social Volunteering</h3>
                <p className="text-slate-400 text-sm">2 years of community service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            I'm actively seeking full-time opportunities in data analysis, software development, or business intelligence roles.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:kadkolnachiket@gmail.com" 
               className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-105 font-semibold text-lg">
              Get In Touch
            </a>
            <a href="https://www.linkedin.com/in/nachiketh-kadkol" target="_blank" rel="noopener noreferrer"
               className="px-8 py-4 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 font-semibold text-lg border border-white/20">
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl text-center text-slate-400">
          <p>© 2025 Nachiketh Kadkol. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}