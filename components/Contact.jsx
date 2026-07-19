"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { useLanguage } from "./LanguageContext";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.6290584701374!2d49.8069311757536!3d40.37274865831544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4030634e4ec45f67%3A0xa1628495e445ab6a!2sDiv%20Academy%20(Elml%C9%99r)!5e0!3m2!1str!2saz!4v1748537395441!5m2!1str!2saz";

export default function Contact({ active }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ fullname: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isValid =
    form.fullname.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.message.trim();

  return (
    <article className={`contact${active ? " active" : ""}`}>
      <header>
        <h2 className="h2 article-title">{t.contact.title}</h2>
      </header>

      <section className="mapbox">
        <figure>
          <iframe
            src={MAP_SRC}
            width="400"
            height="300"
            loading="lazy"
            title="Location map"
          ></iframe>
        </figure>
      </section>

      <section className="contact-form">
        <h3 className="h3 form-title">{t.contact.formTitle}</h3>

        <form
          action={`mailto:${profile.email}`}
          method="POST"
          encType="text/plain"
        >
          <div className="input-wrapper">
            <input
              type="text"
              name="fullname"
              className="form-input"
              placeholder={t.contact.fullname}
              required
              value={form.fullname}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder={t.contact.email}
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            className="form-input"
            placeholder={t.contact.message}
            required
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button className="form-btn" type="submit" disabled={!isValid}>
            <ion-icon name="paper-plane"></ion-icon>
            <span>{t.contact.send}</span>
          </button>
        </form>
      </section>
    </article>
  );
}
