"use client";

import { serviceIcons } from "@/lib/data";
import { useLanguage } from "./LanguageContext";

export default function About({ active }) {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <article className={`about${active ? " active" : ""}`}>
      <header>
        <h2 className="h2 article-title">{about.title}</h2>
      </header>

      <section className="about-text">
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="service">
        <h3 className="h3 service-title">{about.servicesTitle}</h3>

        <ul className="service-list">
          {about.services.map((service, i) => (
            <li className="service-item" key={service.title}>
              <div className="service-icon-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={serviceIcons[i] || serviceIcons[0]}
                  alt="icon"
                  width="40"
                />
              </div>
              <div className="service-content-box">
                <h4 className="h4 service-item-title">{service.title}</h4>
                <p className="service-item-text">{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
