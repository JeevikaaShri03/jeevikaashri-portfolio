"use client";

import React, { useState } from "react";

interface ProjectDetail {
  title: string;
  client: string;
  frontEnd: string;
  backEnd: string;
  techStack: string[];
  teamSize: number;
  metric: string;
  metricLabel: string;
  description: string[];
}

export default function Projects() {
  const [filterTech, setFilterTech] = useState<string>("All");

  const projects: ProjectDetail[] = [
    {
      title: "Oracle Fusion Cloud Integration",
      client: "Darwish Holdings",
      frontEnd: "Next.js",
      backEnd: "Oracle Database, OCI",
      techStack: ["Node.js", "TypeScript", "Express.js", "Oracle Integration Cloud (OIC)", "Next.js", "Oracle DB", "OCI"],
      teamSize: 4,
      metric: "5,000+",
      metricLabel: "Excel Records Ingested Automatically",
      description: [
        "Developed scalable backend microservices automating Excel data ingestion into Oracle Fusion Cloud.",
        "Architected secure REST APIs for end-to-end validation, transformation, and insertion via OIC.",
        "Implemented Docker-based containerization to ensure consistent deployments across environments.",
        "Leveraged Oracle Database for data integrity enforcement, structured error handling, and query performance optimization."
      ]
    },
    {
      title: "Rolex Wishlist",
      client: "Darwish Holdings",
      frontEnd: "React.js",
      backEnd: "Node.js, MongoDB",
      techStack: ["React.js", "Node.js", "TypeScript", "MongoDB", "Redux", "Express.js"],
      teamSize: 2,
      metric: "Real-time",
      metricLabel: "CEO Approval Dashboard",
      description: [
        "Engineered an internal request and approval workflow system for managing Rolex watch requests across retail stores.",
        "Designed responsive UI with controlled dropdowns and client-side validation to enforce data accuracy.",
        "Built a real-time CEO approval dashboard enabling one-click authorization with live status tracking.",
        "Implemented role-based access control to separate store staff and management workflows securely."
      ]
    },
    {
      title: "Archive Solutions",
      client: "Data Migration Project",
      frontEnd: "Next.js",
      backEnd: "Node.js, Oracle SQL, MySQL",
      techStack: ["Next.js", "Node.js", "Express.js", "TypeScript", "Oracle SQL", "MySQL", "OCI Object Storage"],
      teamSize: 3,
      metric: "0%",
      metricLabel: "Data Loss During Migration",
      description: [
        "Designed and executed end-to-end data migration pipelines to transfer historical records from Oracle SQL to MySQL with full validation.",
        "Integrated OCI Object Storage for secure attachment handling, report management, and access control.",
        "Built responsive frontend screens using Next.js to support operational workflows post-migration.",
        "Ensured data consistency, referential integrity, and zero data loss throughout the migration lifecycle."
      ]
    },
    {
      title: "Online Test Application",
      client: "Full Stack Development",
      frontEnd: "React.js, Redux Toolkit",
      backEnd: "Node.js, MongoDB",
      techStack: ["React.js", "Node.js", "TypeScript", "MongoDB", "Redux Toolkit", "Zod"],
      teamSize: 4,
      metric: "Optimized",
      metricLabel: "Query Performance & Code Splitting",
      description: [
        "Contributed to full stack development of an online assessment platform using React, Node.js, and MongoDB.",
        "Implemented secure user authentication, schema-based form validation using Zod, and global state management via Redux Toolkit.",
        "Developed RESTful APIs with optimized database queries to support concurrent users and scalable workflows.",
        "Enhanced UI performance and responsiveness through code splitting, lazy loading, and component optimization."
      ]
    },
    {
      title: "Sync Application",
      client: "Backend Optimization",
      frontEnd: "—",
      backEnd: "Node.js, Oracle SQL",
      techStack: ["Node.js", "Oracle SQL", "TypeScript", "REST APIs"],
      teamSize: 2,
      metric: "+40%",
      metricLabel: "Query Retrieval Speed Increase",
      description: [
        "Built high-performance backend sync services using Node.js and Oracle SQL focused on throughput and low-latency data retrieval.",
        "Identified and resolved critical performance bottlenecks, significantly reducing application response time.",
        "Optimized complex SQL queries, improving data retrieval speed by 40%.",
        "Ensured reliable and consistent data synchronization through structured error handling and retry mechanisms."
      ]
    }
  ];

  // Extract all unique technologies for the filter
  const allTechs = ["All", "Node.js", "TypeScript", "React.js", "Next.js", "MongoDB", "Oracle SQL", "OCI"];

  const filteredProjects = filterTech === "All" 
    ? projects 
    : projects.filter(p => p.techStack.includes(filterTech));

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title"><span className="gradient-text">Featured Projects</span></h2>
          <p className="section-subtitle">A curation of core enterprise integrations and full-stack solutions.</p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-container">
          {allTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => setFilterTech(tech)}
              className={`filter-btn ${filterTech === tech ? "active" : ""}`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="card-top">
                <span className="client-tag">{project.client}</span>
                <div className="metric-box">
                  <span className="metric-value">{project.metric}</span>
                  <span className="metric-label">{project.metricLabel}</span>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>

              <div className="project-architecture">
                <div>
                  <span className="arch-label">Frontend: </span>
                  <span className="arch-val">{project.frontEnd}</span>
                </div>
                <div>
                  <span className="arch-label">Backend: </span>
                  <span className="arch-val">{project.backEnd}</span>
                </div>
                <div>
                  <span className="arch-label">Team Size: </span>
                  <span className="arch-val">{project.teamSize} developers</span>
                </div>
              </div>

              <div className="bullets-container">
                <ul className="project-bullets">
                  {project.description.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="tech-badges">
                {project.techStack.slice(0, 5).map((tech, idx) => (
                  <span key={idx} className="tech-badge">{tech}</span>
                ))}
                {project.techStack.length > 5 && (
                  <span className="tech-badge-more">+{project.techStack.length - 5} more</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .projects-section {
          position: relative;
          background: rgba(15, 14, 23, 0.2);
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

        .filter-container {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 3rem;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1.2rem;
          border-radius: 30px;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .filter-btn:hover {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .filter-btn.active {
          background: var(--accent-brown);
          color: white;
          border-color: var(--accent-brown);
          box-shadow: 0 4px 12px rgba(140, 98, 57, 0.18);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: 2rem;
        }

        .project-card {
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
          gap: 1rem;
        }

        .client-tag {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-brown);
          background: rgba(140, 98, 57, 0.08);
          padding: 0.3rem 0.75rem;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .metric-box {
          text-align: right;
          display: flex;
          flex-direction: column;
          max-width: 180px;
        }

        .metric-value {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--accent-brown);
          line-height: 1.1;
        }

        .metric-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-top: 0.15rem;
          line-height: 1.3;
        }

        .project-title {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
          font-weight: 700;
        }

        .project-architecture {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-size: 0.85rem;
        }

        .arch-label {
          color: var(--text-muted);
          font-weight: 500;
        }

        .arch-val {
          color: var(--text-secondary);
          font-weight: 600;
        }

        .bullets-container {
          flex-grow: 1;
          margin-bottom: 2rem;
        }

        .project-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .project-bullets li {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
          position: relative;
          padding-left: 1.25rem;
        }

        .project-bullets li::before {
          content: "→";
          position: absolute;
          left: 0;
          color: var(--accent-brown);
          font-weight: bold;
        }

        .tech-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .tech-badge {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.65rem;
          border-radius: 6px;
        }

        .tech-badge-more {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-muted);
          align-self: center;
          margin-left: 0.25rem;
        }

        @media (max-width: 500px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          
          .project-card {
            padding: 1.5rem;
          }

          .card-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }

          .metric-box {
            text-align: left;
          }
        }
      `}</style>
    </section>
  );
}
