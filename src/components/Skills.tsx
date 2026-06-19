"use client";

import React, { useState } from "react";

interface SkillItem {
  name: string;
  level: string;
  rating: number; // out of 100 for visual bars
}

interface SkillCategory {
  title: string;
  colorClass: string;
  skills: SkillItem[];
}

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories: SkillCategory[] = [
    {
      title: "Languages & Frontend",
      colorClass: "brown",
      skills: [
        { name: "JavaScript", level: "Expert", rating: 95 },
        { name: "TypeScript", level: "Expert", rating: 92 },
        { name: "React.js", level: "Expert", rating: 90 },
        { name: "Next.js", level: "Advanced", rating: 88 },
        { name: "Redux / Toolkit", level: "Advanced", rating: 85 }
      ]
    },
    {
      title: "Backend & Architecture",
      colorClass: "dark",
      skills: [
        { name: "Node.js", level: "Expert", rating: 95 },
        { name: "Express.js", level: "Expert", rating: 90 },
        { name: "REST APIs", level: "Expert", rating: 95 },
        { name: "Microservices", level: "Advanced", rating: 85 }
      ]
    },
    {
      title: "Databases & Storage",
      colorClass: "grey",
      skills: [
        { name: "SQL", level: "Advanced", rating: 88 },
        { name: "MongoDB", level: "Advanced", rating: 90 },
        { name: "Oracle Database", level: "Advanced", rating: 85 },
        { name: "MySQL", level: "Advanced", rating: 87 }
      ]
    },
    {
      title: "DevOps & Cloud Systems",
      colorClass: "gold",
      skills: [
        { name: "Docker", level: "Intermediate", rating: 75 },
        { name: "Oracle Cloud Infrastructure (OCI)", level: "Advanced", rating: 82 },
        { name: "Oracle Integration Cloud (OIC)", level: "Advanced", rating: 85 },
        { name: "Git / VCS", level: "Advanced", rating: 90 }
      ]
    },
    {
      title: "Generative AI & LLMs",
      colorClass: "brown-accent",
      skills: [
        { name: "Generative AI Solutions", level: "Advanced", rating: 85 },
        { name: "Large Language Models", level: "Advanced", rating: 82 },
        { name: "Claude Ecosystem", level: "Expert", rating: 90 },
        { name: "Cursor / AI Tools", level: "Expert", rating: 92 }
      ]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title"><span className="gradient-text">Technical Skills</span></h2>
          <p className="section-subtitle">A technical breakdown of my proficiencies and engineering tools.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className={`skills-card glass-panel border-${category.colorClass}`}>
              <h3 className={`category-title text-${category.colorClass}`}>{category.title}</h3>
              
              <div className="skills-list">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx} 
                    className="skill-item"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}</span>
                    </div>
                    <div className="skill-progress-bg">
                      <div 
                        className={`skill-progress-fill fill-${category.colorClass} ${hoveredSkill === skill.name ? "active" : ""}`}
                        style={{ width: `${skill.rating}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .skills-section {
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 2rem;
        }

        .skills-card {
          padding: 2.25rem;
          transition: all var(--transition-normal);
        }

        .category-title {
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 2rem;
          letter-spacing: -0.01em;
        }

        /* Category Accents */
        .text-brown { color: var(--accent-brown); }
        .text-dark { color: var(--accent-dark); }
        .text-grey { color: var(--accent-grey); }
        .text-gold { color: var(--accent-gold); }
        .text-brown-accent { color: #a67c52; }

        .border-brown:hover {
          border-color: rgba(140, 98, 57, 0.4);
          box-shadow: 0 8px 30px rgba(140, 98, 57, 0.08);
        }
        .border-dark:hover {
          border-color: rgba(17, 16, 15, 0.4);
          box-shadow: 0 8px 30px rgba(17, 16, 15, 0.06);
        }
        .border-grey:hover {
          border-color: rgba(74, 71, 68, 0.4);
          box-shadow: 0 8px 30px rgba(74, 71, 68, 0.06);
        }
        .border-gold:hover {
          border-color: rgba(197, 168, 128, 0.4);
          box-shadow: 0 8px 30px rgba(197, 168, 128, 0.08);
        }
        .border-brown-accent:hover {
          border-color: rgba(166, 124, 82, 0.4);
          box-shadow: 0 8px 30px rgba(166, 124, 82, 0.08);
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
        }

        .skill-name {
          color: var(--text-primary);
          font-weight: 600;
        }

        .skill-level {
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .skill-progress-bg {
          height: 6px;
          background: rgba(140, 98, 57, 0.05);
          border-radius: 10px;
          overflow: hidden;
        }

        .skill-progress-fill {
          height: 100%;
          border-radius: 10px;
          transition: transform var(--transition-slow) ease-out;
        }

        .fill-brown {
          background: linear-gradient(90deg, var(--accent-brown), var(--accent-gold));
        }
        .fill-dark {
          background: linear-gradient(90deg, var(--accent-dark), var(--accent-grey));
        }
        .fill-grey {
          background: linear-gradient(90deg, var(--accent-grey), var(--text-muted));
        }
        .fill-gold {
          background: linear-gradient(90deg, var(--accent-gold), #e5d5c0);
        }
        .fill-brown-accent {
          background: linear-gradient(90deg, #a67c52, var(--accent-gold));
        }

        .skill-progress-fill.active {
          filter: brightness(1.1);
          box-shadow: 0 0 8px rgba(140, 98, 57, 0.15);
        }

        @media (max-width: 500px) {
          .skills-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
