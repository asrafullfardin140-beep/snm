"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { siteConfig } from "@/content/site";

type Fields = {
  desc: string;
  tender: string;
  name: string;
  co: string;
  email: string;
  phone: string;
  loc: string;
};

const STEP_NAMES = ["Who it’s for", "What you need", "Timing and budget", "Details and files", "Contact"];
const STEP_SHORT = ["Who", "Need", "Timing", "Details", "Contact"];

const NEED_COM = [
  { label: "Millwork package", sub: "Priced from your drawings" },
  { label: "Reception or feature desk", sub: "A one-off centrepiece" },
  { label: "Feature wall", sub: "Wood, resin or lit panels" },
  { label: "Retail fixtures", sub: "Displays, cash wraps, shelving" },
  { label: "Full interior fit-out", sub: "Coordinated with your trades" },
  { label: "Something else", sub: "Tell us in the next steps" },
];

const NEED_RES = [
  { label: "Kitchen", sub: "Cabinets, island, counters" },
  { label: "Vanity or bath", sub: "Made to your room" },
  { label: "Closet", sub: "Walk-in or reach-in" },
  { label: "Built-in or media wall", sub: "Shelving, panelling, storage" },
  { label: "Resin table or piece", sub: "River tables and more" },
  { label: "Something else", sub: "Tell us in the next steps" },
];

/**
 * Five-step quote wizard.
 * Submits to NEXT_PUBLIC_FORM_ENDPOINT when set; otherwise demo success mode.
 */
export function QuoteWizard() {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [still, setStill] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [who, setWho] = useState("");
  const [need, setNeed] = useState("");
  const [when, setWhen] = useState("");
  const [budget, setBudget] = useState("");
  const [pref, setPref] = useState("Email");
  const [files, setFiles] = useState<string[]>([]);
  const [v, setV] = useState<Fields>({
    desc: "",
    tender: "",
    name: "",
    co: "",
    email: "",
    phone: "",
    loc: "",
  });
  const [err, setErr] = useState({ name: "", email: "" });
  const timer = useRef<number | null>(null);

  const isCom = who === "com";
  const whoLabel = who === "com" ? "A business" : who === "res" ? "My home" : "";
  const stepCls = still ? "q-step" : `q-step ${dir === "back" ? "q-in-back" : "q-in"}`;

  const go = (next: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    setDir(next < step ? "back" : "fwd");
    setStill(false);
    setStep(next);
    if (typeof window !== "undefined" && window.scrollY > 260) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const pickThen = (apply: () => void, nextStep?: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    setStill(true);
    apply();
    if (nextStep) timer.current = window.setTimeout(() => go(nextStep), 420);
  };

  const picks = [
    whoLabel && { v: whoLabel, step: 1 },
    need && { v: need, step: 2 },
    when && { v: when, step: 3 },
    budget && { v: budget, step: 3 },
  ]
    .filter(Boolean)
    .filter((p) => (p as { step: number }).step < step) as { v: string; step: number }[];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const e2 = { name: "", email: "" };
    if (!v.name) e2.name = "Please add your name so we know who to reply to.";
    if (!v.email) e2.email = "Please add your email. Your confirmation goes there.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
      e2.email = "That email looks incomplete. Check for a typo, like a missing @ or .com.";
    }
    if (e2.name || e2.email) {
      setErr(e2);
      setStill(true);
      window.setTimeout(() => {
        document.getElementById(e2.name ? "q-name" : "q-email")?.focus();
      }, 30);
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";
    const done = () => {
      setSending(false);
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Empty endpoint = demo mode (matches original HTML FORM_ENDPOINT = '').
    if (!endpoint) {
      setErr(e2);
      setSendError("");
      done();
      return;
    }

    setSending(true);
    setSendError("");
    setStill(true);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ who, need, when, budget, pref, files, ...v }),
      });
      if (!res.ok) throw new Error("send failed");
      done();
    } catch {
      setSending(false);
      setStill(true);
      setSendError(`We couldn’t send your project just now. Please try again, or call us at ${siteConfig.phone}.`);
    }
  };

  const Check = () => (
    <span className="mark">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M2.5 6.2l2.3 2.3 4.7-4.9" />
      </svg>
    </span>
  );

  return (
    <section className="s q-page" style={{ paddingTop: 72 }}>
      <div className="w g q-wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.75fr) minmax(0, 1fr)", gap: 40, alignItems: "start" }}>
        <div className="qf q-card" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {sent ? (
            <div className="q-step" style={{ display: "flex", flexDirection: "column", gap: 28, padding: "40px 0" }}>
              <span className="q-done" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M2.5 6.2l2.3 2.3 4.7-4.9" />
                </svg>
              </span>
              <h1 className="d1">Thank you{v.name ? `, ${v.name.split(" ")[0]}` : ""}.</h1>
              <p className="lede" style={{ color: "var(--ink-2)" }}>
                Your project is with us. A confirmation is on its way to {v.email || "your inbox"}, and our team will reply within a few business days with questions and a budget range.
              </p>
              <dl className="q-recap">
                {[
                  { k: "For", v: whoLabel },
                  { k: "Project", v: need },
                  { k: "Timing", v: when },
                  { k: "Budget", v: budget },
                ]
                  .filter((r) => r.v)
                  .map((r) => (
                    <div key={r.k}>
                      <dt className="meta">{r.k}</dt>
                      <dd>{r.v}</dd>
                    </div>
                  ))}
              </dl>
              <div className="stk" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Link className="btn" href="/">
                  Back to home
                </Link>
                <Link className="btn btn-line" href="/services/epoxy">
                  Browse resin pieces
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <h1 className="d1">
                  Tell us about your <span className="sf">project.</span>
                </h1>
                <p className="lede" style={{ color: "var(--ink-2)" }}>
                  Five quick steps, about two minutes. Tap an answer and we move you on.
                </p>
              </div>

              <div className="q-prog" role="group" aria-label="Progress">
                <div className="q-prog-top">
                  <span className="meta num">
                    Step {step} of 5
                  </span>
                  <span className="q-prog-name">{STEP_NAMES[step - 1]}</span>
                </div>
                <ol className="q-steps" aria-hidden="true">
                  {STEP_SHORT.map((name, i) => (
                    <li
                      key={name}
                      className={`q-st${i + 1 < step ? " done" : i + 1 === step ? " now" : ""}`}
                    >
                      <span className="q-dot">{i + 1 < step ? "✓" : String(i + 1)}</span>
                      <span className="q-sn">{name}</span>
                    </li>
                  ))}
                </ol>
                {picks.length > 0 && (
                  <div className="q-picks" aria-label="Your answers so far">
                    {picks.map((k) => (
                      <button
                        key={k.v}
                        type="button"
                        className="q-pick"
                        onClick={() => go(k.step)}
                        aria-label={`Change: ${k.v}`}
                      >
                        {k.v}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 36 }}>
                {step === 1 && (
                  <fieldset className={stepCls}>
                    <legend className="d3">Who is the project for?</legend>
                    <div className="q-grid q-grid-2">
                      {[
                        {
                          id: "com",
                          label: "A business",
                          sub: "Contractor, designer, developer or business owner.",
                          img: "/media/install-crew.webp",
                        },
                        {
                          id: "res",
                          label: "My home",
                          sub: "Kitchen, bath, closet, built-in or a resin piece.",
                          img: "/media/kit1.webp",
                        },
                      ].map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          className={`tile${who === o.id ? " on" : ""}`}
                          aria-pressed={who === o.id}
                          onClick={() =>
                            pickThen(() => {
                              setWho(o.id);
                              if (o.id !== who) setNeed("");
                            }, 2)
                          }
                        >
                          <span className="tile-img">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={o.img} alt="" />
                          </span>
                          <span className="tile-body">
                            <span className="d4">{o.label}</span>
                            <span className="p" style={{ fontSize: 15 }}>
                              {o.sub}
                            </span>
                          </span>
                          <Check />
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className={stepCls}>
                    <legend className="d3">What do you need?</legend>
                    <div className="q-grid q-grid-3">
                      {(isCom ? NEED_COM : NEED_RES).map((o) => (
                        <button
                          key={o.label}
                          type="button"
                          className={`tile${need === o.label ? " on" : ""}`}
                          aria-pressed={need === o.label}
                          onClick={() => pickThen(() => setNeed(o.label), 3)}
                        >
                          <span className="tile-body">
                            <span className="d5">{o.label}</span>
                            <span className="p" style={{ fontSize: 14 }}>
                              {o.sub}
                            </span>
                          </span>
                          <Check />
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}

                {step === 3 && (
                  <fieldset className={stepCls}>
                    <legend className="d3">Timing and budget</legend>
                    <div className="q-group">
                      <span className="meta q-label" id="q-when-l">
                        When do you need it?
                      </span>
                      <div className="q-chips" role="group" aria-labelledby="q-when-l">
                        {["Within 1 month", "1 to 3 months", "3 to 6 months", "Just planning"].map((label) => (
                          <button
                            key={label}
                            type="button"
                            className={`q-chip${when === label ? " on" : ""}`}
                            aria-pressed={when === label}
                            onClick={() =>
                              pickThen(() => setWhen(label), budget ? 4 : undefined)
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="q-group">
                      <span className="meta q-label" id="q-budget-l">
                        Budget range
                      </span>
                      <div className="q-chips" role="group" aria-labelledby="q-budget-l">
                        {["Not sure yet", "Under $10,000", "$10,000 to $30,000", "$30,000 to $75,000", "Over $75,000"].map(
                          (label) => (
                            <button
                              key={label}
                              type="button"
                              className={`q-chip${budget === label ? " on" : ""}`}
                              aria-pressed={budget === label}
                              onClick={() =>
                                pickThen(() => setBudget(label), when ? 4 : undefined)
                              }
                            >
                              {label}
                            </button>
                          ),
                        )}
                      </div>
                      <span className="hint">A range helps us suggest the right materials. It doesn&apos;t lock you in.</span>
                    </div>
                  </fieldset>
                )}

                {step === 4 && (
                  <fieldset className={stepCls}>
                    <legend className="d3">
                      Details and files <span className="q-opt">Optional</span>
                    </legend>
                    <div className="field">
                      <label htmlFor="q-desc">Describe the project</label>
                      <textarea
                        id="q-desc"
                        rows={4}
                        placeholder="Sizes, materials you like, anything that matters to you"
                        value={v.desc}
                        onChange={(e) => setV({ ...v, desc: e.target.value })}
                      />
                    </div>
                    <label className="q-drop" htmlFor="q-files">
                      <input
                        id="q-files"
                        type="file"
                        multiple
                        accept=".pdf,.dwg,.jpg,.jpeg,.png"
                        onChange={(e) =>
                          setFiles(Array.from(e.target.files || []).map((f) => f.name))
                        }
                      />
                      <span className="d5">
                        {files.length
                          ? `${files.length} file${files.length === 1 ? "" : "s"} added`
                          : "Add drawings, photos or inspiration"}
                      </span>
                      <span className="p" style={{ fontSize: 14 }}>
                        {files.length
                          ? `${files.slice(0, 3).join(", ")}${files.length > 3 ? ` and ${files.length - 3} more` : ""}`
                          : "PDF, DWG, JPG or PNG, up to [25 MB] each. Tap to choose files."}
                      </span>
                    </label>
                    {isCom && (
                      <div className="field">
                        <label htmlFor="q-tender">Tender closing date, if any</label>
                        <input
                          id="q-tender"
                          type="date"
                          value={v.tender}
                          onChange={(e) => setV({ ...v, tender: e.target.value })}
                        />
                      </div>
                    )}
                  </fieldset>
                )}

                {step === 5 && (
                  <fieldset className={stepCls}>
                    <legend className="d3">How do we reach you?</legend>
                    <div className="q-fields">
                      <div className={`field${err.name ? " bad" : ""}`}>
                        <label htmlFor="q-name">Full name</label>
                        <input
                          id="q-name"
                          type="text"
                          autoComplete="name"
                          value={v.name}
                          aria-invalid={!!err.name}
                          aria-describedby="q-name-e"
                          onChange={(e) => setV({ ...v, name: e.target.value })}
                        />
                        <span className="q-err" id="q-name-e" role="alert">
                          {err.name}
                        </span>
                      </div>
                      {isCom && (
                        <div className="field">
                          <label htmlFor="q-co">Company</label>
                          <input
                            id="q-co"
                            type="text"
                            autoComplete="organization"
                            value={v.co}
                            onChange={(e) => setV({ ...v, co: e.target.value })}
                          />
                        </div>
                      )}
                      <div className={`field${err.email ? " bad" : ""}`}>
                        <label htmlFor="q-email">Email</label>
                        <input
                          id="q-email"
                          type="email"
                          autoComplete="email"
                          value={v.email}
                          aria-invalid={!!err.email}
                          aria-describedby="q-email-e"
                          onChange={(e) => setV({ ...v, email: e.target.value })}
                        />
                        <span className="q-err" id="q-email-e" role="alert">
                          {err.email}
                        </span>
                      </div>
                      <div className="field">
                        <label htmlFor="q-phone">Phone</label>
                        <input
                          id="q-phone"
                          type="tel"
                          autoComplete="tel"
                          value={v.phone}
                          onChange={(e) => setV({ ...v, phone: e.target.value })}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="q-loc">Project location</label>
                        <input
                          id="q-loc"
                          type="text"
                          autoComplete="address-level2"
                          placeholder="City or postal code"
                          value={v.loc}
                          onChange={(e) => setV({ ...v, loc: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="q-group">
                      <span className="meta q-label" id="q-pref-l">
                        Best way to reach you
                      </span>
                      <div className="q-chips" role="group" aria-labelledby="q-pref-l">
                        {["Email", "Phone call", "Text message"].map((label) => (
                          <button
                            key={label}
                            type="button"
                            className={`q-chip${pref === label ? " on" : ""}`}
                            aria-pressed={pref === label}
                            onClick={() => setPref(label)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </fieldset>
                )}

                {sendError && (
                  <p className="q-send-err" role="alert">
                    {sendError}
                  </p>
                )}

                <div className="q-nav">
                  {step > 1 ? (
                    <button type="button" className="q-back" onClick={() => go(Math.max(1, step - 1))}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <path d="M14 8H3M7 4L3 8l4 4" />
                      </svg>
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="p" style={{ fontSize: 14 }}>
                      Takes about two minutes.
                    </span>
                  )}
                  {((step === 2 && need) || (step === 3 && when && budget) || step === 4) && (
                    <button type="button" className="btn q-next" onClick={() => go(Math.min(5, step + 1))}>
                      <span>Continue</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <path d="M2 8h11M9 4l4 4-4 4" />
                      </svg>
                    </button>
                  )}
                  {step === 5 && (
                    <button type="submit" className="btn q-next" disabled={sending}>
                      <span>{sending ? "Sending…" : "Send my project"}</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                        <path d="M2 8h11M9 4l4 4-4 4" />
                      </svg>
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>

        <aside className="q-side">
          <figure className="q-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/stock/stock-workshop.webp" alt="A craftsperson planing a wooden board in the SnM workshop" loading="lazy" />
            <figcaption>
              <span className="meta">{siteConfig.shortName}</span>
              <span className="q-photo-t">{siteConfig.tagline}</span>
              <ul className="q-trust">
                <li>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 8.4l3.2 3.2L13 4.6" />
                  </svg>
                  Reply within a few business days
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 8.4l3.2 3.2L13 4.6" />
                  </svg>
                  Site visit by appointment
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 8.4l3.2 3.2L13 4.6" />
                  </svg>
                  Licensed and insured
                </li>
              </ul>
            </figcaption>
          </figure>
          <div className="q-box">
            <h2 className="d4">What happens next</h2>
            <ol className="q-next-l">
              <li>
                <span>1</span>We confirm we&apos;ve received it the same day.
              </li>
              <li>
                <span>2</span>We reply within a few business days with questions and a budget range.
              </li>
              <li>
                <span>3</span>We book a site visit or a call.
              </li>
            </ol>
          </div>
          <div className="q-box q-talk">
            <h2 className="d4">Prefer to talk?</h2>
            <a href={siteConfig.phoneHref} className="q-tel">
              {siteConfig.phone}
            </a>
            <a href={siteConfig.emailHref}>{siteConfig.email}</a>
            <span className="p" style={{ fontSize: 15 }}>
              Weekdays, by appointment
            </span>
            <p className="p" style={{ fontSize: 13, margin: "6px 0 0" }}>
              We only use your details to reply about this project.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
