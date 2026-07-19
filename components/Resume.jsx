"use client";

import { frontendSkills, backendSkills, resumeSectionIcons } from "@/lib/data";
import { useLanguage } from "./LanguageContext";

function Timeline({ icon, title, items }) {
  return (
    <section className="timeline">
      <div className="title-wrapper">
        <div className="icon-box">
          <ion-icon name={icon}></ion-icon>
        </div>
        <h3 className="h3">{title}</h3>
      </div>

      <ol className="timeline-list">
        {items.map((item) => (
          <li className="timeline-item" key={item.title + item.period}>
            <h4 className="h4 timeline-item-title">{item.title}</h4>
            <span>{item.period}</span>
            {item.text && <p className="timeline-text">{item.text}</p>}
            {item.points && (
              <ul className="timeline-points">
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

function SkillList({ title, skills }) {
  return (
    <section className="skill" style={{ marginTop: "10px" }}>
      <h3 className="h3 skills-title">{title}</h3>
      <ul className="skills-list content-card">
        {skills.map((skill) => (
          <li className="skills-item" key={skill.name}>
            <div className="title-wrapper">
              <h5 className="h5">{skill.name}</h5>
              <data value={skill.value}>{skill.value}%</data>
            </div>
            <div className="skills-progress-bg">
              <div
                className="skills-progress-fill"
                style={{ width: `${skill.value}%` }}
              ></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Resume({ active }) {
  const { t } = useLanguage();
  const { resume } = t;

  return (
    <article className={`resume${active ? " active" : ""}`}>
      <header>
        <h2 className="h2 article-title">{resume.title}</h2>
      </header>

      <Timeline
        icon={resumeSectionIcons.experience}
        title={resume.sections.experience}
        items={resume.experience}
      />
      <Timeline
        icon={resumeSectionIcons.education}
        title={resume.sections.education}
        items={resume.education}
      />
      <Timeline
        icon={resumeSectionIcons.certificates}
        title={resume.sections.certificates}
        items={resume.certificates}
      />

      <SkillList title={resume.sections.frontend} skills={frontendSkills} />
      <SkillList title={resume.sections.backend} skills={backendSkills} />

      <section className="skill" style={{ marginTop: "10px" }}>
        <h3 className="h3 skills-title">{resume.sections.languages}</h3>
        <ul className="language-list content-card">
          {resume.languages.map((lang) => (
            <li className="language-item" key={lang.name}>
              <span className="lang-name">{lang.name}</span>
              <span className="lang-level">{lang.level}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
