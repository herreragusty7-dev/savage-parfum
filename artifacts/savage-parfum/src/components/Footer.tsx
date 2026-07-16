import { Link } from 'wouter';
import { Instagram, MessageCircle } from 'lucide-react';
import { SiTiktok } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl tracking-[0.1em] mb-4">SAVAGE PARFUM</h3>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed">
              La esencia del lujo en cada fragancia. Un atelier privado donde el silencio huele a sándalo y obsidiana.
            </p>
            <div className="flex gap-6 mt-8">
              <a href="#" className="text-white/60 hover:text-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-accent transition-colors">
                <SiTiktok className="w-4 h-4 mt-0.5" />
              </a>
              <a href="#" className="text-white/60 hover:text-accent transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest text-accent mb-6 font-medium">Colecciones</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/70">
              <li><Link href="/coleccion/nicho" className="hover:text-white transition-colors">Nicho</Link></li>
              <li><Link href="/coleccion/arabe" className="hover:text-white transition-colors">Árabes</Link></li>
              <li><Link href="/coleccion/mas-vendidos" className="hover:text-white transition-colors">Más Vendidos</Link></li>
              <li><Link href="/coleccion/novedades" className="hover:text-white transition-colors">Novedades</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-accent mb-6 font-medium">Atención</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Envíos y Devoluciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Savage Parfum. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>MercadoPago</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
