import { useParams, Link } from 'wouter';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function Collection() {
  const params = useParams();
  const slug = params.slug || '';

  const collectionTitles: Record<string, string> = {
    'masculinos': 'Colección Masculina',
    'femeninos': 'Colección Femenina',
    'arabe': 'Perfumería Árabe',
    'mas-vendidos': 'Los Más Elegidos',
  };

  const collectionDescriptions: Record<string, string> = {
    'masculinos': 'Aromas que definen carácter, fuerza y sofisticación.',
    'femeninos': 'Esencias diseñadas para deslumbrar, envolver y cautivar.',
    'arabe': 'La opulencia de Oriente, notas cálidas, especiadas y extraordinariamente duraderas.',
    'mas-vendidos': 'Las fragancias favoritas de nuestros clientes. Acierto seguro.',
  };

  const title = collectionTitles[slug] || 'Colección';
  const description = collectionDescriptions[slug] || 'Descubrí nuestra selección exclusiva.';

  let filteredProducts = products.filter(p =>
    p.collection === slug ||
    p.category === slug ||
    p.collections?.includes(slug)
  );

  if (slug === 'mas-vendidos') {
    filteredProducts = products.filter(p =>
      p.isBestseller || p.collection === 'mas-vendidos' || p.collections?.includes('mas-vendidos')
    );
  } else if (slug === 'masculinos') {
    filteredProducts = products.filter(p =>
      p.category === 'masculino' || p.collections?.includes('masculinos')
    );
  } else if (slug === 'femeninos') {
    filteredProducts = products.filter(p =>
      p.category === 'femenino' || p.collections?.includes('femeninos')
    );
  } else if (slug === 'arabe') {
    filteredProducts = products.filter(p =>
      p.category === 'arabe' || p.collections?.includes('arabe')
    );
  }

  // Sort: in-stock first, then out-of-stock
  filteredProducts = [
    ...filteredProducts.filter(p => p.inStock),
    ...filteredProducts.filter(p => !p.inStock),
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container px-6">
        <nav className="text-xs uppercase tracking-widest text-muted-foreground mb-8 flex gap-2">
          <Link href="/" className="hover:text-foreground">Inicio</Link>
          <span>/</span>
          <Link href="/perfumes" className="hover:text-foreground">Colecciones</Link>
          <span>/</span>
          <span className="text-foreground">{title}</span>
        </nav>

        <div className="mb-16 text-center max-w-2xl mx-auto border-b border-border pb-16">
          <h1 className="font-display text-4xl md:text-5xl mb-6">{title}</h1>
          <p className="text-lg text-muted-foreground font-light">{description}</p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-secondary border border-border">
            <h3 className="font-display text-2xl mb-4">Colección vacía</h3>
            <p className="text-muted-foreground mb-8">Pronto agregaremos nuevas fragancias a esta colección.</p>
            <Link href="/perfumes" className="inline-block bg-foreground text-background px-8 py-4 uppercase tracking-widest text-sm hover:bg-accent transition-colors">
              Ver Catálogo Completo
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8 flex items-center gap-6 text-sm text-muted-foreground">
              <span>{filteredProducts.length} producto{filteredProducts.length !== 1 && 's'}</span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent inline-block" /> En stock
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 inline-block" /> Vendido
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
