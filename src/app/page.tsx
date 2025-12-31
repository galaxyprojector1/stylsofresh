'use client'

import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Star } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-white to-primary-50" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-8">
              <Sparkles className="w-4 h-4" />
              Nettoyage Premium de Sneakers
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-7xl font-bold tracking-tight text-dark mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Redonnez vie a vos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              sneakers
            </span>
          </motion.h1>

          <motion.p
            className="text-xl text-dark/70 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Service de nettoyage professionnel pour vos baskets preferees.
            Qualite premium, resultats garantis.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button className="group flex items-center gap-2 bg-primary hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40">
              Reserver maintenant
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-dark px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-gray-200">
              Voir nos services
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-dark/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-white"
                  />
                ))}
              </div>
              <span>+500 clients satisfaits</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-accent text-accent" />
              ))}
              <span className="ml-1">4.9/5 sur Google</span>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
