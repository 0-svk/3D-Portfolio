import { useEffect } from "react";
import "./PortfolioSections.css";

const sections = {
  about: {
    number: "01",
    title: "ABOUT ME",
    subtitle: "S VENKATA KRISHNA — FULL STACK SOFTWARE ENGINEER",
    description:
      "Full Stack Software Engineer specializing in Java, ReactJS, and Python, with a strong focus on cloud-managed applications, network telemetry systems, and GenAI/RAG workflows. Computer Science graduate experienced in scalable database design, query optimization, and end-to-end feature validation.",
    details: [
      "B.Tech Computer Science",
      "AWS Solutions Architect – Associate",
      "AWS Cloud Practitioner",
      "MERN Full Stack (Ethnus)"
    ],
    links: [
      { label: "LINKEDIN", url: "https://www.linkedin.com/in/vkrishnasama/" },
      { label: "GITHUB", url: "https://github.com/0-svk" }
    ]
  },

  skills: {
    number: "02",
    title: "TECHNICAL SKILLS",
    subtitle: "MY TECHNOLOGY STACK",
    groups: [
      {
        name: "Core Languages",
        items: ["Java", "Python", "JavaScript", "C++", "SQL"]
      },
      {
        name: "Frontend",
        items: ["ReactJS", "HTML", "CSS", "jQuery", "AJAX"]
      },
      {
        name: "Backend & Cloud",
        items: ["Spring Boot", "Microservices", "REST APIs", "Node.js", "Flask", "AWS"]
      },
      {
        name: "Databases",
        items: ["MySQL", "MongoDB", "SQLite", "Pinecone Vector DB"]
      },
      {
        name: "AI & Automation",
        items: ["Generative AI", "LLMs", "LangChain", "RAG", "GitHub Copilot", "MS Copilot"]
      },
      {
        name: "Networking & Testing",
        items: ["Network Monitoring", "Telemetry Analysis", "Cypress", "API Validation", "Git"]
      }
    ]
  },

  experience: {
    number: "03",
    title: "EXPERIENCE",
    subtitle: "MY PROFESSIONAL JOURNEY",
    entries: [
      {
        role: "Software Engineer",
        company: "Tata Consultancy Services • Jul 2025 – Present",
        description:
          "Collaborating with cross-functional teams to migrate legacy enterprise mainframe applications into scalable Java-based microservices. Architecting modern backend components, optimizing database query efficiency, and driving validation for critical business functionality."
      },
      {
        role: "AI & Python Flask Intern",
        company: "Tata Consultancy Services • Feb 2025 – Mar 2025",
        description:
          "Designed and implemented AI-driven backend workflows using Python and Flask, partnering with UI and backend teams to rapidly prototype and deliver integrated consumer-facing web applications."
      }
    ]
  },

  projects: {
    number: "04",
    title: "PROJECTS",
    subtitle: "THINGS I'VE BUILT",
    entries: [
      {
        name: "Wireless-Ready Network Performance Monitoring & Incident Management",
        description:
          "Java, Spring Boot, ReactJS, Python, MySQL — Multi-tier networking platform with a ReactJS dashboard and Spring Boot REST APIs for device inventory, real-time latency/packet-loss telemetry, and threshold-based alerts. Accelerated development by 30% using GitHub & Microsoft Copilot."
      },
      {
        name: "IntelliRAG — Multi-Domain AI Knowledge Assistant",
        description:
          "Python, LangChain, Hugging Face, Pinecone — Retrieval-Augmented Generation (RAG) pipeline pairing Hugging Face embeddings with Pinecone Vector Database for low-latency, grounded responses across technical domains."
      },
      {
        name: "Interactive 3D Developer Portfolio",
        description:
          "React, Three.js, React Three Fiber — Interactive 3D web showcase featuring a Bugatti model, smooth camera transitions, and a YouTube-powered soundtrack player."
      }
    ]
  },

  contact: {
    number: "05",
    title: "CONTACT",
    subtitle: "LET'S CONNECT",
    description:
      "Open to software engineering opportunities in full-stack development, cloud-native architecture, and AI-driven systems.",
    details: [
      "Email: svkseducation@gmail.com",
      "Phone: +91 8309211881"
    ],
    links: [
      { label: "LINKEDIN", url: "https://www.linkedin.com/in/vkrishnasama/" },
      { label: "GITHUB", url: "https://github.com/0-svk" }
    ]
  }
};

const navigation = [
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" }
];

export default function PortfolioSections({
  activeSection,
  isFreeRoam,
  onSelect,
  onHome,
  onFreeRoam
}) {
  const data = activeSection ? sections[activeSection] : null;
  const currentIndex = navigation.findIndex((item) => item.id === activeSection);

  const handlePrev = () => {
    if (currentIndex === -1) {
      onSelect(navigation[navigation.length - 1].id);
    } else {
      const prevIndex = (currentIndex - 1 + navigation.length) % navigation.length;
      onSelect(navigation[prevIndex].id);
    }
  };

  const handleNext = () => {
    if (currentIndex === -1) {
      onSelect(navigation[0].id);
    } else {
      const nextIndex = (currentIndex + 1) % navigation.length;
      onSelect(navigation[nextIndex].id);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="sections-container">
      {isFreeRoam ? (
        <div className="free-roam-hud">
          <span className="free-roam-hint">
            DRAG TO ORBIT • SCROLL TO ZOOM • RIGHT-CLICK TO PAN
          </span>
          <button
            className="free-roam-home-btn"
            onClick={onHome}
            title="Return to homepage"
          >
            ← HOME
          </button>
        </div>
      ) : (
        <nav className="section-navigation">
          <button
            className={!activeSection ? "section-link active" : "section-link"}
            onClick={onHome}
            title="Return to homepage"
          >
            HOME
          </button>

          <span className="nav-divider" />

          {navigation.map((item) => (
            <button
              key={item.id}
              className={
                activeSection === item.id
                  ? "section-link active"
                  : "section-link"
              }
              onClick={() =>
                onSelect(activeSection === item.id ? null : item.id)
              }
            >
              {item.label}
            </button>
          ))}


          
        </nav>
      )}

      {/* Left & Right Section Arrows flanking the 3D Car */}
      {data && (
        <>
          <button
            className="side-section-arrow left"
            onClick={handlePrev}
            title="Previous section"
            aria-label="Previous section"
          >
            &#8592;
          </button>

          <button
            className="side-section-arrow right"
            onClick={handleNext}
            title="Next section"
            aria-label="Next section"
          >
            &#8594;
          </button>
        </>
      )}

      {data && (
        <section key={activeSection} className="section-panel">
          <div className="section-panel-body">
            <button
              className="section-close"
              onClick={onHome}
              aria-label="Close section"
            >
              ×
            </button>

            <span className="section-number">
              {data.number} / 05
            </span>

            <p className="section-subtitle">
              {data.subtitle}
            </p>

            <h2>{data.title}</h2>

            {data.description && (
              <p className="section-description">
                {data.description}
              </p>
            )}

            {data.details && (
              <div className="section-details">
                {data.details.map((item) => (
                  <span key={item} className="detail-item">
                    {item}
                  </span>
                ))}
              </div>
            )}
            {data.links && (
              <div className="section-social-links">
                {data.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link-btn"
                  >
                    <span>{link.label}</span>
                    <span className="social-arrow">↗</span>
                  </a>
                ))}
              </div>
            )}
            {data.groups && (
              <div className="skill-groups">
                {data.groups.map((group) => (
                  <div key={group.name} className="skill-group">
                    <h3>{group.name}</h3>
                    <div className="skill-tags">
                      {group.items.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {data.entries && (
              <div className="section-entries">
                {data.entries.map((entry) => (
                  <article
                    key={entry.role || entry.name}
                    className="section-entry"
                  >
                    <h3>{entry.role || entry.name}</h3>

                    {entry.company && (
                      <span className="entry-company">
                        {entry.company}
                      </span>
                    )}

                    <p>{entry.description}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="section-footer">
            <button className="section-nav-btn prev" onClick={handlePrev}>
              <span className="nav-arrow">&#8592;</span>
              <span>PREV</span>
            </button>

            <button className="section-nav-btn home-btn" onClick={onHome}>
              HOME
            </button>

            <button className="section-nav-btn next" onClick={handleNext}>
              <span>NEXT</span>
              <span className="nav-arrow">&#8594;</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}