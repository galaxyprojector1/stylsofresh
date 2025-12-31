# Product Requirements Document (PRD)
## Stylsofresh - Plateforme de Generation de Leads B2B

**Version:** 1.0
**Date:** 31 Decembre 2025
**Auteur:** Equipe Produit Stylsofresh
**Statut:** Draft

---

## Table des Matieres

1. [Executive Summary](#1-executive-summary)
2. [Objectifs du Projet](#2-objectifs-du-projet)
3. [User Stories](#3-user-stories)
4. [Specifications Fonctionnelles](#4-specifications-fonctionnelles)
5. [Specifications Techniques](#5-specifications-techniques)
6. [Design System](#6-design-system)
7. [Pages et Sections Detaillees](#7-pages-et-sections-detaillees)
8. [Integrations](#8-integrations)
9. [SEO Requirements](#9-seo-requirements)
10. [Timeline Estimee](#10-timeline-estimee)

---

## 1. Executive Summary

### 1.1 Vision du Projet

Stylsofresh est une plateforme de generation de leads B2B moderne et performante, concue pour aider les entreprises a developper leur clientele grace a des leads qualifies et exclusifs. Le projet consiste a recreer l'experience utilisateur du site leadsofresh.com avec un nouveau branding distinctif et une stack technique moderne (Next.js + Tailwind CSS).

### 1.2 Proposition de Valeur

- **Leads exclusifs** : Chaque lead est fourni a un seul client
- **Multi-secteurs** : Couverture de 18 secteurs d'activite differents
- **Processus simplifie** : 3 etapes claires (Analyse, Activation, Livraison)
- **Performance** : Amelioration du taux de conversion client

### 1.3 Public Cible

- **PME/TPE** cherchant a developper leur clientele
- **Agences marketing** gerant des campagnes pour leurs clients
- **Commerciaux independants** recherchant des prospects qualifies
- **Startups B2B** en phase de croissance

### 1.4 Perimetre du Projet

| Inclus | Exclus |
|--------|--------|
| Site vitrine 5 pages | Espace client/dashboard |
| Formulaire de contact | Systeme de paiement |
| Integration WhatsApp | CRM integre |
| Optimisation SEO | Application mobile |
| Design responsive | API publique |

---

## 2. Objectifs du Projet

### 2.1 Objectifs Business

| Objectif | Indicateur (KPI) | Cible |
|----------|------------------|-------|
| Generer des leads entrants | Nombre de formulaires soumis | 50/mois |
| Convertir les visiteurs | Taux de conversion | > 3% |
| Reduire le taux de rebond | Bounce rate | < 50% |
| Augmenter la visibilite | Position Google | Top 10 sur mots-cles cibles |

### 2.2 Objectifs Techniques

| Objectif | Metrique | Cible |
|----------|----------|-------|
| Performance | Lighthouse Performance Score | > 90 |
| Accessibilite | Lighthouse Accessibility Score | > 90 |
| SEO technique | Lighthouse SEO Score | > 95 |
| Temps de chargement | First Contentful Paint | < 1.5s |
| Core Web Vitals | LCP, FID, CLS | Tous "Good" |

### 2.3 Objectifs UX

- **Clarte** : Message comprehensible en moins de 5 secondes
- **Navigation** : Acces a toute information en max 3 clics
- **Mobile-first** : Experience optimale sur tous les appareils
- **Accessibilite** : Conforme WCAG 2.1 niveau AA

---

## 3. User Stories

### 3.1 Persona Principal : Marie, Directrice Commerciale PME

> Marie, 42 ans, dirige l'equipe commerciale d'une entreprise de services B2B de 25 employes. Elle cherche des solutions pour alimenter son pipe commercial avec des prospects qualifies sans mobiliser trop de ressources internes.

### 3.2 User Stories Prioritaires

#### Epic 1 : Decouverte et Comprehension

| ID | User Story | Priorite | Criteres d'acceptation |
|----|------------|----------|------------------------|
| US-01 | En tant que visiteur, je veux comprendre l'offre en moins de 10 secondes | P0 | Hero section claire avec proposition de valeur |
| US-02 | En tant que visiteur, je veux voir les secteurs couverts | P0 | Slider interactif des 18 secteurs |
| US-03 | En tant que visiteur, je veux comprendre le processus | P0 | Section 3 etapes visuellement claire |
| US-04 | En tant que visiteur, je veux voir les avantages | P1 | 4 features avec icones et descriptions |

#### Epic 2 : Conversion

| ID | User Story | Priorite | Criteres d'acceptation |
|----|------------|----------|------------------------|
| US-05 | En tant que prospect, je veux contacter l'equipe facilement | P0 | CTA visibles, formulaire simple |
| US-06 | En tant que prospect, je veux discuter rapidement via WhatsApp | P0 | Bouton WhatsApp flottant |
| US-07 | En tant que prospect, je veux voir les partenaires/certifications | P1 | Logos partenaires visibles |

#### Epic 3 : Confiance et Legal

| ID | User Story | Priorite | Criteres d'acceptation |
|----|------------|----------|------------------------|
| US-08 | En tant que visiteur, je veux acceder aux mentions legales | P1 | Page mentions legales complete |
| US-09 | En tant que visiteur, je veux consulter la politique de confidentialite | P1 | Page RGPD conforme |
| US-10 | En tant que visiteur, je veux lire les CGV | P1 | Page CGV detaillee |

---

## 4. Specifications Fonctionnelles

### 4.1 Fonctionnalites Principales

#### F-01 : Navigation

```
Header fixe comprenant :
- Logo Stylsofresh (lien vers accueil)
- Menu principal : Accueil | Contact
- CTA "Demander un devis" (bouton)
- Menu hamburger (mobile)
```

**Comportement :**
- Header sticky avec fond transparent -> opaque au scroll
- Transition douce (300ms ease)
- Menu mobile en overlay fullscreen

#### F-02 : Hero Section

```
Elements :
- Titre principal (H1)
- Sous-titre explicatif
- CTA primaire "Recevoir mes leads"
- CTA secondaire "En savoir plus"
- Visual/illustration
- Badge "Leads exclusifs"
```

**Animations :**
- Fade-in progressif des elements (stagger 100ms)
- Parallax leger sur l'illustration

#### F-03 : Slider Secteurs d'Activite

```
18 secteurs affiches :
1. Assurance          10. Formation
2. Immobilier         11. Finance
3. Energie            12. Automobile
4. Telecom            13. Sante
5. BTP                14. Services
6. Juridique          15. E-commerce
7. RH                 16. Industrie
8. Marketing          17. Transport
9. IT/Tech            18. Restauration
```

**Comportement :**
- Slider horizontal infinite loop
- Auto-scroll (pause on hover)
- Navigation fleches + dots
- Responsive : 4 items desktop, 2 tablet, 1 mobile

#### F-04 : Section Performances

```
Structure :
- Titre section
- 3-4 statistiques animees (counter)
- Texte explicatif
- Visual complementaire
```

**Animations :**
- Counter animation on scroll into view
- Reveal progressif

#### F-05 : Section 3 Etapes

```
Etape 1 - Analyse
- Icone/illustration
- Titre "Analyse de vos besoins"
- Description du processus d'analyse

Etape 2 - Activation
- Icone/illustration
- Titre "Activation des campagnes"
- Description de la mise en place

Etape 3 - Livraison
- Icone/illustration
- Titre "Livraison des leads"
- Description de la livraison
```

**Layout :**
- Timeline horizontale desktop
- Timeline verticale mobile
- Animation au scroll

#### F-06 : Section Features/Avantages

```
4 avantages principaux :
1. Leads exclusifs (pas de partage)
2. Leads qualifies (criteres precis)
3. Livraison en temps reel
4. Support dedie

Chaque feature :
- Icone (Lucide/Heroicons)
- Titre
- Description courte
```

**Layout :**
- Grid 2x2 desktop
- Stack vertical mobile

#### F-07 : Section Agence

```
Elements :
- Titre "Vous etes une agence ?"
- Description de l'offre agence
- CTA "Devenir partenaire"
- Visual/photo equipe
```

#### F-08 : Section Logos Partenaires

```
Logos affiches :
- Google Ads
- Meta (Facebook/Instagram)
- TikTok Ads
- LinkedIn Ads
- Microsoft Ads
- (autres selon disponibilite)
```

**Comportement :**
- Logos en grayscale -> couleur on hover
- Carousel mobile si > 6 logos

#### F-09 : CTA Final

```
Elements :
- Titre accrocheur
- Sous-titre
- CTA primaire "Commencer maintenant"
- Indication "Sans engagement"
```

**Style :**
- Background gradient (primary -> secondary)
- Full-width section

#### F-10 : Footer

```
Structure :
Col 1 - Marque
- Logo
- Tagline
- Reseaux sociaux

Col 2 - Navigation
- Accueil
- Contact
- Blog (futur)

Col 3 - Legal
- Mentions legales
- CGV
- Confidentialite

Col 4 - Contact
- Email
- Telephone
- Adresse

Bottom bar :
- Copyright 2025 Stylsofresh
- Made with [heart] by [agence]
```

### 4.2 Formulaire de Contact

```
Champs obligatoires :
- Nom complet (text)
- Email professionnel (email)
- Telephone (tel)
- Entreprise (text)
- Secteur d'activite (select - 18 options)
- Volume leads souhaite (select)
- Message (textarea)

Champs optionnels :
- Site web (url)
- Comment nous avez-vous connu ? (select)

Validation :
- Validation temps reel
- Messages d'erreur explicites
- Email format verifie
- Telephone format FR verifie

Soumission :
- Bouton "Envoyer ma demande"
- Loader pendant envoi
- Message de confirmation
- Redirection ou modal de succes
```

### 4.3 Widget WhatsApp

```
Position : Fixed bottom-right (20px margin)
Comportement :
- Apparait apres 3s ou scroll 25%
- Animation pulse/bounce
- Click -> ouvre WhatsApp avec message pre-rempli
- Message : "Bonjour, je suis interesse par vos services de generation de leads..."
```

---

## 5. Specifications Techniques

### 5.1 Stack Technique

| Categorie | Technologie | Version |
|-----------|-------------|---------|
| Framework | Next.js | 14.x (App Router) |
| Langage | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.4.x |
| UI Components | shadcn/ui | Latest |
| Animations | Framer Motion | 10.x |
| Icons | Lucide React | Latest |
| Forms | React Hook Form + Zod | Latest |
| Emails | Resend / Nodemailer | Latest |
| Analytics | Vercel Analytics | Latest |
| Hosting | Vercel | - |

### 5.2 Architecture du Projet

```
stylsofresh/
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-illustration.svg
│   │   ├── sectors/
│   │   └── partners/
│   ├── fonts/
│   │   └── DMSans/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── legal/
│   │   │   ├── mentions-legales/
│   │   │   │   └── page.tsx
│   │   │   ├── cgv/
│   │   │   │   └── page.tsx
│   │   │   └── confidentialite/
│   │   │       └── page.tsx
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts
│   ├── components/
│   │   ├── ui/           # shadcn components
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── SectorsSlider.tsx
│   │   │   ├── Performance.tsx
│   │   │   ├── Steps.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Agency.tsx
│   │   │   ├── Partners.tsx
│   │   │   └── FinalCTA.tsx
│   │   ├── forms/
│   │   │   └── ContactForm.tsx
│   │   └── shared/
│   │       ├── WhatsAppButton.tsx
│   │       ├── SectionTitle.tsx
│   │       └── AnimatedCounter.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── validations.ts
│   │   └── constants.ts
│   ├── hooks/
│   │   ├── useScrollAnimation.ts
│   │   └── useMediaQuery.ts
│   ├── types/
│   │   └── index.ts
│   └── styles/
│       └── globals.css
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### 5.3 Configuration Tailwind

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0066FF',
          50: '#E6F0FF',
          100: '#CCE0FF',
          200: '#99C2FF',
          300: '#66A3FF',
          400: '#3385FF',
          500: '#0066FF',
          600: '#0052CC',
          700: '#003D99',
          800: '#002966',
          900: '#001433',
        },
        secondary: {
          DEFAULT: '#00D4AA',
          50: '#E6FFF9',
          100: '#CCFFF3',
          200: '#99FFE7',
          300: '#66FFDB',
          400: '#33FFCF',
          500: '#00D4AA',
          600: '#00AA88',
          700: '#008066',
          800: '#005544',
          900: '#002B22',
        },
        accent: {
          DEFAULT: '#FF6B35',
          50: '#FFF0EB',
          100: '#FFE1D6',
          200: '#FFC3AD',
          300: '#FFA685',
          400: '#FF885C',
          500: '#FF6B35',
          600: '#CC5529',
          700: '#99401F',
          800: '#662A14',
          900: '#33150A',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          50: '#E8E8EB',
          100: '#D1D1D7',
          200: '#A3A3AF',
          300: '#757588',
          400: '#474760',
          500: '#1A1A2E',
          600: '#151525',
          700: '#10101C',
          800: '#0A0A12',
          900: '#050509',
        },
        background: '#F0F7FF',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-1': ['4.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display-2': ['3.75rem', { lineHeight: '1.1', fontWeight: '700' }],
        'heading-1': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-2': ['2.25rem', { lineHeight: '1.25', fontWeight: '600' }],
        'heading-3': ['1.875rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-4': ['1.5rem', { lineHeight: '1.35', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
      },
      spacing: {
        'section': '6rem',
        'section-sm': '4rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'medium': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'strong': '0 12px 40px rgba(0, 0, 0, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
```

### 5.4 Variables d'Environnement

```bash
# .env.example

# App
NEXT_PUBLIC_SITE_URL=https://stylsofresh.com
NEXT_PUBLIC_SITE_NAME=Stylsofresh

# Contact Form
CONTACT_EMAIL=contact@stylsofresh.com
RESEND_API_KEY=re_xxxxxxxxxxxx

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=33612345678
NEXT_PUBLIC_WHATSAPP_MESSAGE="Bonjour, je suis interesse par vos services..."

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Vercel (auto)
VERCEL_URL=
```

### 5.5 Performance Requirements

| Metrique | Cible | Outil de mesure |
|----------|-------|-----------------|
| LCP (Largest Contentful Paint) | < 2.5s | Lighthouse |
| FID (First Input Delay) | < 100ms | Lighthouse |
| CLS (Cumulative Layout Shift) | < 0.1 | Lighthouse |
| TTFB (Time to First Byte) | < 600ms | WebPageTest |
| Bundle Size (JS) | < 150KB gzipped | Next.js build |
| Images | WebP/AVIF, lazy loaded | - |

### 5.6 Responsive Breakpoints

```typescript
// Tailwind default breakpoints utilises
const breakpoints = {
  'sm': '640px',   // Mobile landscape
  'md': '768px',   // Tablet
  'lg': '1024px',  // Desktop
  'xl': '1280px',  // Large desktop
  '2xl': '1536px', // Extra large
}
```

---

## 6. Design System

### 6.1 Palette de Couleurs

#### Couleurs Principales

| Nom | Hex | Usage |
|-----|-----|-------|
| Primary | `#0066FF` | CTAs, liens, elements interactifs |
| Secondary | `#00D4AA` | Accents, badges, succes |
| Accent | `#FF6B35` | Highlights, urgence, promo |
| Dark | `#1A1A2E` | Texte principal, headers |
| Background | `#F0F7FF` | Fond de page, sections alternees |

#### Couleurs Systeme

| Nom | Hex | Usage |
|-----|-----|-------|
| Success | `#00D4AA` | Messages de succes |
| Warning | `#FFB800` | Alertes, attention |
| Error | `#FF4444` | Erreurs, validation |
| Info | `#0066FF` | Information |

#### Couleurs Texte

| Nom | Hex | Usage |
|-----|-----|-------|
| Text Primary | `#1A1A2E` | Titres, texte principal |
| Text Secondary | `#4A4A68` | Sous-titres, descriptions |
| Text Muted | `#8888A4` | Labels, hints |
| Text Light | `#FFFFFF` | Sur fond sombre |

### 6.2 Typographie

#### Police : DM Sans

```css
/* Import Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');
```

#### Echelle Typographique

| Style | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Display 1 | 72px | 700 | 1.1 | Hero title desktop |
| Display 2 | 60px | 700 | 1.1 | Hero title tablet |
| Heading 1 | 48px | 700 | 1.2 | Section titles |
| Heading 2 | 36px | 600 | 1.25 | Subsection titles |
| Heading 3 | 30px | 600 | 1.3 | Card titles |
| Heading 4 | 24px | 600 | 1.35 | Small titles |
| Body Large | 18px | 400 | 1.6 | Lead paragraphs |
| Body | 16px | 400 | 1.6 | Body text |
| Body Small | 14px | 400 | 1.5 | Captions, labels |
| Caption | 12px | 500 | 1.4 | Tags, metadata |

### 6.3 Spacing System

```
Base unit: 4px

4   = 1rem * 0.25  = 4px
8   = 1rem * 0.5   = 8px
12  = 1rem * 0.75  = 12px
16  = 1rem         = 16px
20  = 1rem * 1.25  = 20px
24  = 1rem * 1.5   = 24px
32  = 1rem * 2     = 32px
40  = 1rem * 2.5   = 40px
48  = 1rem * 3     = 48px
64  = 1rem * 4     = 64px
80  = 1rem * 5     = 80px
96  = 1rem * 6     = 96px
```

### 6.4 Composants UI

#### Boutons

```
Primary Button
- Background: Primary (#0066FF)
- Text: White
- Padding: 16px 32px
- Border Radius: 12px
- Hover: Primary-600 (#0052CC)
- Active: Primary-700 (#003D99)
- Shadow: soft

Secondary Button
- Background: Transparent
- Border: 2px solid Primary
- Text: Primary
- Padding: 14px 30px
- Border Radius: 12px
- Hover: Primary bg, white text

Ghost Button
- Background: Transparent
- Text: Primary
- Padding: 16px 32px
- Hover: Primary-50 background

Sizes:
- Small: 12px 24px, text-sm
- Medium: 16px 32px, text-base (default)
- Large: 20px 40px, text-lg
```

#### Cards

```
Default Card
- Background: White
- Border Radius: 16px
- Padding: 24px
- Shadow: soft
- Hover: medium shadow + translateY(-4px)

Feature Card
- Background: White
- Border Radius: 20px
- Padding: 32px
- Icon: 48x48px, Primary bg, white icon
- Title: Heading 4
- Description: Body, Text Secondary
```

#### Inputs

```
Text Input
- Height: 48px
- Padding: 12px 16px
- Border: 1px solid #E0E0E0
- Border Radius: 12px
- Focus: Primary border, soft shadow
- Error: Error border, Error text below

Select
- Same as Text Input
- Chevron icon right

Textarea
- Min Height: 120px
- Same styling as Input
- Resize: vertical
```

#### Badges

```
Default Badge
- Background: Primary-50
- Text: Primary
- Padding: 4px 12px
- Border Radius: 9999px (pill)
- Font: Body Small, 500 weight

Variants:
- Primary: Primary-50 / Primary
- Secondary: Secondary-50 / Secondary
- Accent: Accent-50 / Accent
- Dark: Dark-50 / Dark
```

### 6.5 Iconographie

```
Library: Lucide React

Sizes:
- Small: 16x16px
- Medium: 24x24px (default)
- Large: 32x32px
- XL: 48x48px (feature cards)

Style:
- Stroke width: 2px
- Color: inherit from parent
```

### 6.6 Animations

```typescript
// Framer Motion variants

// Fade In
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5 }
}

// Slide Up
const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

// Stagger Container
const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Scale
const scale = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.3 }
}
```

### 6.7 Grid & Layout

```
Container:
- Max Width: 1280px
- Padding X: 24px (mobile), 32px (tablet), 48px (desktop)
- Centered: mx-auto

Grid:
- 12 columns
- Gap: 24px (default), 32px (large sections)

Section Spacing:
- Padding Y: 64px (mobile), 80px (tablet), 96px (desktop)
```

---

## 7. Pages et Sections Detaillees

### 7.1 Page Accueil (/)

#### Structure Complete

```
[Header - Fixed]
|
[Hero Section]
|-- H1: "Generez des leads qualifies pour votre business"
|-- Subtitle: "Des prospects exclusifs..."
|-- CTA Primary: "Recevoir mes leads"
|-- CTA Secondary: "Decouvrir notre methode"
|-- Hero Image/Illustration
|-- Trust badges: "100% exclusif" "Leads verifies"
|
[Sectors Slider]
|-- Section Title: "18 secteurs d'activite"
|-- Infinite Slider: Icones + noms des secteurs
|
[Performance Section]
|-- Stats animees:
|   - "+500 clients satisfaits"
|   - "98% taux de satisfaction"
|   - "+10000 leads generes/mois"
|-- Texte explicatif
|
[3 Steps Section]
|-- Step 1: Analyse
|   - Icone: Search/Analyze
|   - "Nous analysons vos besoins"
|   - Description detaillee
|-- Step 2: Activation
|   - Icone: Rocket/Play
|   - "Nous activons vos campagnes"
|   - Description detaillee
|-- Step 3: Livraison
|   - Icone: Package/Mail
|   - "Recevez vos leads en temps reel"
|   - Description detaillee
|
[Features Section]
|-- Section Title: "Pourquoi choisir Stylsofresh ?"
|-- Grid 2x2:
|   - Feature 1: Leads 100% exclusifs
|   - Feature 2: Qualification avancee
|   - Feature 3: Livraison temps reel
|   - Feature 4: Support dedie
|
[Agency Section]
|-- Title: "Vous etes une agence ?"
|-- Description offre partenaire
|-- CTA: "Devenir partenaire"
|-- Image equipe
|
[Partners Logos]
|-- Title: "Ils nous font confiance"
|-- Logos: Google, Meta, TikTok, LinkedIn, Microsoft
|
[Final CTA Section]
|-- Background gradient
|-- Title: "Pret a booster votre acquisition ?"
|-- CTA: "Commencer maintenant"
|-- "Sans engagement - Reponse sous 24h"
|
[Footer]
```

#### Specifications Hero

```typescript
// Content
const heroContent = {
  badge: "Generation de leads B2B",
  title: "Generez des leads qualifies pour accelerer votre croissance",
  subtitle: "Des prospects exclusifs et verifies, livres en temps reel. Concentrez-vous sur la vente, nous nous occupons du reste.",
  ctaPrimary: {
    text: "Recevoir mes leads",
    href: "/contact"
  },
  ctaSecondary: {
    text: "Decouvrir notre methode",
    href: "#methode"
  },
  trustBadges: [
    "Leads 100% exclusifs",
    "18 secteurs couverts",
    "Support 7j/7"
  ]
}

// Responsive behavior
- Desktop: Split layout (text left, image right)
- Tablet: Stacked, image below
- Mobile: Stacked, simplified image
```

### 7.2 Page Contact (/contact)

```
[Header]
|
[Contact Hero]
|-- Title: "Contactez-nous"
|-- Subtitle: "Notre equipe vous repond sous 24h"
|
[Contact Content - 2 columns]
|
|-- Left Column: Contact Form
|   |-- Nom complet *
|   |-- Email professionnel *
|   |-- Telephone *
|   |-- Entreprise *
|   |-- Secteur d'activite * (select)
|   |-- Volume leads souhaite * (select)
|   |-- Message *
|   |-- CTA "Envoyer ma demande"
|
|-- Right Column: Contact Info
|   |-- Card: Email
|   |   - Icon + contact@stylsofresh.com
|   |-- Card: Telephone
|   |   - Icon + +33 1 23 45 67 89
|   |-- Card: Adresse
|   |   - Icon + Adresse complete
|   |-- Card: WhatsApp
|   |   - Icon + Lien direct
|   |-- Horaires: Lun-Ven 9h-18h
|
[FAQ Section - Optionnel]
|-- Questions frequentes accordeon
|
[Footer]
```

#### Formulaire Specifications

```typescript
// Schema de validation (Zod)
const contactSchema = z.object({
  fullName: z.string().min(2, "Minimum 2 caracteres"),
  email: z.string().email("Email invalide"),
  phone: z.string().regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, "Telephone invalide"),
  company: z.string().min(2, "Minimum 2 caracteres"),
  sector: z.enum([
    "assurance", "immobilier", "energie", "telecom", "btp",
    "juridique", "rh", "marketing", "it", "formation",
    "finance", "automobile", "sante", "services", "ecommerce",
    "industrie", "transport", "restauration"
  ]),
  volume: z.enum(["1-50", "51-200", "201-500", "500+"]),
  message: z.string().min(10, "Minimum 10 caracteres"),
  website: z.string().url().optional().or(z.literal("")),
  source: z.string().optional(),
})

// Volume options
const volumeOptions = [
  { value: "1-50", label: "1 a 50 leads/mois" },
  { value: "51-200", label: "51 a 200 leads/mois" },
  { value: "201-500", label: "201 a 500 leads/mois" },
  { value: "500+", label: "Plus de 500 leads/mois" },
]
```

### 7.3 Pages Legales

#### Mentions Legales (/legal/mentions-legales)

```
Contenu obligatoire :
- Editeur du site (raison sociale, adresse, SIRET)
- Directeur de publication
- Hebergeur (Vercel Inc, adresse)
- Contact
- Propriete intellectuelle
- Credits photos/illustrations
```

#### CGV (/legal/cgv)

```
Sections :
1. Objet et champ d'application
2. Services proposes
3. Commandes et tarifs
4. Modalites de paiement
5. Livraison des leads
6. Garanties et responsabilites
7. Reclamations
8. Resiliation
9. Propriete intellectuelle
10. Donnees personnelles
11. Droit applicable et litiges
```

#### Politique de Confidentialite (/legal/confidentialite)

```
Sections RGPD :
1. Responsable du traitement
2. Donnees collectees
3. Finalites du traitement
4. Base legale
5. Destinataires des donnees
6. Duree de conservation
7. Droits des personnes
8. Cookies
9. Securite
10. Modification de la politique
11. Contact DPO
```

---

## 8. Integrations

### 8.1 Integration WhatsApp

```typescript
// components/shared/WhatsAppButton.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  const message = encodeURIComponent(
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Bonjour, je suis interesse par vos services de generation de leads."
  )

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          aria-label="Contacter via WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
```

### 8.2 Integration Formulaire Contact

```typescript
// app/api/contact/route.ts
import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { contactSchema } from '@/lib/validations'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validation
    const validatedData = contactSchema.parse(body)

    // Envoi email
    await resend.emails.send({
      from: 'Stylsofresh <noreply@stylsofresh.com>',
      to: process.env.CONTACT_EMAIL!,
      subject: `Nouvelle demande de contact - ${validatedData.company}`,
      html: `
        <h2>Nouvelle demande de leads</h2>
        <p><strong>Nom:</strong> ${validatedData.fullName}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Telephone:</strong> ${validatedData.phone}</p>
        <p><strong>Entreprise:</strong> ${validatedData.company}</p>
        <p><strong>Secteur:</strong> ${validatedData.sector}</p>
        <p><strong>Volume souhaite:</strong> ${validatedData.volume}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedData.message}</p>
      `
    })

    // Email de confirmation au prospect
    await resend.emails.send({
      from: 'Stylsofresh <noreply@stylsofresh.com>',
      to: validatedData.email,
      subject: 'Nous avons bien recu votre demande - Stylsofresh',
      html: `
        <h2>Merci pour votre demande, ${validatedData.fullName} !</h2>
        <p>Notre equipe vous contactera sous 24h pour discuter de vos besoins en leads ${validatedData.sector}.</p>
        <p>A tres bientot,</p>
        <p>L'equipe Stylsofresh</p>
      `
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Une erreur est survenue' },
      { status: 500 }
    )
  }
}
```

### 8.3 Integration Analytics

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### 8.4 Integration Google Tag Manager (optionnel)

```typescript
// components/GoogleTagManager.tsx
import Script from 'next/script'

export function GoogleTagManager() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID
  if (!gtmId) return null

  return (
    <>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `,
        }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
    </>
  )
}
```

---

## 9. SEO Requirements

### 9.1 Meta Tags par Page

#### Accueil

```typescript
export const metadata: Metadata = {
  title: 'Stylsofresh | Generation de Leads B2B Qualifies',
  description: 'Generez des leads B2B exclusifs et qualifies pour votre entreprise. 18 secteurs couverts, livraison en temps reel. Boostez votre acquisition client.',
  keywords: 'leads B2B, generation leads, prospects qualifies, acquisition client, leads exclusifs',
  openGraph: {
    title: 'Stylsofresh | Generation de Leads B2B Qualifies',
    description: 'Des leads exclusifs pour accelerer votre croissance',
    url: 'https://stylsofresh.com',
    siteName: 'Stylsofresh',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Stylsofresh - Generation de Leads B2B',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stylsofresh | Generation de Leads B2B Qualifies',
    description: 'Des leads exclusifs pour accelerer votre croissance',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://stylsofresh.com',
  },
}
```

#### Contact

```typescript
export const metadata: Metadata = {
  title: 'Contact | Stylsofresh - Demandez votre devis',
  description: 'Contactez Stylsofresh pour recevoir vos leads B2B qualifies. Reponse sous 24h. Devis gratuit et personnalise.',
  alternates: {
    canonical: 'https://stylsofresh.com/contact',
  },
}
```

### 9.2 Schema.org Structured Data

```typescript
// app/layout.tsx
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Stylsofresh',
  description: 'Generation de leads B2B qualifies',
  url: 'https://stylsofresh.com',
  logo: 'https://stylsofresh.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+33-1-23-45-67-89',
    contactType: 'sales',
    availableLanguage: 'French',
  },
  sameAs: [
    'https://www.linkedin.com/company/stylsofresh',
    'https://twitter.com/stylsofresh',
  ],
}

// Service schema
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Generation de Leads B2B',
  provider: {
    '@type': 'Organization',
    name: 'Stylsofresh',
  },
  description: 'Service de generation de leads B2B exclusifs et qualifies',
  areaServed: 'FR',
  serviceType: 'Lead Generation',
}
```

### 9.3 Sitemap.xml

```typescript
// app/sitemap.ts
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://stylsofresh.com'

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/legal/mentions-legales`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal/cgv`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal/confidentialite`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
```

### 9.4 Robots.txt

```typescript
// app/robots.ts
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: 'https://stylsofresh.com/sitemap.xml',
  }
}
```

### 9.5 Performance SEO

| Critere | Implementation |
|---------|----------------|
| Images optimisees | next/image avec WebP/AVIF |
| Lazy loading | Native + next/image |
| Prefetch | Links avec prefetch |
| Font optimization | next/font avec display:swap |
| Core Web Vitals | Monitoring Vercel |
| Mobile-first | Responsive design |
| HTTPS | Vercel SSL auto |
| Canonical URLs | Definies par page |

---

## 10. Timeline Estimee

### 10.1 Planning Projet

```
Phase 1: Setup & Design System (3-4 jours)
├── Day 1: Setup projet Next.js + Tailwind
├── Day 2: Configuration Design System (couleurs, typo, composants)
├── Day 3: Composants UI de base (Button, Card, Input, etc.)
└── Day 4: Layout (Header, Footer, Container)

Phase 2: Pages principales (5-6 jours)
├── Day 5-6: Page Accueil - Hero + Slider secteurs
├── Day 7: Page Accueil - Performance + Steps
├── Day 8: Page Accueil - Features + Agency + Partners
├── Day 9: Page Accueil - CTA final + animations
└── Day 10: Page Contact (formulaire + info)

Phase 3: Pages legales + Integrations (2-3 jours)
├── Day 11: Pages legales (mentions, CGV, confidentialite)
├── Day 12: Integration WhatsApp + formulaire email
└── Day 13: Analytics + SEO

Phase 4: QA & Optimisation (2-3 jours)
├── Day 14: Tests responsive + cross-browser
├── Day 15: Optimisation performance (Lighthouse)
└── Day 16: Corrections bugs + polish

Phase 5: Deploiement (1 jour)
└── Day 17: Deploiement Vercel + configuration DNS
```

### 10.2 Estimation Totale

| Phase | Duree | Livrables |
|-------|-------|-----------|
| Setup & Design | 4 jours | Projet configure, design system |
| Pages principales | 6 jours | Homepage, Contact |
| Pages legales + Integrations | 3 jours | Legal, WhatsApp, emails |
| QA & Optimisation | 3 jours | Tests, performance |
| Deploiement | 1 jour | Site en production |
| **Total** | **17 jours** | Site complet |

### 10.3 Jalons (Milestones)

| Milestone | Date (J+) | Criteres de validation |
|-----------|-----------|------------------------|
| M1: Setup OK | J+4 | Projet demarre, design system valide |
| M2: Homepage V1 | J+10 | Page accueil complete |
| M3: Site complet | J+13 | Toutes pages fonctionnelles |
| M4: QA Passe | J+16 | Lighthouse > 90, bugs corriges |
| M5: Go Live | J+17 | Site en production |

### 10.4 Risques et Mitigations

| Risque | Impact | Probabilite | Mitigation |
|--------|--------|-------------|------------|
| Retard assets (images, logos) | Moyen | Moyenne | Utiliser placeholders, preparer assets en parallele |
| Complexite slider secteurs | Faible | Faible | Utiliser librairie existante (Embla) |
| Integration emails | Moyen | Faible | Tester Resend des le debut |
| Performance insuffisante | Moyen | Moyenne | Optimiser images, lazy loading |

---

## Annexes

### A. Checklist Pre-Lancement

```
[ ] Toutes les pages fonctionnent
[ ] Formulaire contact envoie les emails
[ ] WhatsApp button fonctionne
[ ] Liens internes OK
[ ] Liens externes s'ouvrent dans nouvel onglet
[ ] Images optimisees et chargent correctement
[ ] Favicon et OG images presentes
[ ] Meta tags verifies
[ ] Schema.org valide (test Google)
[ ] Sitemap accessible
[ ] Robots.txt correct
[ ] HTTPS actif
[ ] Mobile responsive verifie
[ ] Lighthouse scores > 90
[ ] Cross-browser teste (Chrome, Firefox, Safari)
[ ] Formulaire valide les donnees
[ ] Messages d'erreur clairs
[ ] Page 404 personnalisee
[ ] Analytics configure
[ ] Mentions legales a jour
```

### B. Assets Requis

```
Images:
- [ ] Logo Stylsofresh (SVG + PNG)
- [ ] Favicon (ICO + PNG multiple sizes)
- [ ] OG Image (1200x630)
- [ ] Hero illustration
- [ ] Icones secteurs (18)
- [ ] Logos partenaires (6+)
- [ ] Photos/illustrations sections

Contenus:
- [ ] Textes definitifs Homepage
- [ ] Textes page Contact
- [ ] Mentions legales
- [ ] CGV
- [ ] Politique confidentialite
- [ ] FAQ (si applicable)

Configuration:
- [ ] Numero WhatsApp
- [ ] Email contact
- [ ] Adresse postale
- [ ] Telephone
- [ ] Liens reseaux sociaux
```

### C. Contacts Projet

| Role | Nom | Contact |
|------|-----|---------|
| Product Owner | [A definir] | [email] |
| Designer | [A definir] | [email] |
| Developpeur Frontend | [A definir] | [email] |
| Responsable SEO | [A definir] | [email] |

---

**Document cree le:** 31 Decembre 2025
**Derniere mise a jour:** 31 Decembre 2025
**Version:** 1.0
**Statut:** En attente de validation
