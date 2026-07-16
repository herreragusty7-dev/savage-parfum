import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Link } from 'wouter';
import { ArrowRight, Shield, Truck, Lock, Star, Instagram } from 'lucide-react';
import { SiTiktok } from 'react-icons/si';
import useEmblaCarousel from 'embla-carousel-react';
import { useState } from 'react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};


export default function Home() {
  const inStock = products.filter(p => p.inStock);
  const outOfStock = products.filter(p => !p.inStock);
  const allFeatured = [...inStock, ...outOfStock];

  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'start', breakpoints: { '(min-width: 768px)': { active: false } } });

  const collections = [
    { name: "Masculinos", slug: "masculinos", className: "col-span-2 md:col-span-2 row-span-2 bg-gradient-to-br from-zinc-900 to-black" },
    { name: "Femeninos", slug: "femeninos", className: "col-span-2 md:col-span-1 row-span-1 bg-gradient-to-br from-rose-950 to-stone-900" },
    { name: "Árabes", slug: "arabe", className: "col-span-2 md:col-span-1 row-span-1 bg-gradient-to-br from-[#2A1E14] to-black" },
    { name: "Más Vendidos", slug: "mas-vendidos", className: "col-span-2 md:col-span-2 row-span-1 bg-gradient-to-br from-amber-950 to-stone-900" },
  ];

  const promos = [
    "ENVÍOS GRATIS A PARTIR DE $79.999",
    "12 CUOTAS EN COMPRAS MAYORES A $149.999",
    "ENVÍOS GRATIS A PARTIR DE $79.999",
    "12 CUOTAS EN COMPRAS MAYORES A $149.999",
    "ENVÍOS GRATIS A PARTIR DE $79.999",
    "12 CUOTAS EN COMPRAS MAYORES A $149.999",
    "ENVÍOS GRATIS A PARTIR DE $79.999",
    "12 CUOTAS EN COMPRAS MAYORES A $149.999",
  ];

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] to-[#1A1410] z-0" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnPjxmaWx0ZXIgaWQ9J24nPmZlVHVyYnVsZW5jZSB0eXBlPSdmcmFjdGFsTm9pc2UnIGJhc2VGcmVxdWVuY3k9JzAuNzUnIG51bU9jdGF2ZXM9JzMnIHN0aXRjaFRpbGVzPSdzdGl0Y2gnLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyBmaWx0ZXI9J3VybCgjbiknIG9wYWNpdHk9JzAuMDUnLz48L3N2Zz4=')] mix-blend-overlay z-0" />

        <div className="container relative z-10 text-center px-6 flex flex-col items-center">
          {/* Brand Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-10 flex justify-center"
          >
            <img
              src="https://res.cloudinary.com/z0klcira/image/upload/v1784243943/imagen_2026-07-16_201900385_m1xruh.png"
              alt="Savage Parfum"
              className="h-28 md:h-36 w-auto object-contain drop-shadow-2xl"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="font-display text-white text-[clamp(3rem,8vw,8rem)] leading-none tracking-tight mb-6"
          >
            SAVAGE PARFUM
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "100px" }}
            transition={{ delay: 0.9, duration: 1 }}
            className="h-px bg-accent mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-white/80 text-lg md:text-xl font-light tracking-wide mb-12 max-w-lg"
          >
            La esencia del lujo en cada fragancia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto"
          >
            <Link href="/perfumes" className="flex-1 bg-transparent border border-accent text-white hover:bg-accent py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300 text-center">
              Explorar Colección
            </Link>
            <Link href="/coleccion/mas-vendidos" className="flex-1 bg-transparent border border-white/30 text-white hover:border-white hover:bg-white/5 py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300 text-center">
              Más Vendidos
            </Link>
          </motion.div>
        </div>
      </section>

      {/* DESCUENTOS Banner */}
      <section className="py-5 border-y border-border bg-foreground overflow-hidden">
        <div className="descuentos-marquee">
          <div className="descuentos-content">
            {promos.map((promo, i) => (
              <span key={i} className="flex items-center gap-6 whitespace-nowrap">
                <span className="text-background text-[11px] uppercase tracking-[0.25em] font-medium">{promo}</span>
                <span className="text-accent text-lg leading-none">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DESCUENTOS Info */}
      <section className="py-10 border-b border-border bg-secondary">
        <div className="container px-6">
          <div className="text-center mb-6">
            <h3 className="text-xs uppercase tracking-[0.25em] text-accent flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-accent/50" />
              Descuentos
              <span className="w-8 h-px bg-accent/50" />
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-8 h-px bg-accent flex-shrink-0 hidden sm:block" />
              <p className="font-display text-xl md:text-2xl">
                Envíos Gratis a partir de{' '}
                <span className="text-accent">$79.999</span>
              </p>
            </div>
            <div className="w-px h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-8 h-px bg-accent flex-shrink-0 hidden sm:block" />
              <p className="font-display text-xl md:text-2xl">
                12 Cuotas en compras mayores a{' '}
                <span className="text-accent">$149.999</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 md:py-32">
        <div className="container px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="mb-6 text-center"
          >
            <h2 className="font-display text-4xl mb-4">Destacados</h2>
            <div className="w-12 h-px bg-accent mx-auto mb-4" />
            <p className="text-sm text-muted-foreground uppercase tracking-widest">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent inline-block" /> En stock disponible
                <span className="ml-4 w-2 h-2 rounded-full bg-muted-foreground/40 inline-block" /> Vendido
              </span>
            </p>
          </motion.div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 -ml-6 md:ml-0 px-6 md:px-0 md:grid md:grid-cols-4">
              {allFeatured.map(product => (
                <div key={product.id} className="flex-[0_0_75%] min-w-0 md:flex-auto">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/perfumes" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:text-accent transition-colors pb-1 border-b border-foreground hover:border-accent">
              Ver toda la colección <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24 bg-secondary">
        <div className="container px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="mb-16"
          >
            <h2 className="font-display text-4xl mb-4">Colecciones</h2>
            <div className="w-12 h-px bg-accent" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[220px]">
            {collections.map((collection, i) => (
              <motion.div
                key={collection.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`${collection.className} relative group overflow-hidden cursor-pointer`}
              >
                <Link href={`/coleccion/${collection.slug}`} className="absolute inset-0">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-4 border border-white/0 group-hover:border-accent/50 transition-colors duration-500 pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                    <h3 className="font-display text-2xl md:text-3xl text-white group-hover:scale-105 transition-transform duration-700">{collection.name}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial */}
      <section className="py-32 bg-[#111111] text-white">
        <div className="container px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="font-display italic text-4xl md:text-[clamp(2.5rem,5vw,5rem)] leading-tight"
            >
              "Cada fragancia cuenta una historia."
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p className="text-white/70 text-lg font-light leading-relaxed mb-8 max-w-md">
                No vendemos perfumes, ofrecemos recuerdos embotellados. Una cuidada selección de las casas perfumistas más exclusivas del mundo, para quienes eligen dejar una huella imborrable.
              </p>
              <Link href="/perfumes" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-accent hover:text-white transition-colors pb-1 border-b border-accent hover:border-white">
                Explorar Colección
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl mb-4">Por Qué Elegirnos</h2>
            <div className="w-12 h-px bg-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
            {[
              { icon: Shield, title: "100% Originales", desc: "Garantía de autenticidad en cada frasco." },
              { icon: Truck, title: "Envíos a todo el país", desc: "Entrega segura y rápida a tu puerta." },
              { icon: Instagram, title: "Atención Premium", desc: "Asesoramiento personalizado por Instagram." },
              { icon: Lock, title: "Compra Segura", desc: "Tus datos protegidos siempre." },
              { icon: Star, title: "Excelente Reputación", desc: "Clientes satisfechos en todo el país." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center flex flex-col items-center"
              >
                <feature.icon className="w-8 h-8 text-accent mb-6" strokeWidth={1.5} />
                <h4 className="font-display text-lg mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-24 bg-secondary">
        <div className="container px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl mb-4">Contacto</h2>
            <div className="w-12 h-px bg-accent mx-auto mb-4" />
            <p className="text-muted-foreground font-light">Seguinos y escribinos — te respondemos al instante.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Instagram */}
            <motion.a
              href="https://www.instagram.com/savageparfum_/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col items-center gap-4 bg-background border border-border p-10 hover:border-accent/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Instagram</p>
                <p className="font-display text-2xl group-hover:text-accent transition-colors">@savageparfum_</p>
              </div>
            </motion.a>

            {/* TikTok */}
            <motion.a
              href="https://www.tiktok.com/@savageparfum"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col items-center gap-4 bg-background border border-border p-10 hover:border-accent/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-[#010101] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <SiTiktok className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">TikTok</p>
                <p className="font-display text-2xl group-hover:text-accent transition-colors">@savageparfum</p>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32">
        <div className="container px-6 max-w-2xl text-center">
          <h2 className="font-display text-4xl mb-4">Recibí las novedades antes que nadie.</h2>
          <p className="text-muted-foreground mb-12 font-light text-lg">Acceso exclusivo a preventas, colecciones limitadas y eventos especiales.</p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-secondary p-6 border border-border text-center"
            >
              <h3 className="font-display text-2xl text-accent mb-2">Gracias por suscribirte</h3>
              <p className="text-muted-foreground">Pronto recibirás nuestras novedades en tu correo.</p>
            </motion.div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                required
                placeholder="Tu correo electrónico"
                value={email}
                onChange={e => setEmail(e.target.value)}
                data-testid="input-newsletter-email"
                className="flex-1 border-b border-foreground/20 py-4 px-2 bg-transparent focus:outline-none focus:border-foreground transition-colors rounded-none placeholder:text-muted-foreground"
              />
              <button type="submit" data-testid="button-newsletter-submit" className="bg-foreground text-background px-8 py-4 uppercase tracking-widest text-sm hover:bg-accent transition-colors whitespace-nowrap">
                Suscribirse
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
