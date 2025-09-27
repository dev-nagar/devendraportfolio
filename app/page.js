"use client";

export default function Home() {
  const projects = [
    {
      title: "Marketplace App",
      description:
        "A full-stack marketplace using Next.js, Node.js, and MongoDB. Includes user authentication, product listings, and payments.",
      tech: ["Next.js", "Node.js", "MongoDB", "Redux-Saga"],
      link: "https://your-marketplace.vercel.app",
    },
    {
      title: "Admin Panel (Laravel + React Native)",
      description:
        "Built an admin panel in Laravel 11 with React Native mobile app integration for real-time property management.",
      tech: ["Laravel", "React Native", "MySQL"],
      link: "#",
    },
    {
      title: "YouTube Live Overlay System",
      description:
        "Created a dynamic news ticker system using PHP Laravel & MySQL for live YouTube streams with real-time updates.",
      tech: ["Laravel", "MySQL", "Bootstrap"],
      link: "#",
    },
  ];

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1>Devendra Nagar</h1>
          <p>Full-Stack Developer | Next.js | Laravel | React Native</p>
        </div>
      </header>

      {/* Projects */}
      <main className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map((t, i) => (
                  <span key={i} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project →
                </a>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Devendra Nagar. All rights reserved.</p>
      </footer>
    </div>
  );
}
