"use client";

import { useState } from "react";
import { filters, projects } from "@/lib/data";
import { useLanguage } from "./LanguageContext";

function ProjectCard({ project }) {
  const inner = (
    <>
      <figure className="project-img">
        {project.url && (
          <div className="project-item-icon-box">
            <ion-icon name="eye-outline"></ion-icon>
          </div>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.image} alt={project.title} loading="lazy" />
      </figure>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-category">{project.category}</p>
    </>
  );

  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <div className="project-card">{inner}</div>
  );
}

export default function Portfolio({ active }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState("All");
  const [selectOpen, setSelectOpen] = useState(false);

  // Display label for a canonical filter key (only "All" changes per language).
  const labelFor = (key) => (key === "All" ? t.portfolio.filterAll : key);

  const matches = (project) =>
    selected === "All" || project.category === selected;

  const pick = (value) => {
    setSelected(value);
    setSelectOpen(false);
  };

  return (
    <article className={`portfolio${active ? " active" : ""}`}>
      <header>
        <h2 className="h2 article-title">{t.portfolio.title}</h2>
      </header>

      <section className="projects">
        {/* Desktop filter buttons */}
        <ul className="filter-list">
          {filters.map((f) => (
            <li className="filter-item" key={f}>
              <button
                className={selected === f ? "active" : ""}
                onClick={() => setSelected(f)}
              >
                {labelFor(f)}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile filter select */}
        <div className="filter-select-box">
          <button
            className={`filter-select${selectOpen ? " active" : ""}`}
            onClick={() => setSelectOpen((v) => !v)}
          >
            <div className="select-value">{labelFor(selected)}</div>
            <div className="select-icon">
              <ion-icon name="chevron-down"></ion-icon>
            </div>
          </button>

          <ul className="select-list">
            {filters.map((f) => (
              <li className="select-item" key={f}>
                <button onClick={() => pick(f)}>{labelFor(f)}</button>
              </li>
            ))}
          </ul>
        </div>

        <ul className="project-list">
          {projects.map((project) => (
            <li
              className={`project-item${matches(project) ? " active" : ""}`}
              key={project.title}
              data-category={project.category}
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
