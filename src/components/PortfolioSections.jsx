import { useEffect } from "react";
import "./PortfolioSections.css";

const sections = {
  about: {
    number: "01",
    title: "ABOUT ME",
    subtitle: "THE DEVELOPER BEHIND THE MACHINE",
    description:
      "I'm a software developer interested in building scalable backend systems, distributed applications and interactive digital experiences.",
    details: [
      "Software Development",
      "Backend Engineering",
      "Problem Solving"
    ]
  },

  skills: {
    number: "02",
    title: "TECHNICAL SKILLS",
    subtitle: "MY TECHNOLOGY STACK",
    groups: [
      {
        name: "Programming",
        items: ["Java", "C++", "Python"]
      },
      {
        name: "Backend",
        items: ["Spring Boot", "Microservices", "REST APIs"]
      },
      {
        name: "Frontend & 3D",
        items: ["React", "Three.js", "JavaScript"]
      },
      {
        name: "Tools",
        items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code"]
      }
    ]
  },

  experience: {
    number: "03",
    title: "EXPERIENCE",
    subtitle: "MY PROFESSIONAL JOURNEY",
    entries: [
      {
        role: "Software Developer",
        company: "Tata Consultancy Services",
        description:
          "Worked on the GPN project involving migration of legacy COBOL mainframe applications to Java-based microservices."
      },
      {
        role: "AI & Python Intern",
        company: "Tata Consultancy Services",
        description:
          "Worked with Python, Flask and AI-related application development."
      }
    ]
  },

  projects: {
    number: "04",
    title: "PROJECTS",
    subtitle: "THINGS I'VE BUILT",
    entries: [
      {
        name: "Network Performance Monitoring Platform",
        description:
          "A project focused on network monitoring, performance analysis, automation and AI-assisted development."
      },
      {
        name: "AI-Powered RAG Application",
        description:
          "An application exploring retrieval-augmented generation across DSA, AI/ML and boxing knowledge."
      },
      {
        name: "Interactive 3D Portfolio",
        description:
          "An interactive developer portfolio built using React, Three.js and React Three Fiber."
      }
    ]
  },

  contact: {
    number: "05",
    title: "CONTACT",
    subtitle: "LET'S CONNECT",
    description:
      "Interested in software engineering, innovative products and exciting development opportunities.",
    details: [
      "Email: Add your email address",
      "LinkedIn: Add your profile URL",
      "GitHub: Add your GitHub URL"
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
  onSelect,
  onHome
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