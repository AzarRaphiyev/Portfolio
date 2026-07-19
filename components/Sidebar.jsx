"use client";

import { useState } from "react";
import { profile, socials } from "@/lib/data";
import { useLanguage } from "./LanguageContext";

export default function Sidebar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <aside className={`sidebar${open ? " active" : ""}`}>
      <div className="sidebar-info">
        <figure className="avatar-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.avatar} alt="avatar" width="80" />
        </figure>

        <div className="info-content">
          <h1 className="name" title={profile.name}>
            {profile.name}
          </h1>
          <p className="title">{t.title}</p>
        </div>

        <button
          className="info-more-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label={t.showContacts}
        >
          <span>{t.showContacts}</span>
          <ion-icon name="chevron-down"></ion-icon>
        </button>
      </div>

      <div className="sidebar-info-more">
        <div className="separator"></div>

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="mail-outline"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">{t.contactLabels.email}</p>
              <a href={`mailto:${profile.email}`} className="contact-link">
                {profile.email}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="phone-portrait-outline"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">{t.contactLabels.phone}</p>
              <a href={`tel:${profile.phoneHref}`} className="contact-link">
                {profile.phone}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="calendar-outline"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">{t.contactLabels.birthday}</p>
              <time dateTime={profile.birthdayDatetime}>{t.birthday}</time>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="location-outline"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">{t.contactLabels.location}</p>
              <address>{t.location}</address>
            </div>
          </li>
        </ul>

        <div className="separator"></div>

        <ul className="social-list">
          {socials.map((s) => (
            <li className="social-item" key={s.name}>
              <a
                href={s.url}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                <ion-icon name={s.icon}></ion-icon>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
