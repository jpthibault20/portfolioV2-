import Link from "next/link";
import { Mail, Globe } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] mt-24">
      <div className="container-page py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-[var(--muted-foreground)] text-center md:text-left">
          {/* Accès discret à l'espace privé */}
          <Link
            href="/toolsbox"
            prefetch={false}
            tabIndex={-1}
            aria-hidden
            className="cursor-text"
          >
            ©
          </Link>{" "}
          {new Date().getFullYear()} {siteConfig.name}. Conçu &amp; codé avec
          soin depuis le Grand Est.
        </p>
        <div className="flex items-center gap-1">
          <FooterIcon
            href={siteConfig.socials.github}
            label="GitHub"
            icon={<FaGithub className="h-4 w-4" />}
          />
          <FooterIcon
            href={siteConfig.socials.linkedin}
            label="LinkedIn"
            icon={<FaLinkedinIn className="h-4 w-4" />}
          />
          <FooterIcon
            href={siteConfig.socials.website}
            label="Site pro"
            icon={<Globe className="h-4 w-4" />}
          />
          <FooterIcon
            href={`mailto:${siteConfig.email}`}
            label="Email"
            icon={<Mail className="h-4 w-4" />}
            external={false}
          />
        </div>
      </div>
    </footer>
  );
}

function FooterIcon({
  href,
  label,
  icon,
  external = true,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]/60 transition-colors"
    >
      {icon}
    </Link>
  );
}
