import { useState } from "react";

// Fotos de muestra: se comparten entre todas las unidades hasta tener las reales.
const FOTOS_MUESTRA = [
  {
    src: "https://images.unsplash.com/photo-1570793005386-840846445fed?w=800&h=600&fit=crop&auto=format",
    alt: "Cabaña de madera entre árboles del bosque",
  },
  {
    src: "https://images.unsplash.com/photo-1631630259742-c0f0b17c6c10?w=800&h=600&fit=crop&auto=format",
    alt: "Interior acogedor con estufa y sillones de madera",
  },
  {
    src: "https://images.unsplash.com/photo-1631941392209-70cad44ecfb7?w=800&h=600&fit=crop&auto=format",
    alt: "Living con chimenea y ventanal al monte",
  },
  {
    src: "https://images.unsplash.com/photo-1631756964162-25c8c07579b5?w=800&h=600&fit=crop&auto=format",
    alt: "Salón amplio con ventanal a la naturaleza",
  },
];

const FOTOS_MONOAMBIENTE = [
  { file: "frente.jpg", alt: "Frente del monoambiente con galería, mesa y asador" },
  { file: "interior.jpg", alt: "Monoambiente con cama matrimonial, cama individual y mesa" },
  { file: "interior-huesped.jpg", alt: "Huésped descansando en el monoambiente" },
  { file: "vista-sierras.jpg", alt: "Las sierras desde la ventana del monoambiente" },
].map((f) => ({
  src: `${import.meta.env.BASE_URL}images/monoambiente/${f.file}`,
  alt: f.alt,
}));

const fotos = (carpeta: string, lista: { file: string; alt: string }[]) =>
  lista.map((f) => ({
    src: `${import.meta.env.BASE_URL}images/${carpeta}/${f.file}`,
    alt: f.alt,
  }));

const FOTOS_LIHUE = fotos("lihue", [
  { file: "exterior.jpg", alt: "Frente de la cabaña Lihue con galería y asador" },
  { file: "matrimonial.jpg", alt: "Habitación matrimonial de la cabaña Lihue" },
  { file: "2camas.jpg", alt: "Habitación con 2 camas individuales" },
  { file: "comedor-cocina.jpg", alt: "Comedor con mesa para 6 y cocina equipada" },
]);

// Fotos propias de algunos monoambientes (se combinan con las del grupo).
const MONO = {
  exterior: {
    src: `${import.meta.env.BASE_URL}images/monoambiente/exterior-antu-huilen.jpg`,
    alt: "Frente del monoambiente con galería y asador bajo los árboles",
  },
  mahuenCama: {
    src: `${import.meta.env.BASE_URL}images/monoambiente/mahuen-cama.jpg`,
    alt: "Cama matrimonial del monoambiente Mahuen",
  },
  alunVentana: {
    src: `${import.meta.env.BASE_URL}images/monoambiente/alun-ventana.jpg`,
    alt: "Ventanal del monoambiente Alun con vista al parque",
  },
  interiorPiedra: {
    src: `${import.meta.env.BASE_URL}images/lilen/interior.jpg`,
    alt: "Monoambiente con cama matrimonial, cama individual y mesa",
  },
  aimeCama: {
    src: `${import.meta.env.BASE_URL}images/monoambiente/aime-cama.jpg`,
    alt: "Cama con toallas listas para recibirte en el monoambiente Aime",
  },
};

// Fotos propias de cada unidad (pisan las del grupo).
const FOTOS_UNIDAD: Record<string, { src: string; alt: string }[]> = {
  Cuyen: fotos("cuyen", [
    { file: "comedor.jpg", alt: "Comedor de la cabaña Cuyen con vista a la habitación" },
    { file: "comedor-cucheta.jpg", alt: "Cucheta y mesa en la cabaña Cuyen" },
    { file: "cocina.jpg", alt: "Cocina equipada de la cabaña Cuyen" },
  ]),
  Hueful: fotos("hueful", [
    { file: "comedor.jpg", alt: "Comedor y cocina de la cabaña Hueful" },
    { file: "habitacion.jpg", alt: "Habitación de la cabaña Hueful con cama matrimonial y cama individual" },
  ]),
  Alen: fotos("alen", [
    { file: "habitacion.jpg", alt: "Habitación matrimonial de la cabaña Alen" },
    { file: "comedor-cucheta.jpg", alt: "Comedor y cucheta de la cabaña Alen" },
  ]),
  Mahuida: fotos("mahuida", [
    { file: "exterior.jpg", alt: "Frente de la cabaña Mahuida rodeada de parque" },
  ]),
  Mapu: fotos("mapu", [
    { file: "exterior.jpg", alt: "Frente de la cabaña Mapu con galería y asador" },
    { file: "habitacion.jpg", alt: "Habitación de la cabaña Mapu" },
    { file: "comedor.jpg", alt: "Comedor con cocina de la cabaña Mapu" },
  ]),
  Lilen: [
    FOTOS_MONOAMBIENTE[0],
    ...fotos("lilen", [
      { file: "interior.jpg", alt: "Monoambiente Lilen con cama matrimonial, cama individual y mesa" },
      { file: "interior-cocina.jpg", alt: "Cocina, mesa y cama del monoambiente Lilen" },
      { file: "cocina-cama.jpg", alt: "Cocina equipada, mesa y cama del monoambiente Lilen" },
    ]),
  ],
  Antu: [MONO.exterior, FOTOS_MONOAMBIENTE[1], FOTOS_MONOAMBIENTE[2], FOTOS_MONOAMBIENTE[3]],
  Huilen: [MONO.exterior, FOTOS_MONOAMBIENTE[1], FOTOS_MONOAMBIENTE[2], FOTOS_MONOAMBIENTE[3]],
  Mahuen: [FOTOS_MONOAMBIENTE[0], MONO.mahuenCama, FOTOS_MONOAMBIENTE[1], FOTOS_MONOAMBIENTE[3]],
  Alun: [FOTOS_MONOAMBIENTE[0], FOTOS_MONOAMBIENTE[1], MONO.alunVentana, FOTOS_MONOAMBIENTE[2]],
  Maiten: [FOTOS_MONOAMBIENTE[0], MONO.interiorPiedra, FOTOS_MONOAMBIENTE[3]],
  Aime: [FOTOS_MONOAMBIENTE[0], MONO.interiorPiedra, MONO.aimeCama, FOTOS_MONOAMBIENTE[3]],
};

const GRUPOS = [
  {
    label: "Cabañas para 4",
    tipo: "Cabaña",
    capacity: "4 personas",
    desc: "Un refugio pensado para vos y tu familia o amigos, con todas las comodidades para descansar en las sierras.",
    servicios: [
      "Desayuno incluido",
      "Ropa blanca",
      "Vajilla completa",
      "Aire frío/calor",
      "Calefacción en comedor y habitación",
      "Habitación matrimonial + cucheta",
      "Cochera con asador individual",
    ],
    nombres: ["Cuyen", "Hueful", "Mapu"],
  },
  {
    label: "Cabañas para 4 + 1",
    tipo: "Cabaña",
    capacity: "4 personas + 1 cama adicional",
    desc: "Un refugio para cuatro, con lugar para uno más: ideal para la familia o los amigos que quieren compartir las sierras.",
    servicios: [
      "Desayuno incluido",
      "Ropa blanca",
      "Vajilla completa",
      "Aire frío/calor",
      "Calefacción en comedor y habitación",
      "Cama adicional para un quinto huésped",
      "Cochera con asador individual",
    ],
    nombres: ["Alen", "Mahuida"],
  },
  {
    label: "Cabaña para 6",
    tipo: "Cabaña",
    capacity: "6 personas",
    desc: "Nuestra cabaña más amplia, perfecta para disfrutar momentos inolvidables con tu familia o amigos.",
    servicios: [
      "Desayuno incluido",
      "Ropa blanca",
      "Vajilla completa",
      "Aire frío/calor",
      "Habitación matrimonial + habitación con 2 camas individuales",
      "2 camas en el comedor",
      "Calefacción en ambas habitaciones",
      "Cochera con asador individual",
    ],
    nombres: ["Lihue"],
    fotos: FOTOS_LIHUE,
  },
  {
    label: "Monoambientes para 2/3",
    tipo: "Monoambiente",
    capacity: "2 a 3 personas",
    desc: "Un lugar encantador para una escapada en las sierras. Todo lo que necesitás para una estadía inolvidable.",
    servicios: [
      "Desayuno box en tu monoambiente",
      "Ropa blanca: sábanas, toallas y toallones",
      "Vajilla completa",
      "Calefacción y aire acondicionado",
      "Cochera con asador individual",
    ],
    nombres: ["Antu", "Huilen", "Mahuen", "Alun", "Maiten", "Lilen", "Aime"],
    fotos: FOTOS_MONOAMBIENTE,
  },
];

const COMPLEJO =
  "En el complejo: piscina climatizada todo el año y un parque de más de 6.800 m² con juegos para los más chicos.";

const CABANAS = GRUPOS.flatMap((g) =>
  g.nombres.map((nombre) => ({
    nombre,
    name: `${g.tipo} ${nombre}`,
    grupo: g.label,
    tipo: g.tipo,
    capacity: g.capacity,
    desc: g.desc,
    servicios: g.servicios,
    fotos: FOTOS_UNIDAD[nombre] ?? g.fotos ?? FOTOS_MUESTRA,
  })),
);

const FOTOS_COMPLEJO = [
  { file: "piscina-mate.jpg", alt: "Mates en el borde de la piscina climatizada cubierta" },
  { file: "parque-juegos.jpg", alt: "Parque con juegos para chicos entre las cabañas y las sierras" },
  { file: "solarium-reposera.jpg", alt: "Reposera al sol en el solárium junto al parque" },
  { file: "desayuno.jpg", alt: "Desayuno con medialunas y facturas servido en la cabaña" },
];


const INSTALACIONES = [
  { titulo: "Piscina climatizada", desc: "Cubierta, vidriada y abierta todo el año." },
  { titulo: "Solárium", desc: "Reposeras al sol con vista a las sierras." },
  { titulo: "Parque", desc: "Más de 6.800 m² con juegos para los más chicos." },
  { titulo: "Cochera con asador", desc: "Cada unidad tiene su cochera y asador individual." },
];

const WHATSAPP = "5493546549909";

const RESERVA_ONLINE_URL = "https://us2.cloudbeds.com/es/reservation/giXs2j?currency=ars";

const DIRECCION = "Av. Intendente Ángel Llanos 253, Santa Rosa de Calamuchita, Córdoba";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Aldea Alentue, ${DIRECCION}`,
)}`;

const REDES = [
  { label: "Instagram", href: "https://www.instagram.com/aldeaalentue/" },
  { label: "Facebook", href: "https://www.facebook.com/aldeaalentuesantarosa/" },
];

const AMENITIES = [
  { icon: "🚌", label: "A pasos de la terminal" },
  { icon: "🏊", label: "Piscina climatizada" },
  { icon: "🌳", label: "Parque con juegos" },
  { icon: "🫧", label: "Hidromasaje" },
  { icon: "🍳", label: "Cocina equipada" },
  { icon: "🌄", label: "Vista a las sierras" },
  { icon: "🐦", label: "Senderos en la zona" },
  { icon: "🌙", label: "Cielo sin contaminación lumínica" },
];

/** Isotipo flor de loto — recortado del arte real del manual de marca Alentue. */
function LotusIcon({
  light = true,
  height = 24,
}: {
  light?: boolean;
  height?: number;
}) {
  const src = light
    ? `${import.meta.env.BASE_URL}logo/lotus-blanco.png`
    : `${import.meta.env.BASE_URL}logo/lotus-bordo.png`;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      style={{ height, width: "auto", display: "block" }}
    />
  );
}

/** Badge de submarca ("CABAÑAS"), equivalente al recuadro "POSADA" del manual. */
function SubmarkBadge({
  children,
  compact = false,
}: {
  children: string;
  compact?: boolean;
}) {
  return (
    <span
      className={compact ? "px-2 py-0.5 text-[0.65rem]" : "px-3 py-1 text-sm"}
      style={{
        background: "var(--color-forest)",
        color: "var(--color-warm-white)",
        fontFamily: "var(--font-display)",
        letterSpacing: "0.08em",
        borderRadius: "2px",
        display: "inline-block",
        width: "fit-content",
        textTransform: "uppercase",
      }}
    >
      {children}
    </span>
  );
}

/** Claim en arco ("SIERRAS DE CÓRDOBA"), como el "ALOJAMIENTO BOUTIQUE" del manual. Solo para el lockup completo (footer). */
function ArcClaim({
  text,
  color = "var(--color-earth-light)",
  size = 100,
}: {
  text: string;
  color?: string;
  size?: number;
}) {
  const pathId = "arc-claim-path";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        id={pathId}
        d="M 8 62 A 42 42 0 1 1 92 62"
        fill="none"
      />
      <text
        fill={color}
        fontSize="9.5"
        letterSpacing="1.5"
        style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}
      >
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          {text.toUpperCase()}
        </textPath>
      </text>
    </svg>
  );
}

/** Isologo Aldea Alentue — Cabañas. variant="compact" para el nav, "full" para el footer.
 *  Composición fiel al manual de marca: wordmark + submarca en bordó a la izquierda,
 *  isotipo + claim en arco (verde) a la derecha. */
function Logo({
  variant = "compact",
}: {
  variant?: "compact" | "full";
}) {
  const wordmarkSrc = `${import.meta.env.BASE_URL}logo/alentue-bordo.png`;
  const wordmarkHeight = variant === "full" ? 40 : 24;
  const iconHeight = variant === "full" ? 44 : 26;

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col leading-none gap-2">
        <img src={wordmarkSrc} alt="Alentue" style={{ height: wordmarkHeight, width: "auto" }} />
        <SubmarkBadge compact={variant !== "full"}>Cabañas</SubmarkBadge>
      </div>
      <LotusIcon light={false} height={iconHeight} />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav
      style={{ fontFamily: "var(--font-body)" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(30,30,26,0.6) 0%, transparent 100%)",
        }}
      />
      <a
        href="#inicio"
        className="relative z-10"
        style={{ textDecoration: "none" }}
      >
        <Logo variant="full" />
      </a>

      {/* Desktop links */}
      <div className="relative z-10 hidden md:flex items-center gap-8">
        {["Cabañas", "Complejo", "Entorno", "Reservas", "Contacto"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm tracking-wide transition-colors duration-200"
            style={{
              color: "var(--color-stone-light)",
              textDecoration: "none",
              fontWeight: 400,
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--color-cream)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--color-stone-light)")
            }
          >
            {item}
          </a>
        ))}
        <a
          href="#reservas"
          className="px-5 py-2 text-sm font-medium tracking-wide transition-all duration-200"
          style={{
            background: "var(--color-forest)",
            color: "var(--color-cream)",
            borderRadius: "2px",
            textDecoration: "none",
            border: "1px solid var(--color-forest-light)",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.background = "var(--color-forest-light)")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.background = "var(--color-forest)")
          }
        >
          Reservar
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="relative z-10 md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setOpen(!open)}
        aria-label="Menú"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-6 h-0.5 transition-all duration-200"
            style={{ background: "var(--color-cream)" }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-20 px-8 gap-6"
          style={{ background: "var(--color-charcoal)" }}
          onClick={() => setOpen(false)}
        >
          {["Cabañas", "Complejo", "Entorno", "Reservas", "Contacto"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-2xl"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-cream)",
                textDecoration: "none",
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      <img
        src={`${import.meta.env.BASE_URL}images/hero-sierras.jpg`}
        alt="Sierras de Córdoba — colinas verdes al atardecer"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center 40%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(30,30,26,0.85) 0%, rgba(30,30,26,0.3) 55%, transparent 100%)",
        }}
      />

      {/* Decorative vertical text */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3"
        style={{ writingMode: "vertical-rl" }}
      >
        <span
          className="text-xs tracking-[0.3em] uppercase"
          style={{ color: "var(--color-stone-light)", opacity: 0.7 }}
        >
          Santa Rosa de Calamuchita · Córdoba · Argentina
        </span>
        <div
          className="w-px h-16"
          style={{ background: "var(--color-stone-light)", opacity: 0.4 }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pb-20 md:pb-28 pt-28 md:pt-0">

        <h1
          className="text-5xl md:text-7xl lg:text-8xl leading-none mb-6"
          style={{ color: "var(--color-cream)" }}
        >
          Donde las
          <br />
          <em>sierras</em> te
          <br />
          reciben.
        </h1>
        <p
          className="text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
          style={{ color: "var(--color-stone-light)", fontWeight: 300 }}
        >
          Cabañas de madera y piedra en las Sierras de Córdoba, en un lugar
          tranquilo y cerca del río. Desconectate. Respirá.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#cabañas"
            className="px-8 py-3.5 text-sm font-medium tracking-widest uppercase transition-all duration-300"
            style={{
              background: "var(--color-forest)",
              color: "var(--color-cream)",
              textDecoration: "none",
              borderRadius: "2px",
              border: "1px solid var(--color-forest-light)",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background =
                "var(--color-forest-light)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = "var(--color-forest)")
            }
          >
            Ver cabañas
          </a>
          <a
            href="#reservas"
            className="px-8 py-3.5 text-sm font-medium tracking-widest uppercase transition-all duration-300"
            style={{
              background: "transparent",
              color: "var(--color-cream)",
              textDecoration: "none",
              borderRadius: "2px",
              border: "1px solid rgba(245,240,232,0.4)",
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement;
              el.style.borderColor = "var(--color-cream)";
              el.style.background = "rgba(245,240,232,0.08)";
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement;
              el.style.borderColor = "rgba(245,240,232,0.4)";
              el.style.background = "transparent";
            }}
          >
            Reservar ahora
          </a>
        </div>

        {/* Stats strip */}
        <div
          className="flex gap-8 mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(245,240,232,0.15)" }}
        >
          {[
            { n: String(CABANAS.length), label: "Cabañas" },
            { n: "600", label: "msnm" },
            { n: "6+", label: "años" },
          ].map(({ n, label }) => (
            <div key={label} className="flex flex-col">
              <span
                className="text-3xl font-semibold"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-cream)",
                }}
              >
                {n}
              </span>
              <span
                className="text-xs tracking-wide uppercase"
                style={{ color: "var(--color-stone-light)" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CabanasSection() {
  const [active, setActive] = useState(0);
  const [foto, setFoto] = useState(0);
  const cab = CABANAS[active];
  const fotoActual = cab.fotos[foto];

  const elegir = (i: number) => {
    setActive(i);
    setFoto(0);
  };

  return (
    <section
      id="cabañas"
      className="py-20 md:py-32"
      style={{ background: "var(--color-warm-white)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--color-earth)" }}
            >
              Alojamiento
            </span>
            <h2
              className="text-4xl md:text-5xl mt-2"
              style={{ color: "var(--color-charcoal)" }}
            >
              Nuestras cabañas
            </h2>
          </div>
          <p
            className="md:max-w-xs text-sm leading-relaxed"
            style={{ color: "var(--color-bark)", fontWeight: 300 }}
          >
            Cada cabaña es única, construida con materiales del lugar y diseñada
            para integrarse al paisaje serrano.
          </p>
        </div>

        {/* Selector tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CABANAS.map((c, i) => (
            <button
              key={c.name}
              onClick={() => elegir(i)}
              className="px-4 py-2 text-sm font-medium transition-all duration-200"
              style={{
                borderRadius: "2px",
                border: "1px solid",
                borderColor: active === i ? "var(--color-forest)" : "var(--color-stone-light)",
                background: active === i ? "var(--color-forest)" : "transparent",
                color: active === i ? "var(--color-cream)" : "var(--color-bark)",
                cursor: "pointer",
              }}
            >
              {c.nombre}
            </button>
          ))}
        </div>

        {/* Main card */}
        <div
          className="grid md:grid-cols-2 gap-0 overflow-hidden"
          style={{
            borderRadius: "4px",
            border: "1px solid var(--color-stone-light)",
          }}
        >
          {/* Image */}
          <div className="relative h-72 md:h-auto overflow-hidden" style={{ minHeight: 320, background: "var(--color-stone-light)" }}>
            <img
              key={fotoActual.src}
              src={fotoActual.src}
              alt={fotoActual.alt}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
              style={{ opacity: 1 }}
            />
            <div
              className="absolute top-4 left-4 text-xs tracking-wider uppercase px-2 py-1"
              style={{
                background: "var(--color-earth)",
                color: "var(--color-cream)",
                borderRadius: "2px",
              }}
            >
              {cab.grupo}
            </div>
          </div>

          {/* Info */}
          <div
            className="flex flex-col justify-between p-8 md:p-10"
            style={{ background: "var(--color-cream)" }}
          >
            <div>
              <h3
                className="text-3xl mb-3"
                style={{ color: "var(--color-charcoal)" }}
              >
                {cab.name}
              </h3>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--color-bark)", fontWeight: 300 }}
              >
                {cab.desc}
              </p>
              <span
                className="block text-xs uppercase tracking-wider mb-2"
                style={{ color: "var(--color-stone)" }}
              >
                Incluye
              </span>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
                {cab.servicios.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2 text-sm leading-snug"
                    style={{ color: "var(--color-charcoal)" }}
                  >
                    <span
                      aria-hidden
                      className="shrink-0 mt-[0.45em]"
                      style={{
                        width: 5,
                        height: 5,
                        background: "var(--color-forest)",
                        transform: "rotate(45deg)",
                      }}
                    />
                    {s}
                  </li>
                ))}
              </ul>
              <p
                className="text-xs leading-relaxed mb-6"
                style={{ color: "var(--color-forest)" }}
              >
                {COMPLEJO}
              </p>
              <div className="flex gap-6 mb-8">
                <div className="flex flex-col">
                  <span
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{ color: "var(--color-stone)" }}
                  >
                    Capacidad
                  </span>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--color-charcoal)" }}
                  >
                    {cab.capacity}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <a
                href="#reservas"
                className="px-6 py-3 text-sm font-medium tracking-wide transition-all duration-200"
                style={{
                  background: "var(--color-forest)",
                  color: "var(--color-cream)",
                  textDecoration: "none",
                  borderRadius: "2px",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.background =
                    "var(--color-forest-light)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.background = "var(--color-forest)")
                }
              >
                Reservar esta cabaña
              </a>
            </div>
          </div>
        </div>

        {/* Galería de la unidad activa */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {cab.fotos.map((f, i) => (
            <button
              key={f.src}
              onClick={() => setFoto(i)}
              className="relative overflow-hidden transition-all duration-200"
              style={{
                height: 100,
                borderRadius: "2px",
                outline: foto === i ? "2px solid var(--color-forest)" : "none",
                outlineOffset: 2,
                background: "var(--color-stone-light)",
                cursor: "pointer",
              }}
            >
              <img
                src={f.src}
                alt={f.alt}
                className="w-full h-full object-cover"
                style={{ opacity: foto === i ? 1 : 0.65, transition: "opacity 0.2s" }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComplejoSection() {
  const foto = (f: (typeof FOTOS_COMPLEJO)[number], className: string) => (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: "4px", background: "var(--color-stone-light)" }}
    >
      <img
        src={`${import.meta.env.BASE_URL}images/complejo/${f.file}`}
        alt={f.alt}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    </div>
  );

  return (
    <section
      id="complejo"
      className="py-20 md:py-32"
      style={{ background: "var(--color-cream)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--color-earth)" }}
            >
              El complejo
            </span>
            <h2
              className="text-4xl md:text-5xl mt-2"
              style={{ color: "var(--color-charcoal)" }}
            >
              Calma &amp; Sierras
            </h2>
          </div>
          <p
            className="md:max-w-xs text-sm leading-relaxed"
            style={{ color: "var(--color-bark)", fontWeight: 300 }}
          >
            Además de tu cabaña, en Alentue te esperan espacios para disfrutar
            en cualquier época del año.
          </p>
        </div>

        {/* Mosaico de fotos */}
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:h-[480px]">
          {foto(FOTOS_COMPLEJO[0], "col-span-2 md:row-span-2 h-64 md:h-auto")}
          {foto(FOTOS_COMPLEJO[1], "col-span-2 h-48 md:h-auto")}
          {foto(FOTOS_COMPLEJO[2], "h-36 md:h-auto")}
          {foto(FOTOS_COMPLEJO[3], "h-36 md:h-auto")}
        </div>

        {/* Instalaciones */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
          {INSTALACIONES.map((it) => (
            <div key={it.titulo}>
              <div className="flex items-center gap-2 mb-2">
                <span
                  aria-hidden
                  className="shrink-0"
                  style={{
                    width: 6,
                    height: 6,
                    background: "var(--color-forest)",
                    transform: "rotate(45deg)",
                  }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--color-charcoal)" }}
                >
                  {it.titulo}
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-bark)", fontWeight: 300 }}
              >
                {it.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EntornoSection() {
  return (
    <section
      id="entorno"
      className="relative overflow-hidden py-20 md:py-32"
      style={{ background: "var(--color-charcoal)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text */}
          <div>
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--color-earth-light)" }}
            >
              El entorno
            </span>
            <h2
              className="text-4xl md:text-5xl mt-2 mb-6"
              style={{ color: "var(--color-cream)" }}
            >
              Naturaleza <em>pura</em> de las Sierras
            </h2>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--color-stone-light)", fontWeight: 300 }}
            >
              Aldea Alentue está ubicada en Santa Rosa de Calamuchita, en las
              sierras de Córdoba, a 600 metros sobre el nivel del mar. Muy cerca
              corre el río, y la zona está rodeada de sierras y bosque nativo
              de molle, espinillo, tabaquillo y palo blanco.
            </p>
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: "var(--color-stone-light)", fontWeight: 300 }}
            >
              Por la noche, el cielo sin contaminación lumínica ofrece una vista
              incomparable de la Vía Láctea. De día, los senderos de la zona te
              llevan hasta cascadas y miradores de 360°.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {AMENITIES.map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-xl">{icon}</span>
                  <span
                    className="text-sm"
                    style={{ color: "var(--color-stone-light)" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Images collage */}
          <div className="grid grid-cols-2 gap-3" style={{ height: 480 }}>
            <div className="relative overflow-hidden" style={{ borderRadius: "3px", background: "var(--color-stone)" }}>
              <img
                src={`${import.meta.env.BASE_URL}images/entorno/cascada.jpg`}
                alt="Cascada entre rocas y monte serrano"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ objectPosition: "60% center" }}
              />
            </div>
            <div className="flex flex-col gap-3">
              <div
                className="flex-1 overflow-hidden"
                style={{ borderRadius: "3px", background: "var(--color-stone)" }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/entorno/rio.jpg`}
                  alt="El río de Santa Rosa de Calamuchita con las sierras de fondo"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="flex-1 overflow-hidden"
                style={{ borderRadius: "3px", background: "var(--color-stone)" }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/entorno/puente.jpg`}
                  alt="Puente colgante sobre el río en Santa Rosa de Calamuchita"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type FormData = {
  nombre: string;
  email: string;
  telefono: string;
  cabana: string;
  llegada: string;
  salida: string;
  personas: string;
  mensaje: string;
};

function ReservasSection() {
  const [form, setForm] = useState<FormData>({
    nombre: "",
    email: "",
    telefono: "",
    cabana: "",
    llegada: "",
    salida: "",
    personas: "2",
    mensaje: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  // La consulta se envía armando un mensaje de WhatsApp con los datos del formulario.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fecha = (f: string) => f.split("-").reverse().join("/");
    const lineas = [
      "Hola! Quiero consultar por una reserva en Aldea Alentue.",
      "",
      `Nombre: ${form.nombre}`,
      `Email: ${form.email}`,
      form.telefono ? `Teléfono: ${form.telefono}` : null,
      `Cabaña: ${form.cabana || "Sin preferencia"}`,
      `Llegada: ${fecha(form.llegada)}`,
      `Salida: ${fecha(form.salida)}`,
      `Personas: ${form.personas}`,
      form.mensaje ? `Consulta: ${form.mensaje}` : null,
    ].filter((l) => l !== null);
    const texto = lineas.join("\n");
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`,
      "_blank",
      "noopener",
    );
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    background: "var(--color-cream)",
    border: "1px solid var(--color-stone-light)",
    borderRadius: "2px",
    padding: "10px 14px",
    fontSize: 14,
    color: "var(--color-charcoal)",
    width: "100%",
    outline: "none",
    fontFamily: "var(--font-body)",
    transition: "border-color 0.15s",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 11,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--color-stone)",
    marginBottom: 6,
    display: "block",
    fontWeight: 500,
  };

  return (
    <section
      id="reservas"
      className="py-20 md:py-32"
      style={{ background: "var(--color-cream-dark)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          {/* Sidebar info */}
          <div className="md:col-span-2 flex flex-col justify-start">
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--color-earth)" }}
            >
              Reservas
            </span>
            <h2
              className="text-4xl md:text-5xl mt-2 mb-6"
              style={{ color: "var(--color-charcoal)" }}
            >
              Planificá tu estadía
            </h2>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: "var(--color-bark)", fontWeight: 300 }}
            >
              Completá el formulario y te contactamos en menos de 24 horas para
              confirmar disponibilidad y coordinar el pago. Estadía mínima: 2
              noches.
            </p>

            <div
              className="p-6 flex flex-col gap-4"
              style={{
                background: "var(--color-cream)",
                border: "1px solid var(--color-stone-light)",
                borderRadius: "3px",
              }}
            >
              <div>
                <div
                  className="text-xs uppercase tracking-wider mb-1"
                  style={{ color: "var(--color-stone)" }}
                >
                  WhatsApp
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                  className="text-sm font-medium"
                  style={{
                    color: "var(--color-forest)",
                    textDecoration: "none",
                  }}
                >
                  +54 9 3546 54-9909
                </a>
              </div>
              <div
                className="h-px"
                style={{ background: "var(--color-stone-light)" }}
              />
              <div>
                <div
                  className="text-xs uppercase tracking-wider mb-1"
                  style={{ color: "var(--color-stone)" }}
                >
                  Email
                </div>
                <a
                  href="mailto:alentuereservas@gmail.com"
                  className="text-sm font-medium"
                  style={{
                    color: "var(--color-forest)",
                    textDecoration: "none",
                  }}
                >
                  alentuereservas@gmail.com
                </a>
              </div>
              <div
                className="h-px"
                style={{ background: "var(--color-stone-light)" }}
              />
              <div>
                <div
                  className="text-xs uppercase tracking-wider mb-1"
                  style={{ color: "var(--color-stone)" }}
                >
                  Ubicación
                </div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm"
                  style={{ color: "var(--color-bark)", textDecoration: "none" }}
                >
                  {DIRECCION}
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            {sent ? (
              <div
                className="flex flex-col items-center justify-center text-center p-12 h-full"
                style={{
                  background: "var(--color-cream)",
                  border: "1px solid var(--color-stone-light)",
                  borderRadius: "3px",
                  minHeight: 400,
                }}
              >
                <div className="text-5xl mb-6">🌿</div>
                <h3
                  className="text-2xl mb-3"
                  style={{ color: "var(--color-charcoal)" }}
                >
                  ¡Gracias, {form.nombre}!
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-xs"
                  style={{ color: "var(--color-bark)", fontWeight: 300 }}
                >
                  Te abrimos WhatsApp con tu consulta lista. Enviá el mensaje y
                  te respondemos a la brevedad para confirmar tu reserva.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 px-6 py-2.5 text-sm tracking-wide"
                  style={{
                    background: "transparent",
                    border: "1px solid var(--color-forest)",
                    color: "var(--color-forest)",
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Nueva consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 p-8 md:p-10"
                style={{
                  background: "var(--color-cream)",
                  border: "1px solid var(--color-stone-light)",
                  borderRadius: "3px",
                }}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>Nombre y apellido</label>
                    <input
                      name="nombre"
                      required
                      placeholder="María García"
                      value={form.nombre}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="maria@ejemplo.com"
                      value={form.email}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label style={labelStyle}>Teléfono / WhatsApp</label>
                    <input
                      name="telefono"
                      placeholder="+54 9 351 ..."
                      value={form.telefono}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Cabaña de interés</label>
                    <select
                      name="cabana"
                      value={form.cabana}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    >
                      <option value="">Sin preferencia</option>
                      {GRUPOS.map((g) => (
                        <optgroup key={g.label} label={g.label}>
                          {CABANAS.filter((c) => c.grupo === g.label).map((c) => (
                            <option key={c.name} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label style={labelStyle}>Llegada</label>
                    <input
                      name="llegada"
                      type="date"
                      required
                      value={form.llegada}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Salida</label>
                    <input
                      name="salida"
                      type="date"
                      required
                      value={form.salida}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Personas</label>
                    <select
                      name="personas"
                      value={form.personas}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "var(--color-forest)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "var(--color-stone-light)")
                      }
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {n === 1 ? "persona" : "personas"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Mensaje (opcional)</label>
                  <textarea
                    name="mensaje"
                    rows={3}
                    placeholder="Alguna consulta especial, requerimiento, etc."
                    value={form.mensaje}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--color-forest)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--color-stone-light)")
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 text-sm font-medium tracking-widest uppercase transition-all duration-200 mt-2"
                  style={{
                    background: "var(--color-forest)",
                    color: "var(--color-cream)",
                    border: "none",
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.background =
                      "var(--color-forest-light)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.background = "var(--color-forest)")
                  }
                >
                  Enviar consulta
                </button>
              </form>
            )}
            <div
              className="flex flex-col items-center gap-4 p-8 md:p-10 mt-6"
              style={{
                background: "var(--color-cream)",
                border: "1px solid var(--color-stone-light)",
                borderRadius: "3px",
              }}
            >
              <p
                className="text-base md:text-lg text-center"
                style={{ color: "var(--color-bark)", fontWeight: 300 }}
              >
                ¿Ya sabés tus fechas?
              </p>
              <a
                href={RESERVA_ONLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3.5 text-sm font-medium tracking-widest uppercase transition-all duration-200"
                style={{
                  background: "var(--color-forest)",
                  color: "var(--color-cream)",
                  borderRadius: "2px",
                  textDecoration: "none",
                  fontFamily: "var(--font-body)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--color-forest-light)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "var(--color-forest)")
                }
              >
                Reservá online y confirmá al instante →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="contacto"
      className="py-16 md:py-20"
      style={{ background: "var(--color-charcoal)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="mb-8">
              <Logo variant="full" />
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--color-stone)", fontWeight: 300 }}
            >
              Cabañas en Santa Rosa de Calamuchita, entre el bosque nativo y las
              sierras de Córdoba.
            </p>
          </div>
          <div>
            <div
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "var(--color-stone)" }}
            >
              Navegación
            </div>
            <div className="flex flex-col gap-2">
              {["Inicio", "Cabañas", "Complejo", "Entorno", "Reservas", "Contacto"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm transition-colors duration-150"
                    style={{
                      color: "var(--color-stone)",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-cream)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-stone)")
                    }
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
          <div>
            <div
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "var(--color-stone)" }}
            >
              Contacto
            </div>
            <div className="flex flex-col gap-3 text-sm" style={{ color: "var(--color-stone)" }}>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--color-stone)", textDecoration: "none" }}
              >
                📍 {DIRECCION}
              </a>
              <a
                href="mailto:alentuereservas@gmail.com"
                style={{ color: "var(--color-stone)", textDecoration: "none" }}
              >
                ✉️ alentuereservas@gmail.com
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--color-stone)", textDecoration: "none" }}
              >
                📱 +54 9 3546 54-9909
              </a>
              <div className="flex gap-3 mt-2">
                {REDES.map((red) => (
                  <a
                    key={red.label}
                    href={red.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wide px-3 py-1"
                    style={{
                      border: "1px solid var(--color-stone)",
                      borderRadius: "2px",
                      color: "var(--color-stone)",
                      textDecoration: "none",
                    }}
                  >
                    {red.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            color: "var(--color-stone)",
          }}
        >
          <span>© 2024 Aldea Alentue. Todos los derechos reservados.</span>
          <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>
            Hecho con amor en las sierras.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <CabanasSection />
      <ComplejoSection />
      <EntornoSection />
      <ReservasSection />
      <Footer />
    </div>
  );
}
