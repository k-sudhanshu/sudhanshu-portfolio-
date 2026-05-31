"use client";
import { useState } from "react";
import Section from "@/components/ui/Section";
import type { Profile } from "@/lib/types";

export default function Contact({ profile }: { profile: Profile }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    botcheck: "",
  });

  const links = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "github.com/k-sudhanshu", href: profile.links.github },
    { label: "linkedin.com/in/sudhanshu3010", href: profile.links.linkedin },
  ];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { error?: string };
      if (res.ok) {
        setStatus("ok");
        setForm({ name: "", email: "", message: "", botcheck: "" });
      } else {
        setStatus("err");
        setErrorMsg(data.error ?? "Something went wrong.");
      }
    } catch {
      setStatus("err");
      setErrorMsg("Network error — try again or email me directly.");
    }
  }

  return (
    <Section
      id="contact"
      label="Contact"
      title="Let's build something."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 -mt-4 pb-8">
        <div className="space-y-5">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="block font-mono text-[15px] md:text-[17px] text-[var(--accent)] hover:opacity-80 transition-opacity duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>

        <form onSubmit={onSubmit} className="surface-card rounded-2xl p-6 md:p-8 space-y-4">
          <input
            type="text"
            name="botcheck"
            value={form.botcheck}
            onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.value }))}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
          />
          {(["name", "email", "message"] as const).map((field) => (
            <div key={field}>
              <label className="font-mono text-[10px] text-[var(--text3)] uppercase tracking-wider">
                {field}
              </label>
              {field === "message" ? (
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="input-field resize-none"
                />
              ) : (
                <input
                  required
                  type={field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [field]: e.target.value }))
                  }
                  className="input-field"
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary w-full justify-center disabled:opacity-50"
          >
            {status === "loading" ? "Sending…" : "Send message"}
          </button>
          {status === "ok" && (
            <p className="font-mono text-[11px] text-[var(--accent)]">
              Message sent — I&apos;ll reply soon.
            </p>
          )}
          {status === "err" && (
            <p className="font-mono text-[11px] text-[#ff6b6b] leading-relaxed">
              {errorMsg}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
