"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Loader2, Globe } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/SectionHeading";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site";

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: ContactInput) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        ok?: boolean;
      };

      if (!res.ok || !data.ok) {
        toast.error(
          data.error ?? "Envoi impossible pour le moment. Réessayez plus tard."
        );
        return;
      }
      toast.success("Message envoyé — je reviens vers vous très vite.");
      reset();
    } catch {
      toast.error("Impossible de contacter le serveur. Réessayez plus tard.");
    }
  };

  return (
    <section id="contact" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Discutons de votre projet."
        description="Une idée, un MVP à lancer ou un produit existant à faire grandir ? Racontez-moi, je reviens vers vous rapidement."
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: quick info */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur p-6 md:p-8 overflow-hidden"
        >
          <div
            aria-hidden
            className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[var(--primary)]/20 blur-3xl"
          />
          <h3 className="relative text-xl font-semibold tracking-tight">
            Travaillons ensemble
          </h3>
          <p className="relative mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">
            Je réponds généralement sous 24&nbsp;h. Basé dans le Grand Est, je
            travaille à distance ou sur site dans l&apos;Est de la France.
          </p>

          <ul className="relative mt-6 space-y-3 text-sm">
            <ContactRow
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value={siteConfig.email}
              href={`mailto:${siteConfig.email}`}
            />
            <ContactRow
              icon={<FaGithub className="h-4 w-4" />}
              label="GitHub"
              value="jpthibault20"
              href={siteConfig.socials.github}
              external
            />
            <ContactRow
              icon={<FaLinkedinIn className="h-4 w-4" />}
              label="LinkedIn"
              value="Thibault Jeanpierre"
              href={siteConfig.socials.linkedin}
              external
            />
            <ContactRow
              icon={<Globe className="h-4 w-4" />}
              label="Site pro"
              value="jp-developpement.com"
              href={siteConfig.socials.website}
              external
            />
            <ContactRow
              icon={<MapPin className="h-4 w-4" />}
              label="Localisation"
              value={siteConfig.location}
            />
          </ul>
        </motion.aside>

        {/* Right: form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur p-6 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="name"
              label="Nom"
              error={errors.name?.message}
            >
              <Input
                id="name"
                autoComplete="name"
                placeholder="Votre nom"
                aria-invalid={!!errors.name}
                {...register("name")}
              />
            </Field>
            <Field
              id="email"
              label="Email"
              error={errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="vous@exemple.com"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
            </Field>
          </div>

          <Field
            id="subject"
            label="Objet (optionnel)"
            error={errors.subject?.message}
            className="mt-4"
          >
            <Input
              id="subject"
              placeholder="MVP SaaS, app mobile, mission embarquée…"
              {...register("subject")}
            />
          </Field>

          <Field
            id="message"
            label="Message"
            error={errors.message?.message}
            className="mt-4"
          >
            <Textarea
              id="message"
              placeholder="Décrivez votre projet, vos contraintes et votre calendrier."
              aria-invalid={!!errors.message}
              {...register("message")}
            />
          </Field>

          <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-[var(--muted-foreground)]">
              En envoyant ce message, vous acceptez d&apos;être recontacté par
              email.
            </p>
            <Button
              type="submit"
              variant="gradient"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Envoi...
                </>
              ) : (
                <>
                  Envoyer le message
                  <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-1.5 block">
        {label}
      </Label>
      {children}
      {error && (
        <p
          className="mt-1.5 text-xs text-[var(--destructive)]"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--muted)]/60 text-[var(--primary)]">
        {icon}
      </span>
      <span>
        <span className="block text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
          {label}
        </span>
        <span className="block text-sm text-[var(--foreground)]">{value}</span>
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="flex items-center gap-3 rounded-lg p-2 -mx-2 hover:bg-[var(--muted)]/40 transition-colors"
        >
          {content}
        </Link>
      ) : (
        <div className="flex items-center gap-3 p-2 -mx-2">{content}</div>
      )}
    </li>
  );
}
