"use client"

import { motion } from "framer-motion"
import { Phone, Mail, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const navItems = [
  { name: "Inicio", href: "/" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Servicios", href: "/servicios" },
  { name: "Contacto", href: "/contactanos" },
]

export default function Header() {
  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border-b border-primary/20 backdrop-blur-xl bg-background/60 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 text-sm">
            <div className="flex items-center gap-6 text-foreground/70">
              <a href="tel:+573102276914" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">310 2276914</span>
              </a>
              <a href="mailto:eventos@hotmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">eventos@hotmail.com</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                href="/contactanos" 
                className="text-foreground/70 hover:text-foreground transition-colors"
              >
                Soporte
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-medium hover:bg-primary/30 transition-colors border border-primary/30"
              >
                Pago PSE
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="border-b border-primary/20 backdrop-blur-lg bg-background/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <Link href="/" className="flex items-center gap-4 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-20 h-20 animate-pulse-glow rounded-lg overflow-hidden"
              >
                <Image
                  src="/images/logo.png"
                  alt="Casa de Eventos Laura Sofia"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </Link>

            <nav className="hidden sm:flex items-center gap-8" aria-label="Navegación principal">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="relative text-foreground/70 hover:text-primary transition-colors py-2 group font-medium"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href="/contactanos"
                className="hidden sm:flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5 animate-pulse-glow"
              >
                Reservar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.nav>
    </>
  )
}
