import { Link } from 'wouter';
import { Instagram } from 'lucide-react';
import { SiTiktok } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl tracking-[0.1em] mb-2">SAVAGE PARFUM</h3>
            <p className="text-white/50 text-sm mb-6 font-light tracking-wide">
              La esencia del lujo en cada fragancia
            </p>
            <div className="flex gap-5 mt-6">
              <a
                href="https://www.instagram.com/savageparfum_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors text-sm"
              >
                <Instagram className="w-5 h-5" />
                <span className="tracking-wide">@savageparfum_</span>
              </a>
              <a
                href="https://www.tiktok.com/@savageparfum"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors text-sm"
              >
                <SiTiktok className="w-4 h-4" />
                <span className="tracking-wide">@savageparfum</span>
              </a>
            </div>
          </div>

          {/* Colecciones */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-accent mb-6 font-medium">Colecciones</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li><Link href="/coleccion/masculinos" className="hover:text-white transition-colors">Masculinos</Link></li>
              <li><Link href="/coleccion/femeninos" className="hover:text-white transition-colors">Femeninos</Link></li>
              <li><Link href="/coleccion/arabe" className="hover:text-white transition-colors">Árabes</Link></li>
              <li><Link href="/coleccion/mas-vendidos" className="hover:text-white transition-colors">Más Vendidos</Link></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-accent mb-6 font-medium">Contacto</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li>
                <a
                  href="https://www.instagram.com/savageparfum_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" /> @savageparfum_
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@savageparfum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <SiTiktok className="w-3.5 h-3.5" /> @savageparfum
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Savage Parfum. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/savageparfum_/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" /> Instagram
            </a>
            <a
              href="https://www.tiktok.com/@savageparfum"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
            >
              <SiTiktok className="w-3 h-3" /> TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
