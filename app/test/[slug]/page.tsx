import ProjectDocumentation from "@/components/documentation/Projectdocumentation";
import "./project-detail.scss";
import BackButton from "@/components/BackButton";

interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  shortDescription: string;
  docxUrl?: string;
  coverImage?: string;
  gallery?: string[];
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  status?: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ project?: string }>;
}
export default async function ProjectPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const { project: selectedProject } = await searchParams;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/project/${encodeURIComponent(slug)}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    return <main className="project-error">Project not found.</main>;
  }

  const data = await response.json();
  const project: Project = data.project;

  if (!project) {
    return <main className="project-error">Project not found.</main>;
  }

  return (
    <main className="project-page">

      {/* NAVIGATION */}
     <nav className="project-nav">
  <BackButton
    label="← All Projects"
    fallback={`/?project=${selectedProject ?? "0"}`}
    className="project-nav__back"
  />

  <span>ENGINEERING / PROJECTS</span>
</nav>

      {/* HERO */}
      <section className="project-hero">

        <div className="project-hero__top">
          <span className="project-label">
            {project.category}
          </span>

          <span className="project-year">
            {project.year}
          </span>
        </div>

        <h1>{project.title}</h1>

        <h2>{project.subtitle}</h2>

        <p className="project-hero__description">
          {project.shortDescription}
        </p>

        <div className="project-hero__status">
          <span className="status-dot" />
          {project.status || "Project"}
        </div>

        <div className="project-hero__links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live Project ↗
            </a>
          )}
        </div>
      </section>

      {/* COVER IMAGE */}
      {project.coverImage && (
        <section className="project-cover">
          <img src={project.coverImage} alt={project.title} />
          <span className="project-cover__caption">
            PROJECT / {project.id}
          </span>
        </section>
      )}

      {/* PROJECT INFORMATION */}
      <section className="project-information">

        <div className="section-heading">
          <span>01 / OVERVIEW</span>
          <h2>About the Project</h2>
        </div>

        <div className="project-information__content">
          <p>{project.shortDescription}</p>

          <div className="project-information__meta">
            <div>
              <span>PROJECT</span>
              <strong>{project.title}</strong>
            </div>

            <div>
              <span>YEAR</span>
              <strong>{project.year}</strong>
            </div>

            <div>
              <span>CATEGORY</span>
              <strong>{project.category}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      {project.technologies && project.technologies.length > 0 && (
        <section className="project-technologies">

          <div className="section-heading">
            <span>02 / TECH STACK</span>
            <h2>Technologies & Components</h2>
          </div>

          <div className="technology-list">
            {project.technologies.map((tech, index) => (
              <div className="technology-item" key={tech}>
                <span>0{index + 1}</span>
                <strong>{tech}</strong>
                <span>↗</span>
              </div>
            ))}
          </div>

        </section>
      )}

      {/* GALLERY */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="project-gallery">

          <div className="section-heading">
            <span>03 / VISUAL ARCHIVE</span>
            <h2>Project Gallery</h2>
          </div>

          <div className="gallery-grid">
            {project.gallery.map((image, index) => (
              <figure key={`${image}-${index}`}>
                <img
                  src={image}
                  alt={`${project.title} - Gallery ${index + 1}`}
                />
                <figcaption>
                  IMAGE / {String(index + 1).padStart(2, "0")}
                </figcaption>
              </figure>
            ))}
          </div>

        </section>
      )}

      {/* DOCUMENTATION */}
      {project.docxUrl && (
  <section className="project-documentation">
    <div className="section-heading">
      <span>04 / DOCUMENTATION</span>
      <h2>Behind the Engineering</h2>
      <p>
        Detailed documentation of the project's concept, design,
        development process, and technical implementation.
      </p>
    </div>

    <ProjectDocumentation docxUrl={project.docxUrl} />
  </section>
)}

      {/* FOOTER */}
      <footer className="project-footer">
        <span>PRASHANT SUBEDI</span>
        <span>ENGINEERING PORTFOLIO · {project.year}</span>
       
      </footer>

    </main>
  );
}
