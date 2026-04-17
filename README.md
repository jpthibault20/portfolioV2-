# Portfolio — Thibault Jeanpierre

Portfolio moderne et animé, bâti avec Next.js 15, TypeScript, Tailwind CSS v4 et Framer Motion.
Un site unique qui regroupe présentation, parcours, projets, compétences, formation et contact.

## Stack

- **Next.js 15** (App Router, React 19)
- **TypeScript** strict
- **Tailwind CSS v4** avec design tokens OKLCH
- **Framer Motion** pour les animations
- **next-themes** (thème clair / sombre)
- **React Hook Form + Zod** (validation du formulaire de contact)
- **Resend + React Email** (envoi d'emails)
- **Sonner** (toasts)
- **lucide-react + react-icons** (icônes)

## Démarrage

```bash
# Installer les dépendances
npm install

# Copier les variables d'environnement
cp .env.example .env.local

# Lancer le serveur de dev
npm run dev
```

Le site est servi sur [http://localhost:3000](http://localhost:3000).

## Variables d'environnement

| Nom | Requis | Description |
| --- | :---: | --- |
| `RESEND_API_KEY` | oui | Clé API [Resend](https://resend.com/api-keys) utilisée par `/api/contact`. |
| `CONTACT_TO_EMAIL` | non | Adresse de destination du formulaire (défaut : `contact@jp-developpement.com`). |
| `CONTACT_FROM_EMAIL` | non | Expéditeur (ex. `Portfolio <hello@jp-developpement.com>`). Par défaut : sandbox Resend. |

Sans `RESEND_API_KEY`, l'API renvoie une erreur claire et le formulaire affiche un toast invitant à utiliser l'email direct.

## Structure

```
app/
  api/contact/route.ts      # Endpoint formulaire (Resend)
  layout.tsx                # Root layout + providers + fond animé
  page.tsx                  # Page unique (sections ancrées)
  opengraph-image.tsx       # OG image dynamique
  sitemap.ts / robots.ts    # SEO
components/
  sections/                 # Hero, About, Experience, Projects, Skills, Education, Contact
  ui/                       # Button, Card, Badge, Input, Textarea, Label, Sonner
  AnimatedBackground.tsx
  Navbar.tsx / Footer.tsx / ThemeToggle.tsx / ScrollReveal.tsx
emails/
  ContactEmail.tsx          # Template React Email
lib/
  data/                     # experiences, projects, skills, education (source unique)
  site.ts                   # Nom, URLs, emails, réseaux
  contact-schema.ts         # Schéma Zod du formulaire
  utils.ts                  # cn()
```

## Scripts

- `npm run dev` — serveur de dev
- `npm run build` — build de production
- `npm run start` — serveur de prod
- `npm run lint` — ESLint

## Personnalisation

- Données CV / projets : éditer les fichiers dans `lib/data/`.
- Nom, email, URLs, CV : `lib/site.ts`.
- Palette de couleurs : `app/globals.css` (variables `--primary`, `--accent`, etc.).
- CV PDF : déposer dans `public/cv-thibault-jeanpierre.pdf` (chemin défini dans `lib/site.ts`).

## Déploiement (Vercel)

1. Pousser la branche sur GitHub.
2. Importer le repo sur [vercel.com/new](https://vercel.com/new).
3. Renseigner les variables d'environnement listées ci-dessus.
4. Deploy — le domaine de prod est automatiquement généré.

## Licence

© Thibault Jeanpierre — tous droits réservés.
