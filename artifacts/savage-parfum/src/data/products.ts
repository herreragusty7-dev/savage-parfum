export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: 'masculino' | 'femenino' | 'unisex' | 'arabe' | 'nicho';
  collection: string;
  collections?: string[]; // additional collections this product belongs to
  concentration: 'EDP' | 'EDT' | 'Parfum' | 'EDP Intense';
  sizes: number[];
  olfactiveFamily: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  duration: string;
  projection: string;
  description: string;
  isNew?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
  images?: string[];
  gradientClass?: string;
}

export const products: Product[] = [
  // ─── IN STOCK ────────────────────────────────────────────────────────────────
  {
    id: "khamrah-qahwa",
    name: "Khamrah Qahwa",
    brand: "Lattafa",
    price: 69999,
    originalPrice: 87499,
    category: "arabe",
    collection: "arabe",
    collections: ["masculinos", "mas-vendidos"],
    concentration: "EDP",
    sizes: [100],
    olfactiveFamily: "Oriental Gourmand · Café",
    topNotes: ["Café", "Canela", "Cardamomo", "Bergamota"],
    heartNotes: ["Rosa", "Jazmín", "Azafrán", "Praliné", "Dátiles"],
    baseNotes: ["Oud", "Ámbar", "Vainilla", "Almizcle", "Sándalo", "Haba tonka"],
    duration: "12+ horas",
    projection: "Enorme",
    description: "Una sinfonía oriental que abre con el abrazo oscuro del café recién tostado, especiado con canela y cardamomo. En el corazón, rosas y azafrán tejen un velo sensual antes de descansar sobre una base profunda de oud, ámbar y vainilla. Hipnótico, cálido y extraordinariamente duradero.",
    inStock: true,
    isNew: true,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242758/1784240743796_lhlliu.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242772/1784240774678_sbgp3j.png"
    ],
    gradientClass: "from-[#2A1E14] to-[#0D0803]"
  },
  {
    id: "odyssey-homme-white",
    name: "Odyssey Homme White",
    brand: "Armaf",
    price: 79999,
    originalPrice: 99999,
    category: "masculino",
    collection: "masculinos",
    collections: ["femeninos", "mas-vendidos"],
    concentration: "EDP",
    sizes: [100],
    olfactiveFamily: "Aromática Amaderada",
    topNotes: ["Bergamota", "Manzana", "Limón", "Pera"],
    heartNotes: ["Rosa", "Jazmín", "Cardamomo", "Iris", "Geranio"],
    baseNotes: ["Sándalo", "Ámbar", "Vainilla", "Almizcle blanco", "Pachulí"],
    duration: "8-10 horas",
    projection: "Moderada a Fuerte",
    description: "Una fragancia luminosa y seductora que combina la frescura cítrica de la bergamota con la calidez especiada del cardamomo. El corazón floral de rosa e iris evoluciona hacia una base amaderada de sándalo y ámbar, creando una estela sofisticada y elegante.",
    inStock: true,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242783/1784240849372_cr1h1q.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242800/1784240891977_lfhfmx.png"
    ],
    gradientClass: "from-slate-300 to-slate-500"
  },

  // ─── OUT OF STOCK (VENDIDOS) ─────────────────────────────────────────────────
  {
    id: "club-nuit-urban-man-elixir",
    name: "Club de Nuit Urban Man Elixir",
    brand: "Armaf",
    price: 55000,
    category: "masculino",
    collection: "masculinos",
    collections: ["mas-vendidos"],
    concentration: "EDP Intense",
    sizes: [105],
    olfactiveFamily: "Amaderada Especiada",
    topNotes: ["Pimienta negra", "Bergamota", "Limón", "Manzana"],
    heartNotes: ["Abedul", "Pachulí", "Jazmín", "Geranio"],
    baseNotes: ["Ámbar gris", "Almizcle", "Vainilla", "Sándalo"],
    duration: "10-12 horas",
    projection: "Fuerte",
    description: "La versión más intensa y audaz del icónico Club de Nuit. Un elixir amaderado y especiado que combina la frescura de la pimienta negra con la profundidad del abedul ahumado. Para hombres que dejan una marca imborrable.",
    inStock: false,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242818/1784240979815_kredgk.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242833/1784241028491_srjjfq.png"
    ],
    gradientClass: "from-zinc-900 to-zinc-700"
  },
  {
    id: "bharara-king-parfum",
    name: "Bharara King Parfum",
    brand: "Bharara",
    price: 62000,
    category: "masculino",
    collection: "masculinos",
    collections: ["mas-vendidos"],
    concentration: "Parfum",
    sizes: [100],
    olfactiveFamily: "Oriental Amaderada",
    topNotes: ["Bergamota", "Pimienta rosa", "Limón", "Cardamomo"],
    heartNotes: ["Rosa de Damasco", "Jazmín", "Iris", "Geranio"],
    baseNotes: ["Sándalo", "Ámbar", "Almizcle", "Pachulí", "Vainilla"],
    duration: "12+ horas",
    projection: "Enorme",
    description: "Un parfum de jerarquía real. La bergamota fresca y la pimienta rosa inauguran una composición que pronto revela su verdadera naturaleza: oriental, opulenta y de una persistencia extraordinaria. El rey de las fragancias árabes modernas.",
    inStock: false,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242720/1784241233202_vwi12z.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242725/1784241324943_d47tfx.png"
    ],
    gradientClass: "from-amber-900 to-stone-900"
  },
  {
    id: "odyssey-mega",
    name: "Odyssey Mega",
    brand: "Armaf",
    price: 50000,
    category: "masculino",
    collection: "masculinos",
    collections: ["mas-vendidos"],
    concentration: "EDP",
    sizes: [100],
    olfactiveFamily: "Amaderada Frutal",
    topNotes: ["Bergamota", "Manzana", "Grosella negra", "Limón"],
    heartNotes: ["Pachulí", "Jazmín", "Geranio", "Rosa"],
    baseNotes: ["Sándalo", "Ámbar", "Almizcle", "Oud"],
    duration: "10-12 horas",
    projection: "Fuerte",
    description: "Mega por su sillage, mega por su proyección, mega en carácter. Una explosión frutal que se transforma en una base profunda y oscura de oud y sándalo. Para quienes no pasan desapercibidos.",
    inStock: false,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242700/1784241086628_ktb85t.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242702/1784241127213_ahsn3a.png"
    ],
    gradientClass: "from-blue-900 to-slate-900"
  },
  {
    id: "asad-black",
    name: "Asad Black",
    brand: "Lattafa",
    price: 45000,
    category: "arabe",
    collection: "arabe",
    collections: ["masculinos", "mas-vendidos"],
    concentration: "EDP",
    sizes: [100],
    olfactiveFamily: "Oriental Especiada",
    topNotes: ["Pimienta negra", "Bergamota", "Cardamomo", "Limón"],
    heartNotes: ["Rosa", "Oud", "Geranio", "Jazmín"],
    baseNotes: ["Sándalo", "Ámbar", "Vainilla", "Almizcle", "Benjuí"],
    duration: "10-12 horas",
    projection: "Fuerte",
    description: "La noche hecha fragancia. Asad Black conjura la oscuridad elegante del oud árabe con la calidez de especias nobles. Una bestia sofisticada que domina cada ambiente que habita.",
    inStock: false,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784243181/1784241177536_itjaxo.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784243183/1784241207220_hixciq.png"
    ],
    gradientClass: "from-stone-900 to-black"
  },
  {
    id: "haris-de-fariis",
    name: "Haris de Fariis",
    brand: "Haris de Fariis",
    price: 48000,
    category: "arabe",
    collection: "arabe",
    collections: ["masculinos", "mas-vendidos"],
    concentration: "EDP",
    sizes: [100],
    olfactiveFamily: "Oriental Floral",
    topNotes: ["Bergamota", "Limón", "Pomelo", "Cardamomo"],
    heartNotes: ["Rosa de Damasco", "Jazmín", "Oud", "Geranio"],
    baseNotes: ["Sándalo", "Ámbar", "Almizcle", "Vetiver", "Vainilla"],
    duration: "10-12 horas",
    projection: "Fuerte",
    description: "Una joya olfativa de la perfumería árabe contemporánea. Bergamota y cardamomo introducen un corazón de rosa y oud que evoluciona con elegancia hacia maderas nobles y ámbar cálido. Longevidad excepcional.",
    inStock: false,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242743/1784241474116_o29mtu.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242746/1760401241717_vtq0ri.png"
    ],
    gradientClass: "from-[#2A1E14] to-[#140D08]"
  },
  {
    id: "imagine-homme-riiffs",
    name: "Imagine Homme",
    brand: "Riiffs",
    price: 40000,
    category: "masculino",
    collection: "masculinos",
    collections: ["mas-vendidos"],
    concentration: "EDP",
    sizes: [100],
    olfactiveFamily: "Aromática Fougère",
    topNotes: ["Bergamota", "Pimienta de Sichuan", "Lavanda", "Limón"],
    heartNotes: ["Geranio", "Elemi", "Nuez moscada"],
    baseNotes: ["Ambroxan", "Cedro de Virginia", "Ládano", "Almizcle"],
    duration: "8-10 horas",
    projection: "Fuerte",
    description: "La frescura salvaje del desierto en su versión más elegante. Inspirado en las grandes fragancias aromáticas contemporáneas, Imagine Homme combina la intensidad del ambroxan con la frescura de la bergamota y la calidez del cedro.",
    inStock: false,
    isBestseller: true,
    images: [
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242730/1784241427070_xabd6q.png",
      "https://res.cloudinary.com/z0klcira/image/upload/v1784242739/1760401172854_gdc4mr.png"
    ],
    gradientClass: "from-zinc-800 to-zinc-950"
  }
];
