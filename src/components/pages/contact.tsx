"use client";

import { useState } from "react";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Check, Send, AlertCircle, Clock } from "lucide-react";
import Link from "next/link";
import { useT } from "@/components/site/use-t";
import { useLang } from "@/components/site/use-t";
import { Reveal } from "@/components/site/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { services, ui, siteConfig, type Lang } from "@/lib/content";

const schema = z.object({
  name: z.string().min(2),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  serviceType: z.string().min(1),
  budget: z.string().optional(),
  deadline: z.string().min(1),
  message: z.string().min(10),
  consent: z.literal(true),
  website: z.string().optional(), // honeypot
});

type FormValues = z.input<typeof schema>;

export function ContactPage({
  requestedService = "",
}: {
  requestedService?: string;
}) {
  const t = useT();
  const lang = useLang() as Lang;

  // "Demander ce service" passes the service id so the form opens pre-filled.
  const service = services.some((s) => s.id === requestedService)
    ? requestedService
    : "";

  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as unknown as Resolver<FormValues>,
    defaultValues: {
      serviceType: service,
      consent: false as unknown as true,
      website: "",
      company: "",
      phone: "",
      budget: "",
      deadline: "",
    },
  });

  const errText = (key: string) => {
    const node = (ui.form.errors as Record<string, Record<Lang, string>>)[key];
    return node ? node[lang] : key;
  };

  async function onSubmit(values: FormValues) {
    setStatus("sending");
    setServerErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (values.website && values.website.trim() !== "") {
        // honeypot triggered — server returns ok silently; we just reset.
        setStatus("ok");
        reset();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (data.ok) {
          setStatus("ok");
          reset();
          return;
        }
        if (data.errors) {
          setServerErrors(data.errors as Record<string, string>);
          setStatus("error");
          return;
        }
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Header */}
      <section className="section pt-24">
        <div className="container-px">
          <SectionLabel number="—" label={t("contact.label")} />
          <Reveal className="mt-6">
            <h1 className="display text-3xl md:text-4xl lg:text-5xl">
              {t("contact.title")}
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="mt-6">
            <p className="flex items-center gap-2 max-w-md text-bone-muted">
              <Clock className="h-4 w-4 shrink-0 text-bone-muted" />
              {t("contact.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + aside */}
      <section className="section pt-0">
        <div className="container-px grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-8">
            {status === "ok" ? (
              <div className="flex flex-col items-center border border-success/40 bg-bg-2 p-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-success">
                  <Check className="h-8 w-8 text-success" />
                </div>
                <p className="display mt-6 text-2xl md:text-3xl">{t("form.success")}</p>
                <p className="mt-3 max-w-sm text-sm text-bone-muted">
                  {lang === "fr"
                    ? "On revient vers vous sous 48 h ouvrées."
                    : "We’ll get back to you within 48 business hours."}
                </p>
                <Button
                  type="button"
                  variant="tertiary"
                  onClick={() => setStatus("idle")}
                  className="mt-8"
                >
                  {t("common.back")}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  {...register("website")}
                />

                <div className="grid gap-6 md:grid-cols-2">
                  <Field data-invalid={errors.name ? true : undefined}>
                    <FieldLabel htmlFor="name">{t("form.name")}</FieldLabel>
                    <Input
                      id="name"
                      type="text"
                      placeholder={t("form.namePh")}
                      aria-invalid={!!errors.name || undefined}
                      {...register("name")}
                    />
                    <FieldError>{errors.name ? errText("name") : null}</FieldError>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="company">{t("form.company")}</FieldLabel>
                    <Input
                      id="company"
                      type="text"
                      placeholder={t("form.companyPh")}
                      {...register("company")}
                    />
                  </Field>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <Field data-invalid={errors.email ? true : undefined}>
                    <FieldLabel htmlFor="email">{t("form.email")}</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("form.emailPh")}
                      aria-invalid={!!errors.email || undefined}
                      {...register("email")}
                    />
                    <FieldError>{errors.email ? errText("email") : null}</FieldError>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="phone">{t("form.phone")}</FieldLabel>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={t("form.phonePh")}
                      {...register("phone")}
                    />
                  </Field>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <Controller
                    control={control}
                    name="serviceType"
                    render={({ field }) => (
                      <Field data-invalid={errors.serviceType ? true : undefined}>
                        <FieldLabel htmlFor="serviceType">
                          {t("form.serviceType")}
                        </FieldLabel>
                        <Select
                          name={field.name}
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            id="serviceType"
                            placeholder={t("form.serviceTypePh")}
                            aria-invalid={!!errors.serviceType || undefined}
                            className={
                              errors.serviceType
                                ? "border-destructive/50"
                                : undefined
                            }
                          />
                          <SelectContent>
                            {services.map((s, i) => (
                              <SelectItem key={s.id} index={i} value={s.id}>
                                {s.number} — {s.title[lang]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FieldError>
                          {errors.serviceType ? errText("serviceType") : null}
                        </FieldError>
                      </Field>
                    )}
                  />
                  <Controller
                    control={control}
                    name="budget"
                    render={({ field }) => (
                      <Field>
                        <FieldLabel htmlFor="budget">
                          {t("form.budget")}
                        </FieldLabel>
                        <Select
                          name={field.name}
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            id="budget"
                            placeholder={t("form.budgetPh")}
                          />
                          <SelectContent>
                            {ui.form.budgets.map((b, i) => (
                              <SelectItem key={i} index={i} value={b[lang]}>
                                {b[lang]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                    )}
                  />
                  <Controller
                    control={control}
                    name="deadline"
                    render={({ field }) => (
                      <Field data-invalid={errors.deadline ? true : undefined}>
                        <FieldLabel htmlFor="deadline">
                          {t("form.deadline")}
                        </FieldLabel>
                        <Select
                          name={field.name}
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            id="deadline"
                            placeholder={t("form.deadlinePh")}
                            aria-invalid={!!errors.deadline || undefined}
                            className={
                              errors.deadline
                                ? "border-destructive/50"
                                : undefined
                            }
                          />
                          <SelectContent>
                            {ui.form.deadlines.map((d, i) => (
                              <SelectItem key={i} index={i} value={d[lang]}>
                                {d[lang]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FieldError>
                          {errors.deadline ? errText("deadline") : null}
                        </FieldError>
                      </Field>
                    )}
                  />
                </div>

                <Field data-invalid={errors.message ? true : undefined}>
                  <FieldLabel htmlFor="message">{t("form.message")}</FieldLabel>
                  <Textarea
                    id="message"
                    rows={6}
                    placeholder={t("form.messagePh")}
                    aria-invalid={!!errors.message || undefined}
                    {...register("message")}
                  />
                  <FieldError>{errors.message ? errText("message") : null}</FieldError>
                </Field>

                <Controller
                  control={control}
                  name="consent"
                  render={({ field }) => (
                    <Field
                      orientation="horizontal"
                      data-invalid={errors.consent ? true : undefined}
                      className="items-start"
                    >
                      <Checkbox
                        id="consent"
                        checked={field.value === true}
                        onCheckedChange={(checked) => field.onChange(checked)}
                        aria-invalid={!!errors.consent || undefined}
                      />
                      <FieldContent>
                        <FieldLabel htmlFor="consent" className="leading-relaxed">
                          {t("form.consent")}
                        </FieldLabel>
                        <FieldError>
                          {errors.consent ? errText("consent") : null}
                        </FieldError>
                      </FieldContent>
                    </Field>
                  )}
                />

                {status === "error" && (
                  <div className="flex items-start gap-3 border border-crimson/40 bg-bg-2 p-4 text-sm text-crimson-text">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{t("form.error")}</span>
                  </div>
                )}
                {serverErrors._root && (
                  <p className="border border-crimson/40 bg-bg-2 p-4 text-sm text-crimson-text">
                    {serverErrors._root}
                  </p>
                )}

                <Button
                  type="submit"
                  loading={status === "sending"}
                  disabled={status === "sending"}
                  leadingIcon={Send}
                  className="h-11 w-full justify-center px-6 sm:w-auto"
                >
                  {t("form.submit")}
                </Button>
              </form>
            )}
          </div>

          {/* Aside */}
          <aside className="lg:col-span-4">
            <p className="label-mono mb-6">{t("contact.aside")}</p>
            <ul className="space-y-6 border-t border-line pt-6">
              <li>
                <p className="label-mono mb-1">{t("contact.email")}</p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="link-underline text-bone"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <p className="label-mono mb-1">{t("contact.phone")}</p>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="link-underline text-bone"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <p className="label-mono mb-1">{t("contact.whatsapp")}</p>
                <a
                  href={siteConfig.whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-bone"
                >
                  {siteConfig.contact.whatsapp}
                </a>
              </li>
              <li>
                <p className="label-mono mb-1">{t("contact.address")}</p>
                <p className="text-bone-muted">
                  {siteConfig.contact.address.line1}
                  <br />
                  {siteConfig.contact.address.city},{" "}
                  {siteConfig.contact.address.country}
                </p>
              </li>
            </ul>

            <p className="mt-8 border border-line bg-bg-2 p-4 text-xs text-bone-dim">
              {t("contact.configNote")}
            </p>
          </aside>
        </div>
      </section>

      {/* Back hint */}
      <section className="section pt-0">
        <div className="container-px">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.04em] text-bone-muted hover:text-bone"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t("common.back")}
          </Link>
        </div>
      </section>
    </>
  );
}

