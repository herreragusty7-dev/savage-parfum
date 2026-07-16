import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Link } from 'wouter';
import { ArrowRight, Shield, Truck, MessageCircle, Lock, Star } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { useState } from 'react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Home() {
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);
  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'start', breakpoints: { '(min-width: 768px)': { active: false } } });
  const [reviewsRef] = useEmblaCarousel({ loop: true, align: 'center' });

  const brands = ['Armaf', 'Lattafa', 'Maison Alhambra', 'Afnan', 'Rasasi', 'Fragrance World', 'Jean Paul Gaultier', 'Dior', 'Versace', 'Yves Saint Laurent', 'Carolina Herrera', 'Paco Rabanne', 'Creed', 'Xerjoff', 'Tom Ford'];
  
  const reviews = [
    { name: "Martina R.", location: "Buenos Aires", text: "El empaque es un lujo. El perfume de Lattafa que compré superó todas mis expectativas en cuanto a duración." },
    { name: "Santiago M.", location: "Córdoba", text: "Excelente atención por WhatsApp. Me asesoraron para elegir un perfume nicho y acertaron 100% con mis gustos." },
    { name: "Valentina G.", location: "Rosario", text: "Envío súper rápido. Baccarat Rouge original, código verificable. Volveré a comprar sin dudas." },
    { name: "Lucas P.", location: "Mendoza", text: "Increíble la variedad de marcas árabes que tienen. El Club de Nuit dura más de 12 horas en piel." },
    { name: "Camila V.", location: "Neuquén", text: "Me sentí en una boutique de París comprando acá. Todo el proceso impecable y los perfumes son una locura." },
  ];

  const collections = [
    { name: "Masculinos", slug: "masculinos", className: "col-span-2 md:col-span-2 row-span-2 bg-gradient-to-br from-zinc-900 to-black" },
    { name: "Femeninos", slug: "femeninos", className: "col-span-2 md:col-span-1 row-span-1 bg-gradient-to-br from-rose-950 to-stone-900" },
    { name: "Unisex", slug: "unisex", className: "col-span-2 md:col-span-1 row-span-1 bg-gradient-to-br from-slate-900 to-stone-950" },
    { name: "Árabes", slug: "arabe", className: "col-span-2 md:col-span-2 row-span-1 bg-gradient-to-br from-[#2A1E14] to-black" },
    { name: "Nicho", slug: "nicho", className: "col-span-2 md:col-span-1 row-span-2 bg-gradient-to-br from-indigo-950 to-black" },
    { name: "Novedades", slug: "novedades", className: "col-span-2 md:col-span-1 row-span-1 bg-gradient-to-br from-emerald-950 to-black" },
    { name: "Más Vendidos", slug: "mas-vendidos", className: "col-span-2 md:col-span-2 row-span-1 bg-gradient-to-br from-amber-950 to-stone-900" },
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
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-display text-white text-[clamp(3rem,8vw,8rem)] leading-none tracking-tight mb-6"
          >
            SAVAGE PARFUM
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "100px" }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-px bg-accent mb-8"
          />

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-white/80 text-lg md:text-xl font-light tracking-wide mb-12 max-w-lg"
          >
            La esencia del lujo en cada fragancia.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto"
          >
            <Link href="/perfumes" className="flex-1 bg-transparent border border-accent text-white hover:bg-accent py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300">
              Ver Catálogo
            </Link>
            <Link href="/coleccion/nicho" className="flex-1 bg-transparent border border-white/30 text-white hover:border-white hover:bg-white/5 py-4 px-8 uppercase tracking-widest text-sm transition-all duration-300">
              Colección Nicho
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brands Marquee */}
      <section className="py-12 border-b border-border bg-background">
        <div className="container text-center mb-6">
          <h3 className="text-xs uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-4">
            <span className="w-8 h-px bg-accent/50" />
            Nuestras Marcas
            <span className="w-8 h-px bg-accent/50" />
          </h3>
        </div>
        <div className="marquee-container opacity-60">
          <div className="marquee-content gap-16 md:gap-24 text-sm uppercase tracking-widest font-medium">
            {[...brands, ...brands].map((brand, i) => (
              <span key={i} className="whitespace-nowrap">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 md:py-32">
        <div className="container px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="mb-16 text-center"
          >
            <h2 className="font-display text-4xl mb-4">Destacados</h2>
            <div className="w-12 h-px bg-accent mx-auto" />
          </motion.div>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 -ml-6 md:ml-0 px-6 md:px-0 md:grid md:grid-cols-4">
              {bestsellers.map(product => (
                <div key={product.id} className="flex-[0_0_80%] min-w-0 md:flex-auto">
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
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
                No vendemos perfumes, ofrecemos recuerdos embotellados. Una cuidada selección de las casas perfumistas más exclusivas del mundo, seleccionadas para quienes eligen dejar una huella imborrable.
              </p>
              <Link href="/nosotros" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-accent hover:text-white transition-colors pb-1 border-b border-accent hover:border-white">
                Nuestra Historia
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
              { icon: MessageCircle, title: "Atención Premium", desc: "Asesoramiento personalizado." },
              { icon: Lock, title: "Compra Segura", desc: "Tus datos protegidos siempre." },
              { icon: Star, title: "Excelente Reputación", desc: "Miles de clientes satisfechos." }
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

      {/* Reviews */}
      <section className="py-24 bg-secondary overflow-hidden">
        <div className="container px-6 mb-12 text-center">
          <h2 className="font-display text-3xl mb-4">Lo Que Dicen Nuestros Clientes</h2>
          <div className="w-12 h-px bg-accent mx-auto" />
        </div>

        <div className="container px-0 md:px-6">
          <div className="overflow-hidden" ref={reviewsRef}>
            <div className="flex gap-6 -ml-6 md:ml-0 px-6 md:px-0">
              {reviews.map((review, i) => (
                <div key={i} className="flex-[0_0_85%] md:flex-[0_0_400px] min-w-0">
                  <div className="bg-background p-8 border border-border h-full flex flex-col">
                    <div className="flex gap-1 text-accent mb-6">
                      {[1,2,3,4,5].map(s => <span key={s} className="text-lg leading-none">★</span>)}
                    </div>
                    <p className="font-display text-lg mb-8 flex-1 italic leading-relaxed">"{review.text}"</p>
                    <div>
                      <p className="font-medium text-sm uppercase tracking-widest">{review.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{review.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
                className="flex-1 border-b border-foreground/20 py-4 px-2 bg-transparent focus:outline-none focus:border-foreground transition-colors rounded-none placeholder:text-muted-foreground"
              />
              <button type="submit" className="bg-foreground text-background px-8 py-4 uppercase tracking-widest text-sm hover:bg-accent transition-colors whitespace-nowrap">
                Suscribirse
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
