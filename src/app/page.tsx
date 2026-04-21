"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = ["about", "education", "experience", "skills", "certifications", "organizations", "contact"];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "certifications", label: "Certifications" },
    { id: "organizations", label: "Organizations" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-lg shadow-xl rounded-full px-6 py-3 border border-white/20">
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[#0F131A] text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center pt-12">
            <div className="w-56 h-56 mx-auto mb-8 rounded-full overflow-hidden shadow-2xl border-4 border-[#0F131A]">
              <Image
                src="/profile.jpg"
                alt="Laurentius Taruna Djaja"
                width={400}
                height={400}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Laurentius Taruna Djaja
            </h1>
            <p className="text-2xl text-blue-300 mb-2">DevOps Engineer | Cloud Infrastructure Engineer</p>
            <p className="text-lg text-slate-400 mb-2">Technology Architect @ Binus Group IT Division</p>
            <p className="text-slate-500 mb-8">Fresh Graduate - Class of 2026 | GPA: 3.89/4.0</p>
            <div className="flex justify-center gap-4 mt-8">
              <a href="https://github.com/Laurentiustd" target="_blank" className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full transition backdrop-blur-sm border border-white/20">
                GitHub
              </a>
              <a href="https://id.linkedin.com/in/laurentiustarunadjaja" target="_blank" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full transition">
                LinkedIn
              </a>
              <a href="mailto:laurentius.djaja@binus.ac.id" className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full transition backdrop-blur-sm border border-white/20">
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 max-w-5xl mx-auto px-6 scroll-mt-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-10 border border-slate-100">
          <p className="text-slate-600 text-lg leading-relaxed text-center max-w-3xl mx-auto">
            I am a fresh graduate in Information Systems (Class of 2026) with hands-on experience in 
            <span className="text-blue-600 font-semibold"> DevOps</span>, 
            <span className="text-blue-600 font-semibold"> IT infrastructure</span>, and 
            <span className="text-blue-600 font-semibold"> software engineering</span>. 
            Despite being an early-career professional, I have been actively involved in real-world enterprise projects, 
            including cloud infrastructure, Kubernetes orchestration, Infrastructure as Code (Terraform & Ansible), 
            CI/CD practices, and system monitoring. I am highly motivated to bridge development and operations by 
            delivering scalable, reliable, and efficient infrastructure solutions.
          </p>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white scroll-mt-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Education</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100 hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Bachelor of Information Systems</h3>
                  <p className="text-blue-600 font-medium">Binus University</p>
                  <p className="text-slate-500">2022 – 2026</p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-blue-600">3.89</span>
                  <p className="text-slate-500">/4.0 GPA</p>
                  <p className="text-slate-500 text-sm">146 Credits</p>
                </div>
              </div>
              <p className="text-slate-600 mt-3">Focus: DevOps, IT Infrastructure, Software Engineering</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800">Computer Network Engineering</h3>
              <p className="text-slate-600">SMK Santo Fransiskus Asisi</p>
              <p className="text-slate-500">2019 – 2022</p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section id="experience" className="py-24 max-w-5xl mx-auto px-6 scroll-mt-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border-l-4 border-blue-600 hover:shadow-2xl transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-800">Technology Architect Staff</h3>
                <p className="text-blue-600 font-medium">Binus Group IT Division</p>
              </div>
              <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Current</span>
            </div>
            <p className="text-slate-500 mb-4">March 2025 – Present</p>
            <ul className="text-slate-600 space-y-2">
              <li>🎯 Lead POC for SmartBoard, Software Asset Management, Firewall + SD-WAN, File Sharing Solution</li>
              <li>🔧 Research Infrastructure as Code with Terraform & Ansible for Managing Kubernetes</li>
              <li>☁️ Lead POC for Cloud Provider Alternative, WiFi Authentication, Scrubbing Center (DDoS Prevention)</li>
              <li>📡 Research Service Mesh with Istio & GitOps with ArgoCD</li>
              <li>☸️ Established Kubernetes deployment standards & CI/CD pipelines</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-purple-500 hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-slate-800">Junior Software Engineer (Technology Architect)</h3>
            <p className="text-purple-600 font-medium">Binus Group IT Division</p>
            <p className="text-slate-500 mb-4">March 2024 – March 2025</p>
            <ul className="text-slate-600 space-y-2">
              <li>⚖️ Lead POC for Load Balancer</li>
              <li>🏗️ Best practices for multihoming network architecture</li>
              <li>☸️ Kubernetes container orchestration & external load balancer for on-premises</li>
              <li>📊 Monitoring with Grafana, Prometheus, Uptime Kuma, Tempo</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-slate-400 hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-slate-800">Network Engineer Intern</h3>
            <p className="text-slate-600 font-medium">PT. Xapiens Teknologi Indonesia</p>
            <p className="text-slate-500 mb-4">August 2021 – October 2021</p>
            <ul className="text-slate-600 space-y-2">
              <li>📈 Real-time network bandwidth analysis & monitoring</li>
              <li>📊 Weekly/monthly network reports</li>
              <li>🖥️ Dashboard creation: Cacti, Grafana, Zabbix</li>
              <li>🔐 Fortinet VPN, Cisco Packet Tracer</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 scroll-mt-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {["Kubernetes", "Docker", "Terraform", "Ansible", "DevOps", "Cloud Computing", "IT Infrastructure", "Software Engineering", "CI/CD", "GitOps", "ArgoCD", "Istio", "Grafana", "Prometheus", "AWS", "Azure", "Linux", "Git", "Network Engineering", "CKA"].map((skill) => (
              <span key={skill} className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium backdrop-blur-sm transition border border-white/10">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-24 max-w-5xl mx-auto px-6 scroll-mt-32">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-2xl shadow-xl hover:scale-105 transition">
            <h3 className="text-lg font-bold">CKA</h3>
            <p className="text-blue-200">Building and Maintaining Kubernetes</p>
            <p className="text-blue-300 text-sm mt-2">Pilar Teknologi Solusi</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-700 text-white p-6 rounded-2xl shadow-xl hover:scale-105 transition">
            <h3 className="text-lg font-bold">AWS Cloud Practitioner</h3>
            <p className="text-orange-200">Cloud Fundamentals</p>
            <p className="text-orange-300 text-sm mt-2">Amazon Web Services</p>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white p-6 rounded-2xl shadow-xl hover:scale-105 transition">
            <h3 className="text-lg font-bold">Azure AI-900</h3>
            <p className="text-blue-200">AI Fundamentals</p>
            <p className="text-blue-300 text-sm mt-2">Microsoft</p>
          </div>
          <div className="bg-gradient-to-br from-slate-600 to-slate-800 text-white p-6 rounded-2xl shadow-xl hover:scale-105 transition">
            <h3 className="text-lg font-bold">MTA</h3>
            <p className="text-slate-300">Microsoft Technology Associate</p>
            <p className="text-slate-400 text-sm mt-2">Microsoft</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-6 rounded-2xl shadow-xl hover:scale-105 transition">
            <h3 className="text-lg font-bold">Front-End Development</h3>
            <p className="text-green-200">Mini Bootcamp</p>
            <p className="text-green-300 text-sm mt-2">Dibimbing.id</p>
          </div>
        </div>
      </section>

      {/* Organizations */}
      <section id="organizations" className="py-24 bg-white scroll-mt-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Organizations</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-100">
            <h3 className="text-2xl font-bold text-slate-800">Bina Nusantara Computer Club (BNCC)</h3>
            <p className="text-purple-600 font-medium mb-4">Activist, Member & Java Praetorian | November 2022 – June 2024</p>
            <ul className="text-slate-600 space-y-2">
              <li>📣 Media Partner Staff - BNCC TechnoTalk II</li>
              <li>📝 Publication & Registration Committee - BNCC Opening Season 2023</li>
              <li>💻 Front-End Developer - Registration website (PHP Laravel)</li>
              <li>📚 Java Praetorian - Taught 20+ students (basic, OOP, JavaFX)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white scroll-mt-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
          <p className="text-blue-100 text-lg mb-8">Feel free to reach out for collaborations or questions!</p>
          <a href="mailto:laurentius.djaja@binus.ac.id" className="inline-block px-10 py-4 bg-white text-blue-600 text-lg font-semibold rounded-full hover:scale-105 transition shadow-xl">
            Contact Me
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center">
        <p>© 2026 Laurentius Taruna Djaja. Built with Next.js</p>
      </footer>
    </div>
  );
}