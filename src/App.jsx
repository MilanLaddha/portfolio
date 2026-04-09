import React, { useState, useEffect } from 'react';

// --- Self-Contained SVG Icons (Zero Dependencies) ---
const Icons = {
  Terminal: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>,
  Shield: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
  Globe: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>,
  Cpu: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="15" x2="23" y2="15"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="15" x2="4" y2="15"></line></svg>,
  Github: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>,
  Linkedin: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>,
  Mail: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
  ChevronRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>,
  Menu: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>,
  X: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
  Award: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>,
  Book: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>,
  Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>,
  Star: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>,
  Briefcase: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
  Phone: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'experience', 'certifications', 'extracurricular', 'resume', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveTab(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/MilanLaddha_Resume.pdf';
    link.download = 'MilanLaddha_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 selection:bg-cyan-500/30 selection:text-cyan-400 font-sans transition-all duration-500">
      {/* Background Overlay */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-0 right-0 h-64 bg-cyan-500/5 blur-[120px]"></div>
      </div>

      {/* Nav */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-black text-white cursor-pointer group flex items-center gap-2" onClick={() => scrollToSection('home')}>
            <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center group-hover:rotate-12 transition-all">
              <span className="text-black font-bold">M</span>
            </div>
            MILAN<span className="text-cyan-500">.L</span>
          </div>
          <div className="hidden lg:flex items-center space-x-6">
            {['about', 'skills', 'projects', 'education', 'experience', 'contact'].map((item) => (
              <button key={item} onClick={() => scrollToSection(item)} className={`text-[10px] transition-all hover:text-cyan-400 uppercase font-black tracking-widest ${activeTab === item ? 'text-cyan-400' : 'text-slate-500'}`}>
                {item}
              </button>
            ))}
          </div>
          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <Icons.X /> : <Icons.Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center space-y-8 lg:hidden animate-fade-in">
          {['home', 'about', 'skills', 'projects', 'education', 'experience', 'certifications', 'contact'].map((item) => (
            <button key={item} onClick={() => scrollToSection(item)} className="text-2xl font-bold capitalize text-white hover:text-cyan-400 transition-all">{item}</button>
          ))}
        </div>
      )}

      {/* Hero */}
      <section id="home" className="pt-48 pb-20 container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          <div className="max-w-4xl order-2 lg:order-1">
            <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black tracking-[0.2em] uppercase mb-6 animate-pulse">
              Innovation • Security • Adaptability
            </div>
            <h1 className="text-6xl lg:text-9xl font-black text-white mb-6 leading-[0.9] tracking-tighter">
              Systems <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Innovator.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed animate-fade-in">
              I engineer resilient software and secure network infrastructures. 
              Transforming complex problems into optimized digital realities with a focus on deep technical adaptability and secure communication.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollToSection('projects')} className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 hover:scale-105 text-black font-black rounded-xl transition-all shadow-lg shadow-cyan-500/20 uppercase text-xs tracking-widest">Explore Projects</button>
              <button onClick={downloadResume} className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 text-white font-black rounded-xl transition-all uppercase text-xs tracking-widest flex items-center gap-2">
                <Icons.Download /> Get Resume
              </button>
            </div>
          </div>
          
          {/* Hero Profile Image */}
          <div className="relative group order-1 lg:order-2 shrink-0">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse"></div>
            <div className="relative w-48 h-48 lg:w-72 lg:h-72 rounded-full border-2 border-white/10 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105">
              <img 
                src="IMG-20250329-WA0006.jpg" 
                alt="Milan Laddha" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  e.target.src = "https://ui-avatars.com/api/?name=Milan+Laddha&background=0D0D0D&color=00F3FF&size=512";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="hover:translate-x-2 transition-transform duration-500">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-cyan-500 animate-pulse"></span> About Me
            </h2>
            <p className="text-lg leading-relaxed text-slate-400 mb-6">
              I am a dedicated Computer Science student at Pimpri Chinchwad College of Engineering & Research with a strong foundation in building secure, distributed systems. My passion lies in understanding the synergy between hardware and high-level software.
            </p>
            <p className="text-slate-500 mb-4">
              I bridge the gap between low-level network optimization (TCP/UDP protocols) and modern full-stack development. My experience at Sagar Defence Engineering allowed me to specialize in AES encryption and real-time data visualization.
            </p>
            <p className="text-slate-500">
              I am driven by a commitment to continuous learning and technical excellence, aiming to solve complex real-world problems through innovative engineering and secure-by-design principles.
            </p>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative bg-black border border-white/10 rounded-2xl p-8 font-mono text-cyan-400/80 text-sm shadow-2xl transition-transform group-hover:scale-[1.02]">
              <pre className="whitespace-pre-wrap">{`{
  "identity": "Milan Laddha",
  "mission": "Bridge Security & Software",
  "status": "Engineering Student @PCCOE&R",
  "core": ["Network Security", "AI Analysis", "IoT"],
  "values": ["Adaptability", "Collaboration"],
  "interests": ["Secure Comms", "Distributed Systems"]
}`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Technical Arsenal</h2>
          <p className="text-slate-500 uppercase tracking-[0.3em] text-[10px] font-black">Data-driven and Security-focused tools</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          <SkillCard title="Languages" skills={['C++', 'Python', 'JavaScript', 'SQL', 'MongoDB']} />
          <SkillCard title="Frameworks" skills={['React', 'Django', 'Flask', 'PyQt', 'Tkinter']} />
          <SkillCard title="Data Science" skills={['TensorFlow', 'Pandas', 'NumPy', 'Matplotlib']} />
          <SkillCard title="Infrastructure" skills={['Git', 'GCP', 'VS Code', 'Arduino IDE']} />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-white/[0.01] border-y border-white/5 container mx-auto px-6">
        <h2 className="text-4xl font-black text-white mb-16 text-center lg:text-left tracking-tighter">Featured Laboratory</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <ProjectCard icon={Icons.Terminal} title="MoM Organizer" desc="Web-based Minutes of Meeting management system with structured data storage, retrieval, and hierarchical role-based access control built on Django." tech={['Django', 'MySQL', 'Frontend JS']} />
          <ProjectCard icon={Icons.Cpu} title="Pneumonia Analyzer" desc="Medical image analysis system for pneumonia detection using various neural network models. Achieved a solid 86.7% prediction accuracy." tech={['ML', 'TensorFlow', 'Kaggle Data']} />
          <ProjectCard icon={Icons.Shield} title="Secure Chat (AES)" desc="Multi-user chat room utilizing AES encryption for all TCP-based communications. Designed for high-integrity peer-to-peer exchanges." tech={['AES Encryption', 'Networking', 'Python']} />
          <ProjectCard icon={Icons.Terminal} title="Home Security System" desc="Sensor-based security system using microcontrollers to monitor door activity with time-stamping logic and automated logging." tech={['Arduino', 'C++', 'Data Structures']} />
        </div>
      </section>

      {/* Education Timeline */}
      <section id="education" className="py-24 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4 tracking-tighter"><Icons.Book /> Academic Journey</h2>
        <div className="space-y-8 max-w-4xl">
          {/* Degree */}
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-cyan-500/30 transition-all group">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight">Bachelor of Engineering (B.E), Computer Science</h3>
                <p className="text-cyan-500 font-medium">Pimpri Chinchwad College Of Engineering & Research</p>
              </div>
              <div className="text-[10px] font-black bg-cyan-500/10 px-3 py-1 rounded text-cyan-400 tracking-widest uppercase">
                2023 — 2027 (Expected)
              </div>
            </div>
            <p className="text-sm text-slate-400">Pursuing a comprehensive curriculum in Computer Science, focusing on secure system architecture and network engineering.</p>
          </div>

          {/* 12th */}
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/20 transition-all group">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">Higher Secondary Certificate (12th)</h3>
                <p className="text-slate-500 font-medium italic">PCM Stream - Science</p>
              </div>
              <div className="text-[10px] font-black bg-white/5 px-3 py-1 rounded text-slate-600 tracking-widest uppercase">
                Graduated 2023
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">Achieved excellence in core subjects including Physics, Chemistry, and Mathematics, providing a robust analytical foundation for engineering.</p>
          </div>

          {/* 10th */}
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/20 transition-all group">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight">Secondary School Certificate (10th)</h3>
                <p className="text-slate-500 font-medium">Standard Academic Curriculum</p>
              </div>
              <div className="text-[10px] font-black bg-white/5 px-3 py-1 rounded text-slate-600 tracking-widest uppercase">
                Graduated 2021
              </div>
            </div>
            <p className="text-xs text-slate-500">Consistent academic performance with a focus on core logical and linguistic skills.</p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 bg-white/[0.01] border-y border-white/5 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4 tracking-tighter"><Icons.Briefcase /> Experience</h2>
        <div className="pl-8 border-l border-white/10 relative max-w-4xl">
          <div className="absolute top-0 left-[-5px] w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-black text-white hover:text-cyan-400 transition-colors cursor-default tracking-tight">Software Engineering Intern</h3>
              <p className="text-cyan-500 font-black tracking-widest text-[10px] uppercase">Sagar Defence Engineering</p>
            </div>
            <div className="text-xs font-black bg-cyan-500/10 px-3 py-1 rounded text-cyan-400 tracking-widest uppercase">
              Jan 2025 — Feb 2026
            </div>
          </div>
          <ul className="space-y-6 text-slate-400 text-sm">
            <li className="flex gap-4 items-start group">
              <div className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></div>
              <span>Implemented and optimized data transmission over <strong>TCP and UDP protocols</strong> for high-reliability network communication models.</span>
            </li>
            <li className="flex gap-4 items-start group">
              <div className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></div>
              <span>Engineered a robust, multi-user chat room utilizing <strong>AES encryption</strong> to ensure strict end-to-end data privacy and security.</span>
            </li>
            <li className="flex gap-4 items-start group">
              <div className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></div>
              <span>Developed responsive desktop interfaces for networking tools using <strong>Tkinter and PyQt</strong>, focusing on real-time data visualization.</span>
            </li>
            <li className="flex gap-4 items-start group">
              <div className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></div>
              <span>Architected a secure file transfer application with <strong>key-based pairing</strong>, ensuring data integrity and sender authenticity.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-24 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4 tracking-tighter"><Icons.Award /> Professional Certifications</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <CertCard title="Flutter Development" issuer="Udemy" date="Dec 2026" />
          <CertCard title="Oracle Database Programming (SQL)" issuer="Oracle" date="Nov 2025" />
          <CertCard title="TensorFlow Deep Learning" issuer="Geeks for Geeks" date="Jun 2025" />
          <CertCard title="MongoDB Atlas Essentials" issuer="MongoDB" date="Jun 2025" />
          <CertCard title="MongoDB CRUD Expert" issuer="MongoDB" date="Oct 2025" />
        </div>
      </section>

      {/* Extracurricular */}
      <section id="extracurricular" className="py-24 bg-white/[0.01] border-y border-white/5 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4 tracking-tighter"><Icons.Star /> Activities & Leadership</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ActivityCard 
            title="Technical Head" 
            org="Project Presentation Competition" 
            desc="Coordinated evaluation processes and led technical planning for inter-college engineering events." 
          />
          <ActivityCard 
            title="Technical Team Member" 
            org="International Relations Club" 
            desc="Executed technical roadmaps for club activities and supported global reach initiatives." 
          />
          <ActivityCard 
            title="MUN & Debate" 
            org="Regional Competitions" 
            desc="Participated in multiple regional project presentation and debate competitions organized by various colleges." 
          />
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-24 container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto p-16 rounded-[4rem] bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent border border-cyan-500/20 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse"></div>
          <div className="text-cyan-500 scale-150 mb-8 flex justify-center group-hover:animate-bounce"><Icons.Download /></div>
          <h2 className="text-4xl font-black text-white mt-6 mb-4 tracking-tighter">Ready for Collaboration?</h2>
          <p className="text-slate-400 mb-10 max-w-md mx-auto">Download the full professional resume with complete project documentation and academic history.</p>
          <button onClick={downloadResume} className="px-10 py-5 bg-cyan-500 hover:bg-cyan-400 hover:scale-105 text-black font-black rounded-2xl transition-all shadow-xl shadow-cyan-500/40 uppercase text-[10px] tracking-[0.3em] flex items-center gap-3 mx-auto">
            <Icons.Download /> Initialize Download
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 container mx-auto px-6 relative">
        <div className="bg-black border border-white/10 rounded-[3rem] p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <h2 className="text-5xl font-black text-white mb-8 tracking-tighter">Initialize Connection</h2>
          
          <div className={`transition-all duration-700 overflow-hidden ${showContactInfo ? 'max-h-[30rem] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="mb-10 p-8 bg-white/5 border border-white/10 rounded-[2rem] inline-block text-left">
              <div className="space-y-4">
                <div className="group flex items-center gap-4 p-2 hover:bg-white/5 rounded-xl transition-all">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400"><Icons.Mail /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Personal Email</p>
                    <p className="text-white font-mono font-bold">milanladdha@gmail.com</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 p-2 hover:bg-white/5 rounded-xl transition-all">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-500"><Icons.Phone /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Direct Contact</p>
                    <p className="text-white font-mono font-bold">+91 9623318017</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 p-2 hover:bg-white/5 rounded-xl transition-all">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400"><Icons.Linkedin /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">LinkedIn Handle</p>
                    <p className="text-white font-mono font-bold text-xs">linkedin.com/in/milan-laddha-b73322292/</p>
                  </div>
                </div>
                <div className="group flex items-center gap-4 p-2 hover:bg-white/5 rounded-xl transition-all">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-500"><Icons.Github /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">GitHub Repository</p>
                    <p className="text-white font-mono font-bold text-xs">github.com/Milan-Laddha</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-slate-500 mb-12 text-lg max-w-md mx-auto">Click any icon below to visit my profiles or reveal all connection data.</p>
          
          <div className="flex justify-center gap-10">
            <a 
              href="https://linkedin.com/in/milan-laddha-b73322292/" 
              target="_blank" 
              className="text-slate-600 hover:text-cyan-400 transition-all transform hover:scale-150"
              onClick={() => setShowContactInfo(true)}
            >
              <Icons.Linkedin />
            </a>
            <a 
              href="https://github.com/Milan-Laddha" 
              target="_blank" 
              className="text-slate-600 hover:text-cyan-400 transition-all transform hover:scale-150"
              onClick={() => setShowContactInfo(true)}
            >
              <Icons.Github />
            </a>
            <button 
              onClick={() => setShowContactInfo(!showContactInfo)} 
              className={`transition-all transform hover:scale-150 ${showContactInfo ? 'text-cyan-400' : 'text-slate-600 hover:text-cyan-400'}`}
            >
              <Icons.Mail />
            </button>
          </div>
          
          <button 
            onClick={() => setShowContactInfo(!showContactInfo)}
            className="mt-12 text-[10px] font-black uppercase tracking-[0.4em] text-slate-700 hover:text-cyan-500 transition-colors"
          >
            {showContactInfo ? '[ Hide Credentials ]' : '[ Reveal Contact Data ]'}
          </button>
        </div>
      </section>
      
      <footer className="py-16 border-t border-white/5 text-center">
        <div className="text-[10px] text-slate-800 tracking-[0.4em] uppercase font-black">
          © {new Date().getFullYear()} MILAN LADDHA • ENGINEERED FOR RESILIENCE
        </div>
        <div className="mt-4 w-12 h-px bg-white/10 mx-auto"></div>
      </footer>
    </div>
  );
}

// --- Specialized Components ---

function SkillCard({ title, skills }) {
  return (
    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all group hover:bg-white/[0.04]">
      <h3 className="text-[10px] font-black text-slate-600 mb-6 uppercase tracking-[0.2em] text-center group-hover:text-cyan-400 transition-colors">{title}</h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {skills.map(s => <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-slate-500 border border-white/5 group-hover:border-cyan-500/30 transition-all font-bold uppercase hover:text-white">{s}</span>)}
      </div>
    </div>
  );
}

function ProjectCard({ title, desc, tech, icon: Icon }) {
  return (
    <div className="p-10 rounded-[2.5rem] bg-black border border-white/10 hover:border-cyan-500/40 transition-all group flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-100 transition-all transform group-hover:-translate-x-2 group-hover:translate-y-2 text-cyan-500">
        <Icon />
      </div>
      <div className="text-cyan-500 mb-8 opacity-40 group-hover:opacity-100 transition-all group-hover:scale-110">
        <Icon />
      </div>
      <h3 className="text-2xl font-black text-white mb-4 group-hover:text-cyan-400 transition-colors tracking-tight">{title}</h3>
      <p className="text-slate-500 mb-8 leading-relaxed text-sm flex-grow font-medium">{desc}</p>
      <div className="flex flex-wrap gap-3">
        {tech.map(t => <span key={t} className="text-[10px] font-black text-slate-700 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-lg border border-white/5"># {t}</span>)}
      </div>
    </div>
  );
}

function CertCard({ title, issuer, date }) {
  return (
    <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex items-start gap-5 group hover:border-cyan-500/30 transition-all hover:bg-white/[0.04]">
      <div className="mt-1 text-cyan-500 opacity-40 group-hover:opacity-100 transition-all group-hover:scale-110">
        <Icons.Award />
      </div>
      <div>
        <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight">{title}</h3>
        <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] mt-2 font-black leading-none">{issuer}</p>
        <p className="text-[10px] text-slate-700 uppercase tracking-widest mt-1">{date}</p>
      </div>
    </div>
  );
}

function ActivityCard({ title, org, desc }) {
  return (
    <div className="p-8 rounded-[2rem] bg-black border border-white/5 group hover:border-cyan-500/20 transition-all relative overflow-hidden">
      <div className="absolute -right-4 -bottom-4 text-cyan-500 opacity-5 group-hover:opacity-20 transition-all scale-[3]">
        <Icons.Star />
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors tracking-tight">{title}</h3>
      <p className="text-[10px] text-cyan-600 font-black mb-4 uppercase tracking-[0.2em]">{org}</p>
      <p className="text-xs text-slate-500 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}