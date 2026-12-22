import { useState } from "react";

// Todas las fotos llevan la marca de agua: se generan con scripts/marca-agua.py.
const fotos = (carpeta: string, lista: { file: string; alt: string }[]) =>
  lista.map((f) => ({
    src: `${import.meta.env.BASE_URL}images/${carpeta}/${f.file}`,
    alt: f.alt,
  }));

// Se muestran por capacidad, sin el nombre de cada unidad (pedido del cliente).
const GRUPOS = [
  {
    label: "Cabaña para 4",
    name: "Cabaña para 4 personas",
    unidades: 3,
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
    fotos: fotos("para-4", [
      { file: "exterior.jpg", alt: "Frente de una cabaña para 4 con galería y asador" },
      { file: "cucheta.jpg", alt: "Comedor con cucheta y habitación matrimonial al fondo" },
      { file: "cocina.jpg", alt: "Comedor y cocina equipada" },
      { file: "comedor.jpg", alt: "Comedor con vista a la habitación" },
    ]),
  },
  {
    label: "Cabaña para 4 + 1",
    name: "Cabaña para 4 + 1 personas",
    unidades: 2,
    capacity: "4 personas + 1 cama adicional",
    desc: "Un refugio para cuatro, con lugar para uno más: ideal para la familia o los amigos que quieren compartir las sierras.",
    servicios: [
      "Desayuno incluido",
      "Ropa blanca",
      "Vajilla completa",
      "Aire frío/calor",
      "Calefacción en comedor y habitación",
      "Habitación matrimonial + cucheta",
      "Cama adicional para un quinto huésped",
      "Cochera con asador individual",
    ],
    fotos: fotos("para-4-1", [
      { file: "exterior.jpg", alt: "Frente de una cabaña para 4 + 1 rodeada de parque" },
      { file: "habitacion.jpg", alt: "Habitación con cama matrimonial y cama adicional" },
      { file: "cucheta.jpg", alt: "Comedor con cucheta y habitación matrimonial al fondo" },
    ]),
  },
  {
    label: "Cabaña para 6",
    name: "Cabaña para 6 personas",
    unidades: 1,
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
    fotos: fotos("para-6", [
      { file: "exterior.jpg", alt: "Frente de la cabaña para 6 con galería y asador" },
      { file: "matrimonial.jpg", alt: "Habitación matrimonial" },
      { file: "2camas.jpg", alt: "Habitación con 2 camas individuales" },
      { file: "comedor-cocina.jpg", alt: "Comedor con mesa para 6 y cocina equipada" },
    ]),
  },
  {
    label: "Monoambiente para 2/3",
    name: "Monoambiente para 2 o 3 personas",
    unidades: 7,
    capacity: "2 a 3 personas",
    desc: "Un lugar encantador para una escapada en las sierras. Todo lo que necesitás para una estadía inolvidable.",
    servicios: [
      "Desayuno box en tu monoambiente",
      "Ropa blanca: sábanas, toallas y toallones",
      "Vajilla completa",
      "Calefacción y aire acondicionado",
      "Cochera con asador individual",
    ],
    fotos: fotos("monoambientes", [
      { file: "exterior.jpg", alt: "Frente de un monoambiente con galería y asador bajo los árboles" },
      { file: "interior.jpg", alt: "Monoambiente con cama matrimonial, cama individual y mesa" },
      { file: "interior-2.jpg", alt: "Monoambiente luminoso con techo de madera" },
      { file: "cocina.jpg", alt: "Cocina equipada, mesa y cama" },
    ]),
  },
];

const COMPLEJO =
  "En el complejo: piscina climatizada todo el año, hidromasaje, solárium y un parque de más de 6.800 m² con juegos para los más chicos.";

const TOTAL_UNIDADES = GRUPOS.reduce((total, g) => total + g.unidades, 0);

const ESPACIOS_PILETA = [
  {
    label: "Pileta",
    titulo: "Pileta climatizada",
    desc: "Cubierta y vidriada, con vista al parque: grandes y chicos la disfrutan en cualquier época, aunque afuera refresque.",
    detalles: ["Climatizada todo el año", "Cubierta y vidriada", "Para grandes y chicos"],
    fotos: fotos("pileta", [
      { file: "salto.jpg", alt: "Huéspedes jugando y saltando a la pileta climatizada cubierta" },
      { file: "pelota.jpg", alt: "Juegos con pelota en la pileta" },
      { file: "amigas.jpg", alt: "Tres huéspedes en el borde de la pileta" },
      { file: "juegos.jpg", alt: "Tarde de juegos en la pileta cubierta" },
      { file: "mates.jpg", alt: "Mates en el borde de la pileta" },
      { file: "vista-pileta.jpg", alt: "Vista general de la pileta cubierta y vidriada" },
    ]),
  },
  {
    label: "Solárium",
    titulo: "Solárium",
    desc: "Reposeras al sol, al lado de la pileta y con las sierras de fondo. El lugar para no hacer nada.",
    detalles: ["Reposeras al aire libre", "Vista a las sierras", "Junto a la pileta"],
    fotos: fotos("pileta", [
      { file: "solarium.jpg", alt: "Pareja tomando sol en las reposeras del solárium" },
      { file: "solarium-pareja.jpg", alt: "Charla al sol en las reposeras" },
      { file: "solarium-amigos.jpg", alt: "Amigos en el solárium con las sierras de fondo" },
      { file: "solarium-grupo.jpg", alt: "Grupo de amigos en el pasto del solárium" },
      { file: "solarium-sierras.jpg", alt: "Lectura en la reposera frente a las sierras" },
      { file: "solarium-reposera.jpg", alt: "Descanso en las reposeras junto a la pileta vidriada" },
    ]),
  },
  {
    label: "Hidromasaje",
    titulo: "Hidromasaje",
    desc: "Un espacio aparte, al lado de la pileta y bajo techo, para aflojar el cuerpo después de un día de sierras.",
    detalles: ["Junto a la pileta", "Bajo techo", "Ideal para relajarse"],
    fotos: fotos("pileta", [
      { file: "hidromasaje.jpg", alt: "Pareja en el hidromasaje, junto a la pileta cubierta" },
      { file: "hidromasaje-pareja.jpg", alt: "Charla en el borde del hidromasaje" },
      { file: "hidromasaje-relax.jpg", alt: "Relax en el hidromasaje con la pileta de fondo" },
      { file: "hidromasaje-vista.jpg", alt: "Vista completa del hidromasaje y la pileta" },
    ]),
  },
];

const FOTOS_COMPLEJO = fotos("complejo", [
  { file: "parque-familia.jpg", alt: "Familia en el parque, junto a los juegos para chicos" },
  { file: "vista-aerea.jpg", alt: "Vista aérea del complejo, con las cabañas entre los árboles" },
  { file: "lectura.jpg", alt: "Huésped leyendo en un banco del parque" },
  { file: "merienda.jpg", alt: "Merienda con pastafrola y jugo en una mesa del parque" },
]);

const INSTALACIONES = [
  { titulo: "Parque", desc: "Más de 6.800 m² para descansar a la sombra." },
  { titulo: "Juegos y vóley", desc: "Juegos para los más chicos y red para armar partido." },
  { titulo: "Desayuno incluido", desc: "Para empezar el día sin apuro." },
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

const SECCIONES = ["Cabañas", "Pileta", "Complejo", "Entorno", "Reservas", "Contacto"];

/** Logo de Aldea Alentue (cabañas). El de la flor de loto es el de la posada: no usarlo acá. */
function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img
        src={`${import.meta.env.BASE_URL}logo/aldea-crema.svg`}
        alt=""
        aria-hidden="true"
        className="h-[72px] md:h-[84px] w-auto"
      />
      <span
        className="text-xl md:text-2xl leading-none"
        style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
      >
        Aldea Alentue
      </span>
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
            "linear-gradient(to bottom, rgba(38,20,18,0.85) 0%, rgba(38,20,18,0.6) 65%, transparent 100%)",
        }}
      />
      <a
        href="#inicio"
        className="relative z-10"
        style={{ textDecoration: "none" }}
      >
        <Logo />
      </a>

      {/* Desktop links */}
      <div className="relative z-10 hidden md:flex items-center gap-8">
        {SECCIONES.map((item) => (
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
          {SECCIONES.map((item) => (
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
        src={`${import.meta.env.BASE_URL}images/hero-aldea.jpg`}
        alt="Vista aérea de Aldea Alentue, con las cabañas entre los árboles y las sierras de fondo"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center 40%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(30,30,26,0.65) 0%, rgba(30,30,26,0.45) 40%, transparent 75%), linear-gradient(to top, rgba(30,30,26,0.75) 0%, rgba(30,30,26,0.15) 55%, transparent 100%)",
        }}
      />

      {/* Decorative vertical text */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3"
        style={{ writingMode: "vertical-rl" }}
      >
        <span
          className="text-xs tracking-[0.3em] uppercase"
          style={{ color: "var(--color-cream)", textShadow: "0 0 6px rgba(30,30,26,0.9)" }}
        >
          Santa Rosa de Calamuchita · Córdoba · Argentina
        </span>
        <div
          className="w-px h-16"
          style={{ background: "var(--color-stone-light)", opacity: 0.4 }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pb-20 md:pb-28 pt-28 md:pt-32">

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
          Cabañas al pie de las sierras de Calamuchita, en un lugar tranquilo
          y cerca del río. Desconectate. Respirá.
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
            { n: String(TOTAL_UNIDADES), label: "Cabañas" },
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
  const cab = GRUPOS[active];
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
            Cabañas y monoambientes con todo lo que necesitás para descansar,
            en un parque arbolado al pie de las sierras.
          </p>
        </div>

        {/* Selector tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {GRUPOS.map((c, i) => (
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
              {c.label}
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
              {cab.label}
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

/** Mosaico de 4 fotos: una grande, una ancha y dos chicas. */
function Mosaico({ fotos }: { fotos: { src: string; alt: string }[] }) {
  const tamanos = [
    "col-span-2 md:row-span-2 h-64 md:h-auto",
    "col-span-2 h-48 md:h-auto",
    "h-36 md:h-auto",
    "h-36 md:h-auto",
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:h-[480px]">
      {fotos.map((f, i) => (
        <div
          key={f.src}
          className={`relative overflow-hidden ${tamanos[i]}`}
          style={{ borderRadius: "4px", background: "var(--color-stone-light)" }}
        >
          <img src={f.src} alt={f.alt} loading="lazy" className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}

function PiletaSection() {
  const [active, setActive] = useState(0);
  const [foto, setFoto] = useState(0);
  const [toqueX, setToqueX] = useState<number | null>(null);
  const espacio = ESPACIOS_PILETA[active];
  const fotoActual = espacio.fotos[foto];

  const elegir = (i: number) => {
    setActive(i);
    setFoto(0);
  };

  // Al terminar las fotos de un espacio, sigue con el siguiente.
  const pasar = (paso: 1 | -1) => {
    const siguiente = foto + paso;
    if (siguiente >= 0 && siguiente < espacio.fotos.length) {
      setFoto(siguiente);
      return;
    }
    const total = ESPACIOS_PILETA.length;
    const otro = (active + paso + total) % total;
    setActive(otro);
    setFoto(paso === 1 ? 0 : ESPACIOS_PILETA[otro].fotos.length - 1);
  };

  return (
    <section
      id="pileta"
      className="py-20 md:py-32"
      style={{ background: "var(--color-forest)" }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "var(--color-stone-light)" }}
            >
              Pileta · Solárium · Hidromasaje
            </span>
            <h2 className="text-4xl md:text-5xl mt-2" style={{ color: "var(--color-cream)" }}>
              Verano todo el año
            </h2>
          </div>
          <p
            className="md:max-w-xs text-sm leading-relaxed"
            style={{ color: "var(--color-stone-light)" }}
          >
            Pileta climatizada, solárium e hidromasaje: el corazón de Alentue,
            para disfrutar en cualquier época.
          </p>
        </div>

        {/* Selector */}
        <div className="flex gap-2 flex-wrap mb-6">
          {ESPACIOS_PILETA.map((e, i) => (
            <button
              key={e.label}
              onClick={() => elegir(i)}
              className="px-4 py-2 text-sm font-medium transition-all duration-200"
              style={{
                borderRadius: "2px",
                border: "1px solid",
                borderColor: active === i ? "var(--color-cream)" : "var(--color-forest-light)",
                background: active === i ? "var(--color-cream)" : "transparent",
                color: active === i ? "var(--color-forest)" : "var(--color-cream)",
                cursor: "pointer",
              }}
            >
              {e.label}
            </button>
          ))}
        </div>

        {/* Foto + info */}
        <div className="grid md:grid-cols-5 overflow-hidden" style={{ borderRadius: "4px" }}>
          <div
            className="relative h-72 md:h-[440px] md:col-span-3 overflow-hidden"
            style={{ background: "var(--color-stone-light)", touchAction: "pan-y" }}
            onTouchStart={(e) => setToqueX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (toqueX === null) return;
              const recorrido = e.changedTouches[0].clientX - toqueX;
              if (Math.abs(recorrido) > 40) pasar(recorrido < 0 ? 1 : -1);
              setToqueX(null);
            }}
          >
            <img
              key={fotoActual.src}
              src={fotoActual.src}
              alt={fotoActual.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {([-1, 1] as const).map((paso) => (
              <button
                key={paso}
                onClick={() => pasar(paso)}
                aria-label={paso === 1 ? "Foto siguiente" : "Foto anterior"}
                className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 text-xl ${
                  paso === 1 ? "right-3" : "left-3"
                }`}
                style={{
                  background: "rgba(38,20,18,0.6)",
                  color: "var(--color-cream)",
                  borderRadius: "2px",
                  cursor: "pointer",
                }}
              >
                {paso === 1 ? "→" : "←"}
              </button>
            ))}
          </div>

          <div
            className="md:col-span-2 flex flex-col justify-between gap-8 p-8 md:p-10"
            style={{ background: "var(--color-cream)" }}
          >
            <div>
              <h3 className="text-3xl mb-3" style={{ color: "var(--color-charcoal)" }}>
                {espacio.titulo}
              </h3>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--color-bark)", fontWeight: 300 }}
              >
                {espacio.desc}
              </p>
              <ul className="flex flex-col gap-2">
                {espacio.detalles.map((d) => (
                  <li
                    key={d}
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
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#reservas"
              className="self-start px-6 py-3 text-sm font-medium tracking-wide"
              style={{
                background: "var(--color-forest)",
                color: "var(--color-cream)",
                textDecoration: "none",
                borderRadius: "2px",
              }}
            >
              Reservar mi estadía
            </a>
          </div>
        </div>

        {/* Galería del espacio activo */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-4">
          {espacio.fotos.map((f, i) => (
            <button
              key={f.src}
              onClick={() => setFoto(i)}
              className="relative overflow-hidden"
              style={{
                height: 100,
                borderRadius: "2px",
                outline: foto === i ? "2px solid var(--color-cream)" : "none",
                outlineOffset: 2,
                background: "var(--color-stone-light)",
                cursor: "pointer",
              }}
            >
              <img
                src={f.src}
                alt={f.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ opacity: foto === i ? 1 : 0.7, transition: "opacity 0.2s" }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComplejoSection() {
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

        <Mosaico fotos={FOTOS_COMPLEJO} />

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
              de molle, espinillo y palo blanco.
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
                        <option key={g.name} value={g.name}>
                          {g.name}
                        </option>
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
              <Logo />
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
              {["Inicio", ...SECCIONES].map(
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
          <span>© 2026 Aldea Alentue. Todos los derechos reservados.</span>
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
      <PiletaSection />
      <ComplejoSection />
      <EntornoSection />
      <ReservasSection />
      <Footer />
    </div>
  );
}
