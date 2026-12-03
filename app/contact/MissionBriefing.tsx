"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { sendBriefing } from "./actions";
import { track } from "@/lib/analytics";
import { gsap } from "@/lib/gsap";
import { useStore } from "@/lib/store";
import type { getCopy } from "@/lib/content";

type Copy = ReturnType<typeof getCopy>["contact"];
const STEPS = ["name", "email", "missionType", "budget", "timeline", "message"] as const;
type Field = (typeof STEPS)[number];

/** Launch-checklist form: one question per step, progress rail, T-minus counter, rocket on success. */
export function MissionBriefing({ copy, email, services }: { copy: Copy; email: string; services: { id: string; title: string }[] }) {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [pending, start] = useTransition();
  const stepRef = useRef<HTMLDivElement>(null);

  const preset = services.find((s) => s.id === params.get("mission"));
  const {
    register,
    trigger,
    setValue,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", missionType: "", budget: "", timeline: "", message: preset ? `Mission: ${preset.title}\n\n` : "", company: "" },
  });

  const values = useWatch({ control });

  useEffect(() => {
    if (preset)
      setValue("missionType", copy.missionTypes.find((m) => preset.title.toLowerCase().includes(m.split(" ")[0].toLowerCase())) ?? copy.missionTypes.at(-1)!);
  }, [preset, setValue, copy.missionTypes]);

  useEffect(() => {
    stepRef.current?.querySelector<HTMLElement>("input, textarea, [role=radio]")?.focus({ preventScroll: true });
  }, [step]);

  const field: Field = STEPS[step];
  const next = async () => {
    const ok = await trigger(field);
    if (!ok) return;
    track("form_step", { step: step + 1, field });
    setDir(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const onSubmit = handleSubmit((data) => {
    setServerError("");
    start(async () => {
      const res = await sendBriefing(data);
      if (res.ok) {
        track("form_submit", { missionType: data.missionType, budget: data.budget });
        setStatus("sent");
      } else {
        setServerError(res.error);
        if (res.fields) {
          for (const [k, v] of Object.entries(res.fields)) setError(k as Field, { message: v });
          const first = STEPS.findIndex((s) => res.fields?.[s]);
          if (first >= 0) setStep(first);
        }
        setStatus("error");
      }
    });
  });

  if (status === "sent") return <LaunchSuccess title={copy.successTitle} body={copy.successBody} />;

  const choice = (name: "missionType" | "budget" | "timeline", options: readonly string[], label: string) => {
    const value = values[name];
    return (
      <div
        role="radiogroup"
        aria-label={label}
        className="choice-grid"
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
      >
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            className="choice"
            onClick={() => {
              setValue(name, o, { shouldValidate: true });
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") (e.currentTarget.nextElementSibling as HTMLElement | null)?.focus();
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") (e.currentTarget.previousElementSibling as HTMLElement | null)?.focus();
            }}
          >
            <span className="choice-dot" aria-hidden="true" />
            {o}
          </button>
        ))}
      </div>
    );
  };

  const labels: Record<Field, string> = {
    name: copy.steps.name.label,
    email: copy.steps.email.label,
    missionType: copy.steps.type.label,
    budget: copy.steps.budget.label,
    timeline: copy.steps.timeline.label,
    message: copy.steps.message.label,
  };

  return (
    <form className="briefing" onSubmit={(e) => (step < STEPS.length - 1 ? (e.preventDefault(), void next()) : void onSubmit(e))} noValidate>
      <ol className="brief-rail" aria-label="Checklist progress">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "current" : ""} aria-current={i === step ? "step" : undefined}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="brief-rail-label">{labels[s]}</span>
          </li>
        ))}
      </ol>
      <div className="brief-stage panel">
        <p className="mono brief-t">
          {copy.tMinus} {STEPS.length - step} · STEP {step + 1}/{STEPS.length}
        </p>
        <input type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" {...register("company")} />
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={field}
            ref={stepRef}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.35, ease: [0.08, 0.82, 0.17, 1] }}
            className="brief-field"
          >
            {field === "name" && (
              <>
                <label htmlFor="f-name" className="display display-sm brief-q">
                  {labels.name}
                </label>
                <input
                  id="f-name"
                  autoComplete="name"
                  placeholder={copy.steps.name.placeholder}
                  aria-invalid={!!errors.name}
                  aria-describedby="name-err"
                  {...register("name")}
                />
              </>
            )}
            {field === "email" && (
              <>
                <label htmlFor="f-email" className="display display-sm brief-q">
                  {labels.email}
                </label>
                <input
                  id="f-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={copy.steps.email.placeholder}
                  aria-invalid={!!errors.email}
                  aria-describedby="email-err"
                  {...register("email")}
                />
              </>
            )}
            {field === "missionType" && (
              <>
                <p className="display display-sm brief-q">{labels.missionType}</p>
                {choice("missionType", copy.missionTypes, labels.missionType)}
              </>
            )}
            {field === "budget" && (
              <>
                <p className="display display-sm brief-q">{labels.budget}</p>
                {choice("budget", copy.budgets, labels.budget)}
              </>
            )}
            {field === "timeline" && (
              <>
                <p className="display display-sm brief-q">{labels.timeline}</p>
                {choice("timeline", copy.timelines, labels.timeline)}
              </>
            )}
            {field === "message" && (
              <>
                <label htmlFor="f-message" className="display display-sm brief-q">
                  {labels.message}
                </label>
                <textarea
                  id="f-message"
                  rows={6}
                  placeholder={copy.steps.message.placeholder}
                  aria-invalid={!!errors.message}
                  aria-describedby="message-err"
                  {...register("message")}
                />
              </>
            )}
            <p id={`${field}-err`} className="brief-err" role="alert">
              {errors[field]?.message ?? ""}
            </p>
          </motion.div>
        </AnimatePresence>
        {status === "error" && serverError && (
          <p className="brief-err" role="alert">
            {serverError} {copy.error}{" "}
            <a href={`mailto:${email}`} className="link-u">
              {email}
            </a>
          </p>
        )}
        <div className="brief-actions">
          <button type="button" className="btn" onClick={back} disabled={step === 0}>
            ← {copy.back}
          </button>
          {step < STEPS.length - 1 ? (
            <button type="submit" className="btn btn-ignition">
              {copy.next} →
            </button>
          ) : (
            <button type="submit" className="btn btn-ignition" disabled={pending} aria-busy={pending}>
              {pending ? copy.sending : copy.submit} ↑
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

function LaunchSuccess({ title, body }: { title: string; body: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    if (useStore.getState().reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(".rk", { y: 0 }, { y: -4, duration: 0.06, repeat: 10, yoyo: true })
        .fromTo(".rk-flame", { scaleY: 0.3 }, { scaleY: 1.4, duration: 0.3, repeat: 4, yoyo: true }, 0)
        .to(".rk", { y: -window.innerHeight, duration: 1.6, ease: "power3.in" }, 0.6)
        .fromTo(
          ".rk-smoke i",
          { scale: 0, opacity: 0.8 },
          { scale: () => gsap.utils.random(2, 5), x: () => gsap.utils.random(-120, 120), opacity: 0, duration: 2, stagger: 0.03, ease: "expo.out" },
          0.5,
        )
        .from(".launch-copy > *", { opacity: 0, y: 20, stagger: 0.12, duration: 0.8, ease: "expo.out" }, 1.2);
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="launch-success" tabIndex={-1} role="status">
      <div className="rk-pad" aria-hidden="true">
        <div className="rk-smoke">
          {Array.from({ length: 18 }).map((_, i) => (
            <i key={i} />
          ))}
        </div>
        <svg className="rk" viewBox="0 0 60 140">
          <path className="rk-flame" d="M22 112 Q30 140 38 112 Z" fill="var(--ignition)" />
          <path d="M30 4 C44 22 46 50 44 100 L16 100 C14 50 16 22 30 4Z" fill="var(--paper)" />
          <circle cx="30" cy="48" r="7" fill="var(--sky-top)" stroke="var(--ion)" strokeWidth="2" />
          <path d="M16 78 L4 108 L16 100Z M44 78 L56 108 L44 100Z" fill="var(--ignition)" />
          <rect x="18" y="100" width="24" height="10" fill="var(--graphite)" />
        </svg>
      </div>
      <div className="launch-copy">
        <h2 className="display display-md">{title}</h2>
        <p className="lede">{body}</p>
      </div>
    </div>
  );
}
