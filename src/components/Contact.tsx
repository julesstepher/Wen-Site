"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";
import type { Content } from "@/content/pt";

type Field = "name" | "email" | "topic" | "message";

// TODO: ligar o envio (Supabase + e-mail @wencorporate.com) quando o endereço existir.
// Até lá, o formulário só valida e avisa que o envio ainda não está ativo.
export function Contact({ contact, dark = false }: { contact: Content["contact"]; dark?: boolean }) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState(false);
  const f = contact.fields;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Partial<Record<Field, string>> = {};
    if (!String(data.get("name") ?? "").trim()) next.name = contact.errors.name;
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? ""))) next.email = contact.errors.email;
    if (!data.get("topic")) next.topic = contact.errors.topic;
    if (!String(data.get("message") ?? "").trim()) next.message = contact.errors.message;
    setErrors(next);
    setNotice(Object.keys(next).length === 0);
  }

  const input =
    "mt-2 w-full rounded-xl border border-mist bg-white px-4 py-3.5 text-base text-graphite placeholder:text-stone transition-colors focus:border-forest focus:outline-none";

  const err = (k: Field) =>
    errors[k] ? (
      <p id={`erro-${k}`} className="mt-2 text-sm font-medium text-food">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section id="contato" className={dark ? "bg-ink text-white" : "bg-sand"}>
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-24 lg:px-0 lg:py-32">
        <Reveal>
          <p className={`eyebrow ${dark ? "text-mint" : "text-forest"}`}>{contact.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.12] lg:text-5xl">{contact.title}</h2>
          <p className={`mt-6 max-w-[440px] text-lg leading-relaxed ${dark ? "text-white/65" : "text-stone"}`}>{contact.text}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-[24px] bg-white p-8 text-graphite lg:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {f.name.label}
                <input
                  name="name"
                  autoComplete="name"
                  placeholder={f.name.placeholder}
                  className={input}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "erro-name" : undefined}
                />
                {err("name")}
              </label>
              <label className="block text-sm font-medium">
                {f.email.label}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={f.email.placeholder}
                  className={input}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "erro-email" : undefined}
                />
                {err("email")}
              </label>
            </div>
            <label className="block text-sm font-medium">
              {f.org.label}
              <input name="org" autoComplete="organization" placeholder={f.org.placeholder} className={input} />
            </label>
            <label className="block text-sm font-medium">
              {f.topic.label}
              <select
                name="topic"
                defaultValue=""
                className={input}
                aria-invalid={!!errors.topic}
                aria-describedby={errors.topic ? "erro-topic" : undefined}
              >
                <option value="" disabled>
                  {f.topic.placeholder}
                </option>
                {f.topic.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              {err("topic")}
            </label>
            <label className="block text-sm font-medium">
              {f.message.label}
              <textarea
                name="message"
                rows={4}
                placeholder={f.message.placeholder}
                className={input}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "erro-message" : undefined}
              />
              {err("message")}
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0a2c21]"
            >
              {contact.submit}
            </button>
            <p role="status" aria-live="polite" className="text-sm font-medium text-forest">
              {notice ? contact.notReady : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
