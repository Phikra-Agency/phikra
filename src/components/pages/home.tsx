"use client";

import { ArrowUpRight, ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef, useState, useEffect } from "react";
import { useApp } from "@/stores/use-app";
import { useT } from "@/components/site/use-t";
import { Reveal } from "@/components/site/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { Magnetic } from "@/components/site/magnetic";
import { TheaterScene } from "@/components/site/theater-scene";
import { HeroEffects } from "@/components/site/hero-effects";
import {
  services,
  projects,
  methodSteps,
  categories,
  type Lang,
} from "@/lib/content";

// Three.js is heavy and both scenes sit below the fold: load them after the hero.
const LogoPoints = dynamic(
  () => import("@/components/site/logo-points").then((m) => m.LogoPoints),
  { ssr: false }
);
const DissolvePoints = dynamic(
  () => import("@/components/site/dissolve-points").then((m) => m.DissolvePoints),
  { ssr: false }
);

export function HomePage() {
  const t = useT();
  const lang = useApp((s) => s.lang) as Lang;

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featured = projects.slice(0, 4);
  const cat = (id: string) => categories.find((c) => c.id === id)?.label[lang] ?? id;

  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-end overflow-hidden"
      >
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <TheaterScene />
        </motion.div>

        {/* Voile sombre pour la lisibilité du texte (côté gauche + bas) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(105deg, rgba(5,3,4,0.92) 0%, rgba(5,3,4,0.7) 35%, rgba(5,3,4,0.3) 62%, transparent 100%), linear-gradient(180deg, transparent 50%, rgba(5,3,4,0.85) 100%)",
          }}
          aria-hidden
        />

        {/* Effets cinématiques vivants : particules de poussière + étincelle d’idée */}
        <HeroEffects />

        <motion.div
          className="absolute inset-0"
          style={{ opacity: heroOpacity }}
        />

        <div className="container-px relative z-10 w-full pb-16 pt-28 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-8 bg-crimson" />
            <span className="label-mono">{t("hero.eyebrow")}</span>
          </motion.div>

          <h1 className="hero-script max-w-[22ch] text-[2.5rem] leading-[1.12] min-[360px]:text-[2.85rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6.25rem]">
            <Reveal as="span" className="block" y={18} immediate delay={0.4}>
              {t("hero.title1")}
            </Reveal>
            <Reveal as="span" className="block" y={18} immediate delay={0.8}>
              {t("hero.titleAccent")}
            </Reveal>
          </h1>

          <div className="mt-10 flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="max-w-md text-bone-muted leading-relaxed"
            >
              {t("hero.paragraph")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.9 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.2}>
                <Link href="/contact" className="btn-crimson">
                  {t("hero.cta1")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.2}>
                <Link href="/travaux" className="btn-ghost">
                  {t("hero.cta2")}
                </Link>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          className="container-px absolute bottom-6 left-0 hidden items-center gap-2 md:flex"
        >
          <ArrowDown className="h-3.5 w-3.5 text-crimson-text animate-bounce motion-reduce:animate-none" />
          <span className="label-mono">{t("hero.scroll")}</span>
        </motion.div>
      </section>

      {/* ───────────────────────── APPROACH STRIP ───────────────────────── */}
      <section className="border-b border-line py-8">
        <div className="container-px">
          <div className="film-strip relative overflow-hidden border border-line bg-bg-2 py-5">
            <div className="film-perfs film-perfs-top" aria-hidden />
            <div className="film-perfs film-perfs-bottom" aria-hidden />

            <div className="relative mx-3 grid grid-cols-2 gap-px bg-line md:mx-5 md:grid-cols-4">
              {[
                { num: "05", label: "Expertises" },
                { num: "FR·EN", label: "Bilingue" },
                { num: "CASA", label: "Casablanca" },
                { num: "48h", label: "Réponse devis" },
              ].map((item, i) => (
                <Reveal
                  key={i}
                  delay={i * 0.08}
                  className="film-frame relative bg-ink px-5 py-7 text-center md:px-6 md:text-left"
                >
                  <span
                    className="absolute right-4 top-3 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-bone-dim/70"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="display text-xl text-bone md:text-2xl lg:text-3xl">{item.num}</p>
                  <p className="label-mono mt-1 text-bone-dim">{item.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── INTRO ───────────────────────── */}
      <section className="section py-8 lg:py-12">
        <div className="container-px">
          <SectionLabel number="01/" label={t("intro.label")} />
          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-8" y={20} depth>
              <h2 className="display max-w-[18ch] text-2xl md:text-3xl lg:text-4xl">
                {t("intro.title")}
              </h2>
            </Reveal>
            <Reveal className="md:col-span-4 md:pt-2" delay={0.1}>
              <p className="text-bone-muted">{t("intro.body")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── EXPERTISE ───────────────────────── */}
      <section className="border-t border-line bg-bg-2 py-8 lg:py-12">
        <div className="container-px">
          <SectionLabel number="02/" label={t("expertise.label")} />
          <Reveal className="mt-8">
            <h2 className="display max-w-[14ch] text-2xl md:text-3xl lg:text-4xl">
              {t("expertise.title")}
            </h2>
          </Reveal>

          <ul className="mt-12 border-t border-line">
            {services.map((s, i) => (
              <Reveal key={s.id} as="li" y={12} delay={i * 0.04}>
                <Link
                  href="/expertise"
                  className="group relative grid w-full min-h-[44px] grid-cols-12 items-center gap-4 overflow-hidden border-b border-line py-6 text-left transition-colors hover:bg-elevated/40"
                >
                  {/* Numéro géant en arrière-plan */}
                  <span
                    className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none font-display text-[3rem] font-extrabold leading-none text-crimson-text opacity-0 transition-opacity duration-500 group-hover:opacity-[0.06] md:text-[4rem]"
                    aria-hidden
                  >
                    {s.number}
                  </span>
                  <span className="relative col-span-2 font-mono text-xs uppercase tracking-[0.18em] text-crimson-text md:col-span-1">
                    {s.number}
                  </span>
                  <span className="relative col-span-7 display text-xl transition-colors group-hover:text-crimson-text md:col-span-4 md:text-2xl lg:text-3xl">
                    {s.title[lang]}
                  </span>
                  <span className="relative col-span-12 hidden text-bone-muted md:col-span-6 md:block">
                    {s.tagline[lang]}
                  </span>
                  <span className="relative col-span-3 flex items-center justify-end gap-2 font-mono text-xs uppercase tracking-[0.18em] text-bone-muted group-hover:text-crimson-text md:col-span-1">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────────────────── WORK ───────────────────────── */}
      <section className="section py-8 lg:py-12">
        <div className="container-px">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel number="03/" label={t("work.label")} />
              <Reveal className="mt-6" depth>
                <h2 className="display text-2xl md:text-3xl lg:text-4xl">
                  {t("work.title")}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-bone-muted">{t("work.subtitle")}</p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05} y={28}>
                <Link
                  href={`/travaux/${p.slug}`}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-elevated">
                    <img
                      src={p.cover}
                      alt={p.title[lang]}
                      className="h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                      <div>
                        <p className="label-mono text-bone-dim">
                          {cat(p.category)} — {p.year}
                        </p>
                        <p className="display mt-2 text-xl md:text-2xl">
                          {p.title[lang]}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center border border-line bg-ink/60 text-bone backdrop-blur transition-colors group-hover:border-crimson group-hover:text-crimson-text">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex justify-center" delay={0.1}>
            <Link href="/travaux" className="btn-ghost">
              {t("work.all")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── METHOD ───────────────────────── */}
      <section className="border-t border-line bg-bg-2 py-8 lg:py-12">
        <div className="container-px">
          <SectionLabel number="04/" label={t("method.label")} />
          <Reveal className="mt-8" depth>
            <h2 className="display max-w-[18ch] text-2xl md:text-3xl lg:text-4xl">
              {t("method.title")}
            </h2>
          </Reveal>

          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {methodSteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08} y={20} depth>
                <li className="group relative h-full overflow-hidden border border-line bg-ink p-6">
                  {/* Numéro géant en arrière-plan */}
                  <span
                    className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[4rem] font-extrabold leading-none text-bone opacity-[0.04] transition-opacity duration-500 group-hover:opacity-[0.08]"
                    aria-hidden
                  >
                    {step.number}
                  </span>
                  <span className="relative font-mono text-xs uppercase tracking-[0.18em] text-crimson-text">
                    {step.number}
                  </span>
                  <h3 className="display relative mt-4 text-2xl">{step.title[lang]}</h3>
                  <p className="relative mt-3 text-sm text-bone-muted">{step.text[lang]}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────────────────── LOGO BUILD (points construisent le logo au scroll) ───────────────────────── */}
      <LogoBuildSection />

      {/* ───────────────────────── FAQ ───────────────────────── */}
      <section className="border-t border-line bg-bg-2 py-8 lg:py-12">
        <div className="container-px grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <SectionLabel number="06/" label="FAQ" />
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display mt-6 text-xl md:text-2xl lg:text-3xl">
                {lang === "fr" ? "Questions fréquentes." : "Frequent questions."}
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8 space-y-4">
            {[
              { q: lang === "fr" ? "Combien coûte un projet ?" : "How much does a project cost?", a: lang === "fr" ? "Après un premier échange, nous envoyons un devis adapté au projet." : "After a first conversation, we send a quote for the project." },
              { q: lang === "fr" ? "Quels sont vos délais ?" : "What are your timelines?", a: lang === "fr" ? "Un branding prend 4 à 8 semaines, un site 6 à 12." : "Branding takes 4 to 8 weeks; a website 6 to 12." },
              { q: lang === "fr" ? "Travaillez-vous à distance ?" : "Do you work remotely?", a: lang === "fr" ? "Oui, à distance ou à Casablanca, en français et en anglais." : "Yes, remotely or in Casablanca, in French and English." },
              { q: lang === "fr" ? "Que comprennent vos prestations ?" : "What do your services include?", a: lang === "fr" ? "Stratégie, création, production et déploiement." : "Strategy, creation, production and deployment." },
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <details className="group border border-line">
                  <summary className="flex cursor-pointer items-center justify-between p-5 font-mono text-sm uppercase tracking-wider text-bone transition-colors hover:text-crimson-text">
                    {faq.q}
                    <span className="text-crimson-text transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-bone-muted">
                    {faq.a}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CTA ───────────────────────── */}
      <section className="section py-8 lg:py-12">
        <div className="container-px">
          <Reveal depth>
            <div className="sculptural relative overflow-hidden border border-line bg-bg-2 px-6 py-12 text-center md:px-12 md:py-16">
              {/* Nuage de points 3D avec dissolution (effet escolhadigital) */}
              <DissolvePoints variant="signature" />
              <div className="relative z-10">
                <h2 className="display mx-auto max-w-[14ch] text-2xl md:text-3xl lg:text-4xl">
                  {t("cta.title")}
                </h2>
                <p className="mx-auto mt-6 max-w-md text-bone-muted">
                  {t("cta.subtitle")}
                </p>
                <div className="mt-10 flex justify-center">
                  <Magnetic strength={0.2}>
                    <Link href="/contact" className="btn-crimson">
                      {t("cta.button")}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/** Section dédiée : les petits points construisent le logo PHIKRA au défilement. */
function LogoBuildSection() {
  const lang = useApp((s) => s.lang) as Lang;
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // Le logo se forme plus tôt (0.05→0.45) pour rester visible avant de quitter la zone
  const progress = useTransform(scrollYProgress, [0.05, 0.45], [0, 1]);
  const [p, setP] = useState(0);
  const lastPercent = useRef(-1);

  // Only re-render when the displayed percentage changes, not on every scroll frame.
  useEffect(() => {
    const unsub = progress.on("change", (v) => {
      const percent = Math.round(v * 100);
      if (percent !== lastPercent.current) {
        lastPercent.current = percent;
        setP(v);
      }
    });
    return () => unsub();
  }, [progress]);

  return (
    <section ref={sectionRef} className="relative flex min-h-[80vh] items-center justify-center overflow-hidden border-t border-line bg-bg-2">
      {/* Points 3D qui construisent le logo */}
      <LogoPoints scrollProgress={p} />

      {/* Voile sombre derrière le texte pour garantir la lisibilité */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[8] h-[45%]"
        style={{ background: "linear-gradient(180deg, rgba(5,3,4,0.85) 0%, rgba(5,3,4,0.4) 70%, transparent 100%)" }}
        aria-hidden
      />

      {/* Texte explicatif superposé en haut — libère le centre pour le logo */}
      <div className="container-px absolute inset-x-0 top-0 z-10 flex flex-col items-center pt-20 text-center md:pt-28">
        <Reveal>
          <SectionLabel number="05/" label="Signature" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            className="display mt-5 max-w-[12ch] text-xl md:text-2xl lg:text-3xl"
            style={{ textShadow: "0 2px 30px rgba(0,0,0,0.9)" }}
          >
            Une idée prend forme.
          </h2>
        </Reveal>
      </div>

      {/* Indicateur de progression en bas */}
      <div
        className="container-px absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-3 pb-16 md:pb-20"
        style={{ textShadow: "0 1px 10px rgba(0,0,0,0.8)" }}
      >
        <span className="label-mono text-bone">{lang === "fr" ? "L’IDÉE SE RASSEMBLE" : "THE IDEA GATHERS"}</span>
        <div className="h-px w-20 overflow-hidden bg-line md:w-32">
          <motion.div
            className="h-full bg-crimson"
            style={{ scaleX: progress, transformOrigin: "left" }}
          />
        </div>
        <span className="label-mono tabular-nums text-bone">{Math.round(p * 100)}%</span>
      </div>
    </section>
  );
}
