import Image from "next/image"
import { ArrowRight, Star, Sparkles, Heart, Calendar, PartyPopper, Users } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Quinceaños",
    subtitle: "Festejos de 15 años con decoración, música y sorpresas inolvidables.",
    icon: Sparkles,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Quincea%C3%B1os-sunYFr7S3oMoSNJlzn5zS9kwcEwDpr.jpeg",
    features: ["Decoración temática", "DJ y animación", "Montaje de banquete"],
  },
  {
    title: "Bodas",
    subtitle: "Eventos románticos y elegantes pensados para cada pareja.",
    icon: Heart,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Boda-Ogs3KW1K3jkd7xDlypy6pMwVFnPU6r.jpeg",
    features: ["Ceremonia y recepción", "Decoración floral", "Coordinación integral"],
  },
  {
    title: "Bautizos",
    subtitle: "Celebraciones íntimas para dar la bienvenida a los más pequeños.",
    icon: Star,
    image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=800&q=80",
    features: ["Ambientación familiar", "Servicio de catering", "Detalles personalizados"],
  },
  {
    title: "Eventos Corporativos",
    subtitle: "Reuniones profesionales con imagen, logística y tecnología.",
    icon: Calendar,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    features: ["Montaje corporativo", "Coffee break y catering", "Proyección y sonido"],
  },
  {
    title: "Fiestas Infantiles",
    subtitle: "Diversión total con juegos, shows y decoración temática.",
    icon: PartyPopper,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Fiestas_Infanties-01B18H9mAiYjNVnMLqeRRRTUEgiz6J.jpeg",
    features: ["Shows infantiles", "Decoración lúdica", "Zona de regalos"],
  },
  {
    title: "Reuniones Familiares",
    subtitle: "Encuentros cálidos con todos los detalles cubiertos.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
    features: ["Ambiente acogedor", "Menú familiar", "Atención personalizada"],
  },
]

export default function ServiciosPage() {
  return (
    <main className="min-h-screen bg-background text-foreground px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium border border-primary/30 mb-4">
            <Star className="w-4 h-4" fill="currentColor" />
            Servicios completos
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            Servicios para tu evento <span className="text-primary">hecho a tu medida</span>
          </h1>
          <p className="mx-auto max-w-2xl text-foreground/70 text-lg">
            Descubre las opciones que ofrecemos para bodas, quinceaños, bautizos, eventos corporativos, fiestas infantiles y reuniones familiares.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-2xl h-[420px]"
            >
              {/* Background Image */}
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 border border-primary/30 backdrop-blur-sm mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>

                <h2 className="text-2xl font-serif font-bold text-white mb-2">{service.title}</h2>
                <p className="text-white/80 text-sm leading-relaxed mb-4">{service.subtitle}</p>

                <ul className="space-y-2 text-white/70 mb-4">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/cotizacion"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                >
                  Ver más
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
