"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { projectFilters, projects } from "@/lib/data";
import ProjectVisual from "./ProjectVisual";
import { ArrowRight, ArrowUpRight } from "./Icons";

const filterCounts = projectFilters.reduce((counts, filter) => {
  counts[filter.id] =
    filter.id === "all"
      ? projects.length
      : projects.filter((project) => project.type === filter.id).length;
  return counts;
}, {});

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [galleryProject, setGalleryProject] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const gridRef = useRef(null);
  const screenshotDialogRef = useRef(null);

  const visibleProjects = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.type === filter),
    [filter],
  );

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".project-card");
    if (!cards?.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" },
    );

    cards.forEach((card) => {
      if (!card.classList.contains("is-visible")) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [filter]);

  useEffect(() => {
    if (!galleryProject) return;

    const dialog = screenshotDialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [galleryProject]);

  const handlePointerMove = (event) => {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  };

  const openGallery = (project) => {
    setGalleryIndex(0);
    setGalleryProject(project);
  };

  const moveGallery = (offset) => {
    setGalleryIndex((current) => {
      const count = galleryProject.screenshots.length;
      return (current + offset + count) % count;
    });
  };

  return (
    <section className="section" id="work">
      <div className="shell">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span>04</span>
              A few things I&apos;ve made
            </p>
            <h2 className="section-title">
              Selected <em>work.</em>
            </h2>
          </div>
          <p className="section-note">
            Different challenges, same goal: make something useful, usable and
            worth using.
          </p>
        </div>

        <div className="projects-toolbar" data-reveal>
          <div className="filters" role="group" aria-label="Filter projects by type">
            {projectFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter${filter === item.id ? " is-active" : ""}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span>{filterCounts[item.id]}</span>
              </button>
            ))}
          </div>
          <p className="projects-count" aria-live="polite">
            Showing {String(visibleProjects.length).padStart(2, "0")} of{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {visibleProjects.map((project, index) => (
            <article
              className="project-card"
              key={project.number}
              style={{ "--delay": `${(index % 2) * 70}ms` }}
              onMouseMove={handlePointerMove}
            >
              <ProjectVisual project={project} />

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <div className="project-meta-end">
                    {project.status && (
                      <span className="project-status">{project.status}</span>
                    )}
                    <span>
                      {project.number} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.features?.length > 0 && (
                  <div className="project-feature-block">
                    <span className="project-feature-label">
                      {project.featureLabel || "Features"}
                    </span>
                    <ul className="project-features">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.role && (
                  <p className="project-role">
                    <span>Role</span>
                    {project.role}
                  </p>
                )}

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {(project.screenshots?.length ||
                  project.liveUrl ||
                  project.sourceUrl) && (
                  <div className="project-links">
                    {project.screenshots?.length > 0 && (
                      <button
                        className="project-link"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => openGallery(project)}
                      >
                        View screenshots ({project.screenshots.length})
                        <ArrowRight />
                      </button>
                    )}
                    {project.liveUrl && (
                      <a
                        className="project-link"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.liveLabel || "Live preview"}
                        <ArrowUpRight />
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        className="project-link"
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Source code
                        <ArrowUpRight />
                      </a>
                    )}
                  </div>
                )}
                {project.accessNote && (
                  <p className="project-access-note">{project.accessNote}</p>
                )}
              </div>
            </article>
          ))}
        </div>

        {galleryProject && (
          <dialog
            ref={screenshotDialogRef}
            className="screenshot-dialog"
            aria-labelledby="screenshot-dialog-title"
            onClose={() => setGalleryProject(null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                screenshotDialogRef.current?.close();
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") moveGallery(-1);
              if (event.key === "ArrowRight") moveGallery(1);
            }}
          >
            <div className="screenshot-dialog-content">
              <div className="screenshot-dialog-header">
                <div>
                  <p className="eyebrow">Project screenshots</p>
                  <h2 id="screenshot-dialog-title">{galleryProject.title}</h2>
                </div>
                <button
                  className="screenshot-dialog-close"
                  type="button"
                  onClick={() => screenshotDialogRef.current?.close()}
                >
                  Close
                </button>
              </div>

              <div className="screenshot-image-stage">
                <Image
                  src={galleryProject.screenshots[galleryIndex]}
                  alt={`${galleryProject.title} screenshot ${galleryIndex + 1} of ${galleryProject.screenshots.length}`}
                  fill
                  sizes="(max-width: 760px) 94vw, 1100px"
                  className="screenshot-dialog-image"
                  unoptimized
                />
              </div>

              <div className="screenshot-dialog-controls">
                <button
                  className="screenshot-dialog-nav"
                  type="button"
                  onClick={() => moveGallery(-1)}
                  aria-label="Previous screenshot"
                >
                  <ArrowRight className="screenshot-previous-icon" />
                  Previous
                </button>
                <span aria-live="polite">
                  {String(galleryIndex + 1).padStart(2, "0")} /{" "}
                  {String(galleryProject.screenshots.length).padStart(2, "0")}
                </span>
                <button
                  className="screenshot-dialog-nav"
                  type="button"
                  onClick={() => moveGallery(1)}
                  aria-label="Next screenshot"
                >
                  Next
                  <ArrowRight />
                </button>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}
