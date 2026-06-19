import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <main className="main-layout">
      {/* Background Glowing Blobs */}
      <div className="radial-gradients">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="blob-3"></div>
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Page Content */}
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />

      {/* AI Assistant Chatbot */}
      <Chatbot />

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <p className="copyright">
            © {new Date().getFullYear()} Jeevikaa Shri G N. All rights reserved.
          </p>
          <p className="designed-with">
            Built with Next.js, React, & Node.js
          </p>
        </div>
      </footer>

      <style>{`
        .main-layout {
          min-height: 100vh;
          position: relative;
        }

        .footer {
          border-top: 1px solid var(--border-color);
          padding: 2.5rem 0;
          background: rgba(8, 7, 13, 0.9);
          margin-top: 4rem;
        }

        .footer-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .designed-with {
          font-weight: 500;
          background: linear-gradient(135deg, var(--accent-purple), var(--accent-cyan));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        @media (max-width: 600px) {
          .footer-container {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
}
