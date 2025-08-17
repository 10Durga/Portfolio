import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, Phone, MapPin, Award, Code, Server, Database, Cloud, ArrowRight, User, Briefcase, GraduationCap, Trophy, Layers, Globe } from 'lucide-react';

// Import components
import ThreeJSScene from './ThreeJSScene';
import SkillBar from './SkillBar';
import ProjectCard from './ProjectCard';
import AchievementBadge from './AchievementBadge';
import AnimatedCounter from './AnimatedCounter';

function Portfolio() {
  const [activeSection, setActiveSection] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const sections = [
    { id: 'home', name: 'Home', icon: User },
    { id: 'about', name: 'About', icon: User },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'projects', name: 'Projects', icon: Code },
    { id: 'skills', name: 'Skills', icon: Layers },
    { id: 'achievements', name: 'Achievements', icon: Trophy },
    { id: 'education', name: 'Education', icon: GraduationCap },
    { id: 'contact', name: 'Contact', icon: Mail }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (index) => {
    setActiveSection(index);
    document.getElementById(sections[index].id)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-400 border-t-transparent mb-4"></div>
          <p className="text-green-400 text-xl font-bold animate-pulse">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Enhanced Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-90 backdrop-blur-xl border-b border-green-400/30">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-black font-bold text-lg">SP</span>
              </div>
              <span className="text-xl font-bold text-white">Satya Prakash</span>
            </div>
            
            <div className="flex space-x-1">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(index)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                      activeSection === index 
                        ? 'bg-green-400 text-black' 
                        : 'text-white hover:bg-green-400/20 hover:text-green-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden md:block">{section.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="h-screen relative overflow-hidden">
        <ThreeJSScene containerId="hero-scene" />
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 mb-4 animate-pulse">
                SATYA PRAKASH
              </h1>
              <h2 className="text-2xl md:text-4xl text-white mb-4 animate-fade-in">
                DevOps & Full-Stack Developer
              </h2>
              <p className="text-lg md:text-xl text-gray-300 animate-fade-in">
                Building Scalable Solutions with Modern Technologies
              </p>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <div className="flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-6 bg-black bg-opacity-50 backdrop-blur-lg rounded-full px-8 py-4 border border-green-400/30">
              <a href="mailto:matsya1sm@gmail.com" className="text-green-400 hover:text-white transition-all duration-300 hover:scale-110">
                <Mail className="w-6 h-6" />
              </a>
              <a href="tel:+917654051806" className="text-green-400 hover:text-white transition-all duration-300 hover:scale-110">
                <Phone className="w-6 h-6" />
              </a>
              <a href="https://github.com/10Durga" className="text-green-400 hover:text-white transition-all duration-300 hover:scale-110">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/satya-prakash-392389291/" className="text-green-400 hover:text-white transition-all duration-300 hover:scale-110">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            
            <button 
              onClick={() => scrollToSection(1)}
              className="animate-bounce bg-green-400 bg-opacity-20 backdrop-blur-lg rounded-full p-3 border border-green-400/50 hover:bg-green-400 hover:text-black transition-all duration-300"
            >
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            About Me
          </h2>
          
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-green-400 bg-opacity-20 rounded-full blur-xl"></div>
                <h3 className="text-3xl font-bold text-white mb-6 relative z-10">
                  DevOps & Full-Stack Development Enthusiast
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I'm passionate about designing, deploying, and maintaining scalable systems and web applications. 
                  Skilled in Kubernetes, CI/CD pipelines, cloud technologies, and containerization with a 
                  strong focus on improving collaboration, automation, and system reliability.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  My objective is to enhance user experience and system performance through innovative solutions 
                  and cutting-edge technologies. I believe in continuous learning and staying updated with 
                  the latest industry trends.
                </p>
              </div>
              
              <div className="flex items-center space-x-3 text-gray-300 bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                <MapPin className="w-6 h-6 text-green-400" />
                <span className="text-lg">Manpur Kumhartoli, Gaya, Bihar, India, 823003</span>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 bg-opacity-80 backdrop-blur-lg rounded-xl p-6 border border-green-400/20 hover:scale-105 transition-transform duration-300">
                <h4 className="text-green-400 font-bold text-xl mb-3 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2" />
                  Current Status
                </h4>
                <p className="text-gray-300">
                  Recently completed internship at IISER Berhampur on Full-Stack POS & 
                  Visual Billing System with AI implementation and OCR text extraction from images.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 bg-opacity-80 backdrop-blur-lg rounded-xl p-6 border border-green-400/20 hover:scale-105 transition-transform duration-300">
                <h4 className="text-green-400 font-bold text-xl mb-3 flex items-center">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  Education
                </h4>
                <p className="text-gray-300">
                  B.Tech in Computer Science Engineering at NIST University, Berhampur (2022-2026)
                </p>
                <p className="text-green-400 font-semibold">Current CGPA: <AnimatedCounter end={8.32} duration={2000} /></p>
              </div>
              
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 bg-opacity-80 backdrop-blur-lg rounded-xl p-6 border border-green-400/20 hover:scale-105 transition-transform duration-300">
                <h4 className="text-green-400 font-bold text-xl mb-3 flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  Core Member
                </h4>
                <p className="text-gray-300">Cloud Computing Club at NIST</p>
                <p className="text-sm text-gray-400">Co-organized <AnimatedCounter end={10} duration={1500} suffix="+" /> workshops engaging <AnimatedCounter end={200} duration={2000} suffix="+" /> students</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            Experience
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 to-blue-400"></div>
              
              <div className="relative">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                    <Code className="w-8 h-8 text-black" />
                  </div>
                  
                  <div className="flex-1 bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white">Full-Stack Developer Intern</h3>
                      <span className="text-green-400 font-semibold bg-green-400/10 px-3 py-1 rounded-full">2024</span>
                    </div>
                    
                    <p className="text-green-400 text-lg mb-4">IISER Berhampur, Odisha</p>
                    
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      Developed and deployed a comprehensive Full-Stack Point of Sale (POS) and Visual Billing System 
                      featuring advanced AI integration and OCR text extraction capabilities from images. 
                      This project demonstrates my ability to work with cutting-edge technologies and deliver scalable solutions.
                    </p>
                    
                    <div className="space-y-4">
                      <h4 className="text-white font-bold">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {[
                          'Implemented AI-powered item recognition system',
                          'Integrated OCR for automated text extraction from images',
                          'Built responsive frontend using React.js with modern UI/UX',
                          'Developed robust backend APIs using Spring Boot',
                          'Ensured scalable deployment architecture'
                        ].map((achievement, i) => (
                          <li key={i} className="flex items-center text-gray-300 hover:text-white transition-colors">
                            <ArrowRight className="w-4 h-4 text-green-400 mr-3" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-6">
                      {['Spring Boot', 'React.js', 'AI/ML', 'OCR', 'MySQL', 'REST APIs'].map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-gradient-to-r from-green-400/20 to-blue-400/20 text-green-400 rounded-full text-sm border border-green-400/30 hover:scale-110 transition-transform duration-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            Featured Projects
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <ProjectCard
              title="Pathfinder Visualizer"
              description="An interactive web application that brings pathfinding algorithms to life with stunning visualizations. Features multiple algorithms and maze generation techniques for educational and practical purposes."
              tech={['HTML5', 'Tailwind CSS', 'JavaScript', 'React', 'Algorithms']}
              github="https://github.com/10Durga"
              features={[
                'Dijkstra\'s Algorithm Implementation',
                'A* Pathfinding with Heuristics', 
                'Breadth-First Search (BFS)',
                'Depth-First Search (DFS)',
                'Recursive Division Maze Generation',
                'Binary Tree Maze Algorithm',
                'Real-time Animation Controls'
              ]}
            />
            
            <ProjectCard
              title="Full-Stack POS & Visual Billing System"
              description="A comprehensive retail Point of Sale application with advanced visual billing capabilities, featuring real-time payment processing and AI-powered item recognition through camera integration."
              tech={['Spring Boot', 'Java', 'MySQL', 'React.js', 'AWS', 'Razorpay', 'AI/ML']}
              github="https://github.com/10Durga"
              features={[
                'Real-time Payment Processing with Razorpay',
                'AI-powered Object Detection',
                'Camera-based Item Scanning',
                'MySQL Database Integration',
                'AWS Cloud Deployment',
                'Responsive React Frontend',
                'RESTful API Architecture',
                'Secure Authentication System'
              ]}
            />
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://github.com/10Durga" 
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-400 to-blue-400 text-black px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-green-400/50 transition-all duration-300 hover:scale-105"
            >
              <Github className="w-5 h-5" />
              <span>View All Projects on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-20 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            Technical Skills
          </h2>
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <Code className="w-8 h-8 text-green-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">Web Development</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-green-400 font-semibold mb-3">Frontend Technologies</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS'].map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-green-400/20 text-green-400 rounded-full text-sm hover:bg-green-400/30 transition-colors">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold mb-3">Backend Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Node.js', 'Express.js', 'Spring Boot', 'Java', 'REST APIs'].map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-400/20 text-blue-400 rounded-full text-sm hover:bg-blue-400/30 transition-colors">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <Server className="w-8 h-8 text-green-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">DevOps & Cloud</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">Container Technologies:</span> Docker, Kubernetes
                  </p>
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">Cloud Platforms:</span> AWS (EC2, S3, Lambda, RDS)
                  </p>
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">CI/CD:</span> Jenkins, GitHub Actions
                  </p>
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">Infrastructure:</span> Terraform, Git/GitHub
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <Database className="w-8 h-8 text-green-400 mr-3" />
                  <h3 className="text-2xl font-bold text-white">Programming & Database</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">Languages:</span> Python, Java, JavaScript
                  </p>
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">Databases:</span> MySQL, MongoDB
                  </p>
                  <p className="text-gray-300">
                    <span className="text-green-400 font-semibold">Concepts:</span> OOP, Data Structures, Algorithms
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">Proficiency Levels</h3>
                <div className="space-y-6">
                  <SkillBar skill="React.js & Frontend" level={90} color="#61dafb" />
                  <SkillBar skill="JavaScript" level={88} color="#f7df1e" />
                  <SkillBar skill="Spring Boot & Java" level={85} color="#68217a" />
                  <SkillBar skill="Python" level={82} color="#3776ab" />
                  <SkillBar skill="AWS & Cloud" level={78} color="#ff9900" />
                  <SkillBar skill="Docker & Kubernetes" level={75} color="#0db7ed" />
                  <SkillBar skill="MySQL & Database" level={80} color="#336791" />
                  <SkillBar skill="DevOps Tools" level={72} color="#326ce5" />
                </div>
              </div>
              
              <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20">
                <h3 className="text-xl font-bold text-white mb-4">Additional Skills</h3>
                <div className="space-y-3 text-gray-300">
                  <p>• Data Science with Python (Machine Learning & Deep Learning)</p>
                  <p>• OCR Text Extraction and AI Integration</p>
                  <p>• Payment Gateway Integration (Razorpay)</p>
                  <p>• System Architecture and Design</p>
                  <p>• Agile Development Methodologies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="min-h-screen py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            Achievements & Certifications
          </h2>
          
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-green-400/10 to-blue-400/10 backdrop-blur-lg rounded-2xl p-8 border border-green-400/30 mb-12 hover:scale-105 transition-transform duration-300">
              <div className="text-center mb-8">
                <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-white mb-4">Research Paper Achievement</h3>
                <p className="text-xl text-green-400 mb-2">3rd Place Winner</p>
                <p className="text-gray-300">
                  Presented research paper on "Fault Tolerant Optimised Task Scheduling" at NSEDCS-2025
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <AchievementBadge
                icon={Database}
                title="MySQL HeatWave Associate"
                description="Oracle Certified - MySQL HeatWave Implementation Associate Rel 1"
              />
              
              <AchievementBadge
                icon={Cloud}
                title="AWS Credits Achievement"
                description="Raised 12 tickets worth USD $25 in AWS credits for conferences"
              />
              
              <AchievementBadge
                icon={Code}
                title="Data Science Certification"
                description="Completed summer course on Data Science Using Python (ML and DL)"
              />
              
              <AchievementBadge
                icon={Trophy}
                title="Google Study JAM"
                description="Completed first cohort of Google Study JAM 2023-24 successfully"
              />
              
              <AchievementBadge
                icon={Award}
                title="Hackathon Participant"
                description="Infosys Springboard Ideathon & Bank of Baroda Hackathon 2024"
              />
              
              <AchievementBadge
                icon={Trophy}
                title="Paper Presentation"
                description="1st Prize in Paper Presentation for Abstract Writing at NIST University"
              />
            </div>
            
            <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Award className="w-6 h-6 text-green-400 mr-3" />
                Competition Wins
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="text-yellow-400 font-bold text-2xl mr-3">1st</span>
                    <div>
                      <p className="text-white font-semibold">Poster Presentation</p>
                      <p className="text-gray-400 text-sm">Renewable Energy - NIST University 2025</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <span className="text-gray-300 font-bold text-2xl mr-3">2nd</span>
                    <div>
                      <p className="text-white font-semibold">Idea Presentation</p>
                      <p className="text-gray-400 text-sm">Technical Fest - NIST University</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="text-orange-400 font-bold text-2xl mr-3">3rd</span>
                    <div>
                      <p className="text-white font-semibold">Research Paper</p>
                      <p className="text-gray-400 text-sm">NSEDCS-2025 Conference</p>
                    </div>
                  </div>
                  
                  <div className="bg-green-400/10 p-3 rounded-lg">
                    <p className="text-green-400 font-semibold">Leadership Role</p>
                    <p className="text-gray-300 text-sm">Core Member - Cloud Computing Club</p>
                    <p className="text-gray-400 text-xs">Co-organized 10+ workshops, engaging 200+ students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="min-h-screen py-20 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            Education
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-blue-400 to-purple-400"></div>
              
              <div className="space-y-12">
                <div className="relative flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-black" />
                  </div>
                  <div className="flex-1 bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white">Bachelor of Technology</h3>
                      <span className="text-green-400 font-semibold bg-green-400/10 px-3 py-1 rounded-full">2022 - 2026</span>
                    </div>
                    <p className="text-green-400 text-lg mb-2">Computer Science and Engineering</p>
                    <p className="text-blue-400 font-semibold mb-4">NIST University, Berhampur, Odisha</p>
                    <div className="bg-green-400/10 p-4 rounded-lg mb-4">
                      <p className="text-white font-semibold">Current CGPA: <span className="text-green-400 text-2xl">8.32</span></p>
                    </div>
                    <p className="text-gray-300">
                      Pursuing comprehensive education in Computer Science with specialization in software development, 
                      system design, and emerging technologies. Active participant in technical clubs and research activities.
                    </p>
                  </div>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-black" />
                  </div>
                  <div className="flex-1 bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white">Intermediate (PCM)</h3>
                      <span className="text-blue-400 font-semibold bg-blue-400/10 px-3 py-1 rounded-full">2020 - 2022</span>
                    </div>
                    <p className="text-blue-400 font-semibold mb-4">Sobh College, Gaya, Bihar</p>
                    <div className="bg-blue-400/10 p-4 rounded-lg mb-4">
                      <p className="text-white font-semibold">Percentage: <span className="text-blue-400 text-2xl">73.6%</span></p>
                    </div>
                    <p className="text-gray-300">
                      Completed higher secondary education with focus on Physics, Chemistry, and Mathematics, 
                      building strong foundation for engineering studies.
                    </p>
                  </div>
                </div>
                
                <div className="relative flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-black" />
                  </div>
                  <div className="flex-1 bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white">Matriculation</h3>
                      <span className="text-purple-400 font-semibold bg-purple-400/10 px-3 py-1 rounded-full">2017 - 2018</span>
                    </div>
                    <p className="text-purple-400 font-semibold mb-4">Nazareth Academy, Gaya, Bihar</p>
                    <div className="bg-purple-400/10 p-4 rounded-lg mb-4">
                      <p className="text-white font-semibold">Percentage: <span className="text-purple-400 text-2xl">71.40%</span></p>
                    </div>
                    <p className="text-gray-300">
                      Completed secondary education with strong academic performance, 
                      establishing foundation for future academic pursuits.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400 mb-16">
            Let's Connect
          </h2>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20">
                  <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    I'm always excited to discuss new opportunities, collaborate on innovative projects, 
                    or simply connect with fellow developers and tech enthusiasts. Feel free to reach out!
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-200">
                      <div className="w-12 h-12 bg-green-400 bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-green-400 group-hover:bg-opacity-30 transition-colors">
                        <Mail className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Email</h4>
                        <a href="mailto:matsya1sm@gmail.com" className="text-gray-300 hover:text-green-400 transition-colors">
                          matsya1sm@gmail.com
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-200">
                      <div className="w-12 h-12 bg-blue-400 bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-blue-400 group-hover:bg-opacity-30 transition-colors">
                        <Phone className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Phone</h4>
                        <a href="tel:+917654051806" className="text-gray-300 hover:text-blue-400 transition-colors">
                          +91-7654051806
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-200">
                      <div className="w-12 h-12 bg-purple-400 bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-purple-400 group-hover:bg-opacity-30 transition-colors">
                        <MapPin className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Location</h4>
                        <p className="text-gray-300">Manpur Kumhartoli, Gaya, Bihar, India, 823003</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-xl p-8 border border-green-400/20">
                  <h3 className="text-xl font-bold text-white mb-6">Connect on Social Media</h3>
                  <div className="flex space-x-4">
                    <a 
                      href="https://github.com/10Durga" 
                      className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-400 hover:text-black transition-all duration-300 hover:scale-110"
                    >
                      <Github className="w-6 h-6" />
                    </a>
                    <a 
                      href="#" 
                      className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-black transition-all duration-300 hover:scale-110"
                    >
                      <Linkedin className="w-6 h-6" />
                    </a>
                    <a 
                      href="mailto:matsya1sm@gmail.com" 
                      className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-red-400 hover:text-black transition-all duration-300 hover:scale-110"
                    >
                      <Mail className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 bg-opacity-90 backdrop-blur-lg rounded-xl p-8 border border-green-400/20">
                <h3 className="text-2xl font-bold text-white mb-6">Quick Connect</h3>
                <div className="space-y-6">
                  <div className="bg-gray-700 bg-opacity-50 p-6 rounded-lg">
                    <h4 className="text-green-400 font-bold mb-3">I'm interested in:</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        'Full-time Opportunities',
                        'Freelance Projects', 
                        'Open Source Collaboration',
                        'Technical Mentorship',
                        'Research Partnerships',
                        'Speaking Engagements'
                      ].map((interest, i) => (
                        <div key={i} className="bg-green-400/10 p-2 rounded text-center">
                          <span className="text-green-400 text-sm">{interest}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 bg-opacity-50 p-6 rounded-lg">
                    <h4 className="text-blue-400 font-bold mb-3">Current Focus Areas:</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li>• DevOps and Cloud Architecture</li>
                      <li>• Full-Stack Web Development</li>
                      <li>• AI/ML Integration in Applications</li>
                      <li>• Scalable System Design</li>
                      <li>• Research in Computer Science</li>
                    </ul>
                  </div>
                  
                  <button
                    onClick={() => window.open('mailto:matsya1sm@gmail.com?subject=Collaboration Opportunity&body=Hi Satya, I would like to discuss...', '_blank')}
                    className="w-full bg-gradient-to-r from-green-400 to-blue-400 text-black font-bold py-4 rounded-lg hover:shadow-lg hover:shadow-green-400/50 transition-all duration-300 hover:scale-105"
                  >
                    Send Email
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-16 pt-8 border-t border-gray-800">
            <p className="text-gray-400 mb-4">
              Built with ❤️ using React & Three.js | Designed for Impact
            </p>
            <p className="text-green-400 font-semibold">
              © 2024 Satya Prakash. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
