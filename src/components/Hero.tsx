"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import profileImg from "../public/IMG_5024.jpeg";

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const period = 2000;
  const toRotate = [
    "AI-driven Full Stack Developer",
    "Software Developer",
  ];

  useEffect(() => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];

    const tick = () => {
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === fullText) {
        setTimeout(() => setIsDeleting(true), period);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(tick, isDeleting ? 75 : 150);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge pulse-glow">Available for Work</div>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">Jeevikaa Shri G N</span>
          </h1>
          <h2 className="hero-subtitle">
            I am a <span className="typing-cursor">{text}</span>
          </h2>
          <p className="hero-description">
            Full Stack Software Engineer skilled in React.js, Next.js, Node.js, TypeScript,
            Express.js, SQL/NoSQL databases, Docker, and cloud integrations. Experienced in
            building scalable web applications, REST APIs, microservices, and enterprise
            integrations. Passionate about leveraging AI and modern technologies to deliver
            reliable, high-performance solutions.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection("contact")}>
              Hire Me
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection("projects")}>
              View Projects
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow-sphere"></div>
          <div className="profile-wrap">
            <Image
              src={profileImg}
              alt="profile"
              width={180}
              height={180}
              quality={100}
              className="profile-img"
              priority
            />
          </div>
          <div className="orbit orbit-1"></div>
          <div className="orbit orbit-2"></div>
          <div className="orbit orbit-3"></div>
          <div className="tech-tag t-node">Node.js</div>
          <div className="tech-tag t-react">React.js</div>
          <div className="tech-tag t-ts">TypeScript</div>
          <div className="tech-tag t-api">REST API</div>
          <div className="tech-tag t-micro">Microservices</div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 8rem;
          padding-bottom: 4rem;
          position: relative;
          overflow: hidden;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          max-width: 650px;
        }

        .badge {
          display: inline-block;
          padding: 0.35rem 0.85rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-brown);
          border: 1px solid rgba(140, 98, 57, 0.2);
          border-radius: 9999px;
          background: rgba(140, 98, 57, 0.05);
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .hero-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .hero-subtitle {
          font-size: 2rem;
          color: var(--text-secondary);
          font-weight: 500;
          margin-bottom: 1.5rem;
          min-height: 3rem;
        }

        .typing-cursor {
          position: relative;
          color: var(--text-primary);
        }

        .typing-cursor::after {
          content: "|";
          animation: blink 0.75s step-end infinite;
          color: var(--accent-brown);
        }

        @keyframes blink {
          from, to { color: transparent }
          50% { color: var(--accent-brown); }
        }

        .hero-description {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2.5rem;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
        }

        .btn {
          padding: 0.8rem 1.8rem;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
          font-family: var(--font-body);
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent-brown), var(--accent-dark));
          border: none;
          color: white;
          box-shadow: 0 4px 14px rgba(140, 98, 57, 0.15);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(140, 98, 57, 0.3);
        }

        .btn-secondary {
          background: rgba(140, 98, 57, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        .btn-secondary:hover {
          background: rgba(140, 98, 57, 0.06);
          border-color: rgba(140, 98, 57, 0.2);
          transform: translateY(-2px);
        }

        /* Hero Visual Section */
        .hero-visual {
          position: relative;
          height: 400px;
          width: 400px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .glow-sphere {
          position: absolute;
          width: 240px;
          height: 240px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(140, 98, 57, 0.2) 0%, rgba(140, 98, 57, 0) 60%);
          filter: blur(25px);
          opacity: 0.7;
          animation: pulse 4s ease-in-out infinite alternate;
          display: block;
          z-index: 2;
          pointer-events: none;
        }

        .profile-wrap {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 3;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          box-shadow: 0 10px 40px rgba(0,0,0,0.18);
          border: 5px solid rgba(255,255,255,0.9);
          background: transparent;
        }

        .profile-wrap :global(img) {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          display: block !important;
          image-rendering: crisp-edges;
        }

        .orbit {
          position: absolute;
          border-radius: 50%;
          border: 1px dashed rgba(255, 255, 255, 0.1);
          animation: spin infinite linear;
        }

        .orbit-1 {
          width: 260px;
          height: 260px;
          animation-duration: 20s;
        }

        .orbit-2 {
          width: 340px;
          height: 340px;
          animation-duration: 30s;
          animation-direction: reverse;
        }

        .orbit-3 {
          width: 420px;
          height: 420px;
          animation-duration: 45s;
        }

        .tech-tag {
          position: absolute;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: 30px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          box-shadow: var(--glass-shadow);
          backdrop-filter: var(--glass-blur);
          animation: float-tag 6s ease-in-out infinite;
        }

        .t-node {
          top: 15%;
          left: 5%;
          animation-delay: 0s;
        }

        .t-react {
          top: 25%;
          right: 5%;
          animation-delay: 1.5s;
        }

        .t-api {
          bottom: 20%;
          right: 10%;
          animation-delay: 2.5s;
        }

        .t-ts {
          bottom: 18%;
          left: 12%;
          animation-delay: 3.5s;
        }

        .t-micro {
          bottom: 5%;
          right: 20%;
          animation-delay: 4.5s;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0% { transform: scale(1) rotate(0deg); filter: blur(15px); }
          100% { transform: scale(1.15) rotate(45deg); filter: blur(25px); }
        }

        @keyframes float-tag {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        /* Responsiveness */
        @media (max-width: 900px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }

          .hero-content {
            margin: 0 auto;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-visual {
            margin: 0 auto;
            width: 300px;
            height: 300px;
          }

          .orbit-1 { width: 200px; height: 200px; }
          .orbit-2 { width: 260px; height: 260px; }
          .orbit-3 { width: 320px; height: 320px; }
          .t-node { top: 10%; left: 0%; }
          .t-react { top: 15%; right: -5%; }
          .t-cloud { bottom: 10%; left: 0%; }
          .t-ts { bottom: 10%; right: 5%; }
        }

        @media (max-width: 500px) {
          .hero-title { font-size: 2.5rem; }
          .hero-subtitle { font-size: 1.5rem; min-height: 2.2rem; }
          .hero-buttons { flex-direction: column; width: 100%; }
          .btn { width: 100%; }
        }
      `}</style>
    </section>
  );
}
