'use client';

import { useState, useEffect } from 'react';

// Sectors data
const sectors = [
  { name: 'Panneaux solaires', icon: '☀️' },
  { name: 'Pompe à chaleur', icon: '🌡️' },
  { name: 'Isolation extérieure', icon: '🏠' },
  { name: 'Isolation intérieure', icon: '🧱' },
  { name: 'Chaudière à condensation', icon: '🔥' },
  { name: 'Poêle à granulés', icon: '🪵' },
  { name: 'Assurances', icon: '🛡️' },
  { name: 'Mutuelle sénior', icon: '❤️' },
  { name: 'Naturalisation', icon: '📋' },
  { name: 'Titre de séjour', icon: '🪪' },
  { name: 'Immobilier', icon: '🏢' },
  { name: 'Prime Adapt\'', icon: '💰' },
  { name: 'Défiscalisation', icon: '📊' },
  { name: 'Compte bancaire', icon: '🏦' },
  { name: 'Vélo cargo', icon: '🚲' },
  { name: 'LEDs', icon: '💡' },
  { name: 'Bornes de recharge', icon: '⚡' },
  { name: 'Prothèses auditives', icon: '👂' },
];

// Features data
const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Des leads frais, exclusifs et performants',
    description: 'Des contacts vérifiés, prêts à convertir — livrés en moins de 24h',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Un ciblage marketing précis',
    description: 'Des campagnes optimisées pour un meilleur taux de transformation',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: 'Des stratégies sur mesure',
    description: 'Créées selon vos objectifs et votre volume de leads souhaité',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Un partenaire dédié',
    description: 'Un interlocuteur unique pour un accompagnement personnalisé',
  },
];

// Process steps data
const steps = [
  {
    number: '01',
    title: 'Analyse et ciblage',
    description: 'Nous analysons ensemble vos besoins et déterminons les critères de segmentation les plus pertinents.',
  },
  {
    number: '02',
    title: 'Activation des leviers',
    description: 'Nous déployons des campagnes multicanales sur les plateformes les plus performantes.',
  },
  {
    number: '03',
    title: 'Livraison de leads frais',
    description: 'Vous recevez en temps réel des leads frais et qualifiés, issus de nos campagnes actives.',
  },
];

// Platform logos
const platforms = [
  { name: 'Google Ads', color: '#4285F4' },
  { name: 'Facebook', color: '#1877F2' },
  { name: 'TikTok', color: '#000000' },
  { name: 'YouTube', color: '#FF0000' },
  { name: 'Taboola', color: '#0066FF' },
  { name: 'Bing', color: '#008373' },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-primary/5' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold text-dark">
                Styls<span className="gradient-text">ofresh</span>
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-dark/70 hover:text-primary transition-colors font-medium">Accueil</a>
              <a href="#agence" className="text-dark/70 hover:text-primary transition-colors font-medium">L&apos;agence</a>
              <a href="#contact" className="text-dark/70 hover:text-primary transition-colors font-medium">Contact</a>
            </div>

            {/* CTA Button */}
            <button className="btn-primary hidden sm:flex">
              <span>Je commande mes Leads</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-mesh bg-grid">
        {/* Animated blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-blob animation-delay-400" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl animate-blob animation-delay-800" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary font-medium text-sm">+30 secteurs d&apos;activité</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-tight text-balance">
                Notre métier?{' '}
                <span className="gradient-text">Vous alimenter en leads exclusifs</span>{' '}
                et hautement qualifiés !
              </h1>

              <p className="text-lg text-dark/70 max-w-xl leading-relaxed">
                Nous intervenons dans de nombreux secteurs d&apos;activités et sur toute la France,
                la Suisse et la Belgique. Quelle que soit la taille de votre structure,
                nous vous fournissons les leads de qualité chaque jour.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary group">
                  <span className="flex items-center gap-2">
                    Je commande mes Leads
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </button>
                <button className="btn-outline">
                  <span>Parler à un conseiller</span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-dark/10">
                <div>
                  <p className="text-3xl font-bold gradient-text">98%</p>
                  <p className="text-dark/60 text-sm mt-1">Satisfaction client</p>
                </div>
                <div>
                  <p className="text-3xl font-bold gradient-text">30+</p>
                  <p className="text-dark/60 text-sm mt-1">Secteurs couverts</p>
                </div>
                <div>
                  <p className="text-3xl font-bold gradient-text">24h</p>
                  <p className="text-dark/60 text-sm mt-1">Livraison rapide</p>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square">
                {/* Main card */}
                <div className="absolute inset-0 glass-card p-8 animate-float">
                  <div className="h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-dark">Performance en hausse</h3>
                      <p className="text-dark/60">Vos leads qualifiés arrivent en temps réel</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-dark/60">Taux de conversion</span>
                        <span className="font-bold text-primary">+45%</span>
                      </div>
                      <div className="h-2 bg-dark/5 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-primary to-secondary rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 glass-card p-4 animate-float-delayed">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                      <span className="text-secondary text-lg">✓</span>
                    </div>
                    <div>
                      <p className="font-semibold text-dark text-sm">Nouveau lead</p>
                      <p className="text-dark/50 text-xs">Il y a 2 min</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 glass-card p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-accent text-lg">🔥</span>
                    </div>
                    <div>
                      <p className="font-semibold text-dark text-sm">Lead qualifié</p>
                      <p className="text-dark/50 text-xs">Prêt à convertir</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark">
              Commandez vos leads dans{' '}
              <span className="gradient-text">plus de 30 secteurs</span>
            </h2>
            <p className="text-dark/60 max-w-2xl mx-auto">
              Nous couvrons tous les secteurs porteurs pour alimenter votre croissance
            </p>
          </div>
        </div>

        {/* Infinite scroll container */}
        <div className="relative overflow-hidden py-8">
          <div className="flex animate-scroll-left">
            {[...sectors, ...sectors].map((sector, index) => (
              <div key={index} className="sector-pill mx-2 flex-shrink-0">
                <span className="text-xl">{sector.icon}</span>
                <span>{sector.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Second row - reverse direction */}
        <div className="relative overflow-hidden py-8">
          <div className="flex animate-scroll-left" style={{ animationDirection: 'reverse', animationDuration: '35s' }}>
            {[...sectors.slice().reverse(), ...sectors.slice().reverse()].map((sector, index) => (
              <div key={index} className="sector-pill mx-2 flex-shrink-0">
                <span className="text-xl">{sector.icon}</span>
                <span>{sector.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Visual */}
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 flex items-center justify-center">
                <div className="w-full h-full rounded-2xl bg-white shadow-2xl shadow-primary/10 p-8 flex flex-col justify-center">
                  <div className="space-y-6">
                    {/* Chart bars */}
                    <div className="space-y-4">
                      {[85, 92, 78, 95].map((value, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <span className="text-dark/40 text-sm w-8">Q{i + 1}</span>
                          <div className="flex-1 h-8 bg-dark/5 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-1000"
                              style={{
                                width: `${value}%`,
                                background: `linear-gradient(90deg, #0066FF ${100 - value}%, #00D4AA 100%)`
                              }}
                            />
                          </div>
                          <span className="font-bold text-dark w-12">{value}%</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-center text-dark/60 font-medium">Taux de conversion moyen</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-dark leading-tight">
                Améliorez vos performances commerciales avec nos{' '}
                <span className="gradient-text">leads qualifiés</span>
              </h2>

              <p className="text-lg text-dark/70 leading-relaxed">
                Grâce à des actions marketing précises et stratégiquement déployées sur les canaux
                les plus performants, nous concevons des campagnes uniques et sur mesure, adaptées
                à votre secteur d&apos;activité et à vos objectifs commerciaux.
              </p>

              <ul className="space-y-4">
                {[
                  'Leads exclusifs et non mutualisés',
                  'Données vérifiées et conformes RGPD',
                  'Livraison en temps réel',
                  'Accompagnement personnalisé',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-dark/80">{item}</span>
                  </li>
                ))}
              </ul>

              <button className="btn-primary">
                <span>Boostez vos performances</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark">
              Des campagnes pensées pour générer des{' '}
              <span className="gradient-text">leads frais et qualifiés</span>
            </h2>
            <p className="text-dark/60 max-w-2xl mx-auto">
              Notre processus en 3 étapes pour vous garantir les meilleurs résultats
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="step-card group">
                <div className="space-y-6">
                  <div className="step-number group-hover:scale-110 transition-transform duration-300">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-dark">{step.title}</h3>
                  <p className="text-dark/60 leading-relaxed">{step.description}</p>
                </div>

                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-primary/30 to-secondary/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Pourquoi choisir{' '}
              <span className="gradient-text">Stylsofresh</span> ?
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              4 bonnes raisons de nous faire confiance pour votre acquisition de leads
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="card-feature bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 group">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-dark/40 font-medium mb-8">
            Nous activons les leviers les plus performants
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="px-6 py-3 rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <span className="font-bold text-dark/70">{platform.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agency Section */}
      <section id="agence" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-dark">
                L&apos;agence{' '}
                <span className="gradient-text">Stylsofresh</span>
              </h2>

              <p className="text-lg text-dark/70 leading-relaxed">
                Chez Stylsofresh nous ne vendons pas de promesses, mais des objectifs et des
                résultats concrets sur vos performances commerciales.
              </p>

              <p className="text-lg text-dark/70 leading-relaxed">
                Boostez votre taux de transformation, votre chiffre d&apos;affaires et votre croissance
                avec notre expertise en acquisition de leads qualifiés.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-primary/5">
                  <p className="text-4xl font-bold gradient-text">5+</p>
                  <p className="text-dark/60 mt-2">Années d&apos;expérience</p>
                </div>
                <div className="p-6 rounded-2xl bg-secondary/5">
                  <p className="text-4xl font-bold gradient-text">500+</p>
                  <p className="text-dark/60 mt-2">Clients satisfaits</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-secondary p-1">
                <div className="w-full h-full rounded-[22px] bg-white flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <span className="text-white font-bold text-5xl">S</span>
                    </div>
                    <p className="text-2xl font-bold text-dark">Stylsofresh</p>
                    <p className="text-dark/60">Votre partenaire acquisition</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary" />
        <div className="absolute inset-0 bg-grid opacity-10" />

        {/* Floating shapes */}
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white/20 rounded-full animate-float" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border-2 border-white/20 rounded-2xl rotate-12 animate-float-delayed" />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/10 rounded-full animate-float" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Prêts à vous lancer ?{' '}
              <span className="block mt-2">Stylsofresh optimise votre prospection commerciale !</span>
            </h2>

            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Rejoignez les centaines d&apos;entreprises qui nous font confiance pour leur acquisition de leads
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="px-8 py-4 bg-white text-primary rounded-full font-semibold hover:bg-white/90 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/20">
                C&apos;est parti !
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
                Parler à un conseiller
              </button>
            </div>

            {/* Contact info */}
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <a href="tel:+33759700315" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+33 7 59 70 03 15</span>
              </a>
              <a href="https://wa.me/33759700315" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2 space-y-4">
              <a href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-2xl font-bold text-white">
                  Styls<span className="text-secondary">ofresh</span>
                </span>
              </a>
              <p className="text-white/60 max-w-md">
                Votre partenaire de confiance pour l&apos;acquisition de leads qualifiés.
                Plus de 30 secteurs couverts en France, Suisse et Belgique.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-bold text-white mb-4">Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/60 hover:text-white transition-colors">Accueil</a></li>
                <li><a href="#agence" className="text-white/60 hover:text-white transition-colors">L&apos;agence</a></li>
                <li><a href="#contact" className="text-white/60 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-4">Légal</h4>
              <ul className="space-y-3">
                <li><a href="/legal/mentions-legales" className="text-white/60 hover:text-white transition-colors">Mentions légales</a></li>
                <li><a href="/legal/cgv" className="text-white/60 hover:text-white transition-colors">CGV</a></li>
                <li><a href="/legal/confidentialite" className="text-white/60 hover:text-white transition-colors">Confidentialité</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2025 Stylsofresh. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-white/40 text-sm">France • Suisse • Belgique</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
