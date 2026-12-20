
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "../projects/project.scss";

interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  shortDescription: string;
  coverImage: string;
  year: string;
  order?: number;
  published: boolean;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch projects from MongoDB
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProjects() {
      try {
        const response = await fetch("/api/project", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch projects");
        }

        const data = await response.json();

        setProjects(data.projects || []);
      } catch (err) {
        if (
          err instanceof Error &&
          err.name !== "AbortError"
        ) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProjects();

    return () => controller.abort();
  }, []);

  const project = projects[active];

  // Loading
  if (loading) {
    return (
      <section className="projects">
        <div className="projects__container">
          Loading projects...
        </div>
      </section>
    );
  }

  // Error
  if (error) {
    return (
      <section className="projects">
        <div className="projects__container">
          {error}
        </div>
      </section>
    );
  }

  // Empty database
  if (!project) {
    return (
      <section className="projects">
        <div className="projects__container">
          No projects available.
        </div>
      </section>
    );
  }

  return (
    <section className="projects">
      <div className="projects__container">

        <div className="projects__heading">
          <span>SELECTED WORK</span>
          <h2>Projects & Experiments</h2>
        </div>

        <div className="projects__layout">

          {/* Left project list */}
          <div className="projects__list">
            <span className="projects__list-label">
              EXPLORE PROJECTS
            </span>

            {projects.map((item, index) => (
              <button
                key={item.slug}
                className={`projects__item ${
                  active === index ? "active" : ""
                }`}
                onClick={() => setActive(index)}
              >
                <span className="projects__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="projects__item-title">
                  {item.title}
                </span>

                <span className="projects__arrow">
                  →
                </span>
              </button>
            ))}
          </div>

          {/* Right featured project */}
          <div className="projects__display">

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.slug}
                className="projects__featured"
                initial={{ opacity: 0, x: 45 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -45 }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >

                {/* Clickable project image */}
                <Link
                  href={`/test/${project.slug}`}
                  className="projects__image"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                  />
                </Link>

                <div className="projects__details">

                  <div className="projects__meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.shortDescription}</p>

                </div>

              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
