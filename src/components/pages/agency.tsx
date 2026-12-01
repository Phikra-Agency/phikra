"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/stores/use-app";
import { useT } from "@/components/site/use-t";
import { Reveal } from "@/components/site/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { ScrollIndicator } from "@/components/site/scroll-indicator";
import { Magnetic } from "@/components/site/magnetic";
import { type Lang } from "@/lib/content";

export function AgencyPage() {
  const t = useT();
  const navigate = useApp((s) => s.navigate);
  const lang = useApp((s) => s.lang) as Lang;

  const coverRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["start start", "end start"],
  });
  const coverY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <>
      {/* ───────── COVER ───────── */}
      <section
        ref={coverRef}
        className="relative flex min-h-[90svh] items-end overflow-hidden"
      >
        <motion.div className="absolute inset-0" style={{ y: coverY }}>
          <img
            src="/images/hero-stage.png"
            alt=""
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
          <div className="vignette" />
        </motion.div>

        <div className="container-px relative z-10 w-full pb-16 pt-24">
          <SectionLabel number="01/" label={t("agency.label")} />
          <Reveal className="mt-8" immediate>
            <h1 className="display text-[13vw] leading-[0.9] md:text-[9vw]">
              {t("agency.coverTitle")}
            </h1>
          </Reveal>
          <Reveal className="mt-6" delay={0.4}>
            <p className="max-w-md text-bone-muted">{t("agency.coverSub")}</p>
          </Reveal>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
          <ScrollIndicator label="Explorer" />
        </div>
      </section>

      {/* ───────── MANIFESTO ───────── */}
      <section className="section">
        <div className="container-px grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel label={t("agency.manifestoLabel")} />
          </div>
          <Reveal className="md:col-span-8" y={24}>
            <p className="display max-w-[26ch] text-2xl leading-snug md:text-4xl md:leading-tight">
              {t("agency.manifesto")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────── APPROACH ───────── */}
      <section className="section border-t border-line bg-bg-2">
        <div className="container-px grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel number="02/" label="Approche" />
          </div>
          <div className="md:col-span-8 space-y-8">
            <Reveal y={20}>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border-l border-crimson pl-5">
                  <h3 className="display text-xl">{lang === "fr" ? "Penser avant de produire" : "Think before producing"}</h3>
                  <p className="mt-2 text-sm text-bone-muted">
                    {lang === "fr" ? "Aucune création sans stratégie." : "No creation without strategy."}
                  </p>
                </div>
                <div className="border-l border-crimson pl-5">
                  <h3 className="display text-xl">{lang === "fr" ? "Le détail comme signature" : "Detail as signature"}</h3>
                  <p className="mt-2 text-sm text-bone-muted">
                    {lang === "fr" ? "La différence se joue au bord." : "The difference is at the edge."}
                  </p>
                </div>
                <div className="border-l border-crimson pl-5">
                  <h3 className="display text-xl">{lang === "fr" ? "La sobriété comme luxe" : "Sobriety as luxury"}</h3>
                  <p className="mt-2 text-sm text-bone-muted">
                    {lang === "fr" ? "Chaque élément justifie sa place." : "Every element justifies its place."}
                  </p>
                </div>
                <div className="border-l border-crimson pl-5">
                  <h3 className="display text-xl">{lang === "fr" ? "La collaboration franche" : "Honest collaboration"}</h3>
                  <p className="mt-2 text-sm text-bone-muted">
                    {lang === "fr" ? "La marque vous appartient." : "The brand belongs to you."}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="section border-t border-line bg-bg-2">
        <div className="container-px">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <h2 className="display max-w-[14ch] text-3xl md:text-5xl">
                  {t("cta.title")}
                </h2>
                <p className="mt-4 max-w-md text-bone-muted">{t("cta.subtitle")}</p>
              </div>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => navigate("contact")}
                  className="btn-crimson"
                >
                  {t("cta.button")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
