import React, { useState, useEffect } from 'react';

// --- Self-Contained SVG Icons (Zero Dependencies) ---
const Icons = {
  Terminal: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>,
  Shield: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
  Globe: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>,
  Cpu: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line></svg>,
  Github: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>,
  Linkedin: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>,
  Mail: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
  ChevronRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>,
  Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>,
  Menu: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>,
  X: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
  Briefcase: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
  Book: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>,
  Award: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>,
  Star: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>,
  Phone: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'experience', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveTab(section);
          }
        }
      }
    };
    
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 40, behavior: 'smooth' });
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
    <div className="min-h-screen bg-[#020202] text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-400 overflow-x-hidden">
      
      {/* Spotlight Effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 opacity-40 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 243, 255, 0.08), transparent 80%)`
        }}
      />

      {/* Grid Background */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>

      {/* Modern Floating Navigation */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[90%] max-w-4xl px-6 py-4 rounded-2xl border border-white/5 backdrop-blur-xl ${scrolled ? 'bg-black/60 border-cyan-500/20 shadow-2xl shadow-cyan-500/10' : 'bg-white/5'}`}>
        <div className="flex justify-between items-center">
          <div className="text-xl font-black text-white flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <span className="text-cyan-500 group-hover:rotate-90 transition-transform duration-500 tracking-tighter">&lt;</span>
            MILAN
            <span className="text-cyan-500 tracking-tighter">/&gt;</span>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            {['about', 'skills', 'projects', 'education', 'experience', 'contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item)} 
                className={`text-[10px] uppercase font-black tracking-[0.3em] transition-all hover:text-cyan-400 ${activeTab === item ? 'text-cyan-400' : 'text-slate-500'}`}
              >
                {item}
              </button>
            ))}
          </div>

          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <Icons.X /> : <Icons.Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center space-y-8 animate-fade-in lg:hidden">
          {['home', 'about', 'skills', 'projects', 'education', 'experience', 'contact'].map((item) => (
            <button key={item} onClick={() => scrollToSection(item)} className="text-3xl font-black uppercase text-white hover:text-cyan-400">{item}</button>
          ))}
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-cyan-500"><Icons.X /></button>
        </div>
      )}

      {/* Main Content Container */}
      <main className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex flex-col justify-center pt-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 text-[9px] font-black tracking-widest uppercase mb-8">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse"></span>
                Systems & Network Engineer
              </div>
              
              <h1 className="text-7xl lg:text-[10rem] font-black text-white leading-[0.8] tracking-tighter mb-10">
                Systems <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Innovator.</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-slate-400 max-w-2xl leading-relaxed mb-12">
                I bridge the gap between <span className="text-white font-bold">low-level networking</span> and <span className="text-white font-bold">modern architectures</span>. Specializing in secure communication protocols, AES encryption, and high-performance full-stack systems.
              </p>

              <div className="flex flex-wrap gap-6 items-center">
                <button 
                  onClick={() => scrollToSection('projects')} 
                  className="px-10 py-5 bg-white text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-full hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95"
                >
                  View My Work
                </button>
                <button 
                  onClick={downloadResume}
                  className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-[0.2em] rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Icons.Download /> Download Resume
                </button>
              </div>
            </div>

            {/* Profile Image Column */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-700"></div>
                <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full border border-white/10 overflow-hidden shadow-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-700">
                  <img 
                    src="/IMG-20250329-WA0006.jpg" 
                    alt="Milan Laddha" 
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                    onError={(e) => {
                      e.target.src = "https://ui-avatars.com/api/?name=Milan+Laddha&background=0D0D0D&color=00F3FF&size=512";
                    }}
                  />
                  <div className="absolute inset-0 border-8 border-black/40 rounded-full pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-32 border-t border-white/5">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter mb-8 italic uppercase">01/ About.</h2>
              <div className="space-y-6 text-lg text-slate-400 leading-relaxed font-medium">
                <p>
                  I am a passionate Computer Science student at <span className="text-white">PCCOE&R</span>, focused on engineering resilient software in a rapidly evolving tech landscape. My journey is defined by a commitment to delivering innovative solutions through technical expertise.
                </p>
                <p>
                  During my year-long tenure as a Software Engineering Intern at <span className="text-white">Sagar Defence Engineering</span>, I gained deep expertise in network communication models, specifically implementing and optimizing data transmission over TCP and UDP protocols.
                </p>
                <p>
                  I specialize in <span className="text-cyan-400 italic font-bold underline underline-offset-4">Secure Communications</span>. From engineering multi-user chat rooms using AES (Advanced Encryption Standard) to building secure file transfer applications, my work ensures that data integrity and sender authenticity are never compromised.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="bg-[#0a0a0a] border border-white/5 p-10 rounded-[2.5rem] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-all">
                  <Icons.Cpu />
                </div>
                <div className="font-mono text-cyan-400 space-y-4">
                  <div className="flex gap-4 border-b border-white/5 pb-4">
                    <span className="text-slate-600">01</span>
                    <span>const milan = &#123;</span>
                  </div>
                  <div className="flex gap-4 pl-6">
                    <span className="text-slate-600">02</span>
                    <span>focus: "Network Security",</span>
                  </div>
                  <div className="flex gap-4 pl-6">
                    <span className="text-slate-600">03</span>
                    <span>university: "PCCOE&R",</span>
                  </div>
                  <div className="flex gap-4 pl-6">
                    <span className="text-slate-600">04</span>
                    <span>location: "Pune, India",</span>
                  </div>
                  <div className="flex gap-4 pl-6">
                    <span className="text-slate-600">05</span>
                    <span>status: "Engineering Student",</span>
                  </div>
                  <div className="flex gap-4 pl-6">
                    <span className="text-slate-600">06</span>
                    <span>encryption: ["AES", "Key-Pairing"]</span>
                  </div>
                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    <span className="text-slate-600">07</span>
                    <span>&#125;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-32">
          <div className="mb-20">
            <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter italic uppercase">02/ Skills.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard 
              title="Languages" 
              skills={['C++', 'Python', 'JavaScript', 'SQL', 'MongoDB']} 
              icon={<Icons.Terminal />}
            />
            <SkillCard 
              title="Frameworks" 
              skills={['React', 'Django', 'Flask', 'PyQt', 'Tkinter']} 
              icon={<Icons.Globe />}
            />
            <SkillCard 
              title="Intelligence" 
              skills={['TensorFlow', 'Pandas', 'NumPy', 'Matplotlib']} 
              icon={<Icons.Cpu />}
            />
            <SkillCard 
              title="Developer Ops" 
              skills={['Git', 'GCP', 'VS Code', 'Arduino IDE']} 
              icon={<Icons.Shield />}
            />
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-32 border-y border-white/5">
          <div className="flex justify-between items-end mb-20">
            <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter italic uppercase">03/ Lab.</h2>
            <p className="text-slate-500 font-black uppercase text-[10px] tracking-widest hidden md:block pb-2">Selected Case Studies</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <ProjectCard 
              title="MoM Organizer" 
              category="Backend / Security"
              desc="A web-based Minutes of Meeting system with structured storage, retrieval, and hierarchical role-based access control."
              tech={['Django', 'MySQL', 'Python']}
              icon={<Icons.Terminal />}
            />
            <ProjectCard 
              title="Pneumonia Analyzer" 
              category="Machine Learning"
              desc="Image analysis system for pneumonia detection. Tested multiple neural network models, achieving 86.7% accuracy."
              tech={['TensorFlow', 'Python', 'ML']}
              icon={<Icons.Cpu />}
            />
            <ProjectCard 
              title="Secure Chat (AES)" 
              category="Networking"
              desc="Multi-user chat room utilizing AES encryption for TCP/UDP communications, ensuring end-to-end data privacy."
              tech={['Python', 'AES', 'Networking']}
              icon={<Icons.Shield />}
            />
            <ProjectCard 
              title="Arduino Security" 
              category="Embedded IoT"
              desc="Sensor-based security system using microcontrollers to monitor door activity with time-stamping logic."
              tech={['C++', 'Arduino', 'Sensors']}
              icon={<Icons.Cpu />}
            />
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-32">
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter italic uppercase mb-20">04/ Education.</h2>
          <div className="space-y-6">
            <EduItem 
              degree="B.E in Computer Science" 
              org="Pimpri Chinchwad College of Engineering & Research"
              year="2023 - 2027"
              status="Current"
              details="Specializing in resilient systems and network protocols."
            />
            <EduItem 
              degree="Higher Secondary Certificate (12th)" 
              org="Science Stream (PCM)"
              year="2021 - 2023"
              status="Graduated"
              details="Foundational analytical training in Physics, Chemistry, and Mathematics."
            />
            <EduItem 
              degree="Secondary School Certificate (10th)" 
              org="Standard Curriculum"
              year="2019 - 2021"
              status="Graduated"
              details="Consistent academic excellence and development of logical skills."
            />
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-32 border-t border-white/5">
          <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter italic uppercase mb-20">05/ Career.</h2>
          <div className="relative pl-8 lg:pl-12 border-l border-white/10 max-w-5xl">
            <div className="absolute top-0 left-[-6px] w-3 h-3 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(0,243,255,0.5)]"></div>
            
            <div className="mb-16">
              <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight uppercase">Software Engineering Intern</h3>
                  <p className="text-cyan-500 font-black tracking-widest text-[10px] uppercase mt-1">Sagar Defence Engineering</p>
                </div>
                <div className="text-[10px] font-black bg-cyan-500/10 px-4 py-2 rounded text-cyan-400 tracking-[0.2em] uppercase w-fit">
                  Jan 2025 — Feb 2026
                </div>
              </div>
              
              <ul className="space-y-8 text-slate-400 text-sm lg:text-base leading-relaxed">
                <li className="flex gap-4 items-start group">
                  <span className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></span>
                  <span>Optimized data transmission over <strong>TCP and UDP protocols</strong> for high-reliability communications.</span>
                </li>
                <li className="flex gap-4 items-start group">
                  <span className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></span>
                  <span>Engineered multi-user chat rooms utilizing <strong>AES encryption</strong> for end-to-end TCP-based security.</span>
                </li>
                <li className="flex gap-4 items-start group">
                  <span className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></span>
                  <span>Developed desktop interfaces with <strong>Tkinter and PyQt</strong> for real-time visualization of network data.</span>
                </li>
                <li className="flex gap-4 items-start group">
                  <span className="mt-1 text-cyan-500 group-hover:translate-x-1 transition-transform"><Icons.ChevronRight /></span>
                  <span>Architected secure file transfer apps with <strong>key-pairing systems</strong> to ensure sender authenticity.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-32 border-t border-white/5">
          <div className="bg-[#050505] border border-white/5 rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
            
            <h2 className="text-5xl lg:text-9xl font-black text-white tracking-tighter mb-12 italic uppercase leading-none">
              Initialize <br /> Connection.
            </h2>

            {/* Hidden Contact Panel */}
            <div className={`transition-all duration-1000 overflow-hidden ${showContactInfo ? 'max-h-[30rem] opacity-100 mb-12' : 'max-h-0 opacity-0'}`}>
              <div className="bg-[#0a0a0a] border border-cyan-500/20 rounded-[2.5rem] p-10 inline-block text-left shadow-2xl shadow-cyan-500/5">
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group/item">
                    <div className="p-4 bg-cyan-500/10 rounded-2xl text-cyan-400 group-hover/item:scale-110 transition-transform"><Icons.Mail /></div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Email Uplink</p>
                      <p className="text-white font-mono font-bold text-lg">milanladdha@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group/item">
                    <div className="p-4 bg-cyan-500/10 rounded-2xl text-cyan-400 group-hover/item:scale-110 transition-transform"><Icons.Phone /></div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Voice Direct</p>
                      <p className="text-white font-mono font-bold text-lg">+91 9623318017</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group/item">
                    <div className="p-4 bg-cyan-500/10 rounded-2xl text-cyan-400 group-hover/item:scale-110 transition-transform"><Icons.Linkedin /></div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">LinkedIn ID</p>
                      <p className="text-white font-mono font-bold text-xs truncate max-w-[200px] lg:max-w-none">linkedin.com/in/milan-laddha-b73322292/</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-slate-500 mb-16 text-lg max-w-md mx-auto font-medium">Click a node below to reveal full credential data or visit my digital repositories.</p>
            
            <div className="flex justify-center gap-12">
              <a href="https://linkedin.com/in/milan-laddha-b73322292/" target="_blank" className="text-slate-600 hover:text-cyan-400 transition-all transform hover:scale-150" onClick={() => setShowContactInfo(true)}>
                <Icons.Linkedin />
              </a>
              <a href="https://github.com/Milan-Laddha" target="_blank" className="text-slate-600 hover:text-cyan-400 transition-all transform hover:scale-150" onClick={() => setShowContactInfo(true)}>
                <Icons.Github />
              </a>
              <button onClick={() => setShowContactInfo(!showContactInfo)} className={`transition-all transform hover:scale-150 ${showContactInfo ? 'text-cyan-400' : 'text-slate-600 hover:text-cyan-400'}`}>
                <Icons.Mail />
              </button>
            </div>

            <button 
              onClick={() => setShowContactInfo(!showContactInfo)}
              className="mt-20 text-[10px] font-black uppercase tracking-[0.4em] text-slate-700 hover:text-cyan-500 transition-colors block mx-auto"
            >
              {showContactInfo ? '[ Deactivate Uplink ]' : '[ Activate Uplink ]'}
            </button>
          </div>
        </section>

        <footer className="py-20 border-t border-white/5 flex flex-col items-center">
          <div className="text-[10px] text-slate-800 tracking-[0.5em] uppercase font-black mb-4">
            Milan Laddha • Resilient Engineering
          </div>
          <div className="w-16 h-px bg-white/10"></div>
          <p className="mt-8 text-[9px] text-slate-600 uppercase tracking-widest">Powered by React & High-Performance Design</p>
        </footer>
      </main>
    </div>
  );
}

// --- Specialized UI Components ---

function SkillCard({ title, skills, icon }) {
  const Icon = typeof icon === 'function' ? icon : () => icon;
  return (
    <div className="p-10 rounded-[2.5rem] bg-[#080808] border border-white/5 hover:border-cyan-500/20 transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-100 transition-all text-cyan-500 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0">
        <Icon />
      </div>
      <h3 className="text-[11px] font-black text-slate-600 mb-8 uppercase tracking-[0.3em] group-hover:text-cyan-400 transition-colors">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map(s => (
          <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-slate-500 border border-white/5 group-hover:border-cyan-500/30 transition-all font-bold uppercase hover:text-white">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ title, category, desc, tech, icon }) {
  const Icon = typeof icon === 'function' ? icon : () => icon;
  return (
    <div className="p-12 rounded-[3.5rem] bg-[#050505] border border-white/5 hover:border-cyan-500/40 transition-all group flex flex-col h-full relative overflow-hidden shadow-xl">
      <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-100 transition-all transform group-hover:-translate-x-2 group-hover:translate-y-2 text-cyan-500">
        <Icon />
      </div>
      <div className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.3em] mb-4 opacity-50">{category}</div>
      <h3 className="text-3xl font-black text-white mb-6 group-hover:text-cyan-400 transition-colors tracking-tighter">{title}</h3>
      <p className="text-slate-500 mb-10 leading-relaxed text-base flex-grow font-medium">{desc}</p>
      <div className="flex flex-wrap gap-4">
        {tech.map(t => (
          <span key={t} className="text-[9px] font-black text-slate-700 uppercase tracking-[0.2em] bg-white/5 px-4 py-2 rounded-xl border border-white/5 group-hover:border-cyan-500/10">
            # {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function EduItem({ degree, org, year, status, details }) {
  return (
    <div className="p-10 rounded-[2.5rem] bg-[#080808] border border-white/5 hover:border-cyan-500/20 transition-all group flex flex-col lg:flex-row justify-between lg:items-center gap-6">
      <div className="max-w-xl">
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight uppercase">{degree}</h3>
        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1 mb-3">{org}</p>
        <p className="text-sm text-slate-600 font-medium italic">{details}</p>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <div className="text-[10px] font-black bg-white/5 px-4 py-2 rounded-full text-slate-500 tracking-widest uppercase border border-white/5">
          {year}
        </div>
        <div className={`text-[9px] font-black px-4 py-2 rounded-full tracking-widest uppercase ${status === 'Current' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-slate-500/10 text-slate-500 border border-white/5'}`}>
          {status}
        </div>
      </div>
    </div>
  );
}
