
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Eye,
  MousePointerClick,
  Newspaper,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const kpis = [
  { label: "Usuarios activos", value: "1.584", note: "base del período" },
  { label: "Vistas", value: "6.513", note: "consumo total" },
  { label: "Interacción", value: "39%", note: "zona media" },
  { label: "Duración media", value: "6:52", note: "sesión promedio" },
  { label: "Clics desde Google", value: "60", note: "SEO inicial" },
  { label: "Impresiones", value: "1.266", note: "visibilidad orgánica" },
];

const reachNotes = [
  {
    title: "Los hijos de Jorge Macri compraron un campo en Río Negro",
    badge: "Alto alcance",
    metric: "477 vistas · 448 sesiones",
    insight: "Gran capacidad de atracción, pero baja profundidad relativa.",
    action: "Optimizar título, bajada y recirculación interna.",
    category: "Política",
    image: "/images/macri-hijos-propiedad.jpg",
  },
  {
    title: "Claudio Stivelman en el centro de un nuevo escándalo",
    badge: "Buen equilibrio",
    metric: "149 vistas · 50,4% interacción",
    insight: "Menos volumen que Macri, pero mejor calidad de sesión.",
    action: "Escalar la línea salud / poder / denuncias.",
    category: "Salud y poder",
    image: "/images/stivelman-salud.jpg",
  },
  {
    title: "La Justicia frenó la elección del SUP",
    badge: "Retención sectorial",
    metric: "130 vistas · 61,74% interacción",
    insight: "Tema gremial/institucional con buena permanencia.",
    action: "Reforzar seguimiento de conflictos sectoriales.",
    category: "Gremiales",
    image: "/images/justicia-sup.jpg",
  },
  {
    title: "Stivelman bajo la lupa: offshore y presión sobre Lugones",
    badge: "Lectura intensa",
    metric: "119 vistas · 6:07 duración media",
    insight: "Una de las mejores profundidades dentro del grupo de alto tráfico.",
    action: "Convertirlo en eje temático o serie editorial.",
    category: "Investigación",
    image: "/images/stivelman-lugones.jpg",
  },
  {
    title: "Adorni, Casa Rosada y Peter Thiel",
    badge: "A revisar",
    metric: "96 vistas · 33,33% interacción",
    insight: "Buen gancho político, con margen para mejorar retención.",
    action: "Revisar promesa, estructura y enlaces internos.",
    category: "Política",
  },
];

const depthNotes = [
  {
    title: "Andrés Vázquez y la red de sociedades en Miami, Panamá y Buenos Aires",
    badge: "Mayor profundidad",
    metric: "100% interacción · 7:51",
    insight: "Contenido investigativo con lectura sostenida.",
    action: "Replicar estructura narrativa y densidad informativa.",
    category: "Investigación",
    image: "images/andres-vazquez.jpg",
  },
  {
    title: "Milei impulsa 30 pliegos judiciales",
    badge: "Lectura efectiva",
    metric: "100% interacción · 3:24",
    insight: "Tema judicial/institucional de alta respuesta relativa.",
    action: "Seguir cobertura de agenda judicial.",
    category: "Judiciales",
     image: "images/milei-pliegos.jpg",
  },
  {
    title: "El Gobierno volvió a contratar a Ejes SA para monitorear medios",
    badge: "Alta permanencia",
    metric: "95% interacción · 7:10",
    insight: "Tema específico con muy buena permanencia.",
    action: "Profundizar ángulos regionales y de vigilancia mediática.",
    category: "Internacional",
     image: "images/jes-sa.jpg",
  },
  {
    title: "Auditoría del PAMI expone fraude en ópticas",
    badge: "Autoridad editorial",
    metric: "92,86% interacción · 5:19",
    insight: "Salud pública e irregularidades retienen lectura.",
    action: "Cruzar salud, auditorías y fondos públicos.",
    category: "Salud pública",
    image: "images/pami-fraude.jpg",
  },
  {
    title: "Interna sin tregua: el Gobierno frente a su propio laberinto",
    badge: "Análisis político",
    metric: "92,31% interacción · 5:30",
    insight: "El análisis político sostiene atención cuando ofrece contexto.",
    action: "Mantener piezas interpretativas con buena jerarquía.",
    category: "Análisis",
  },
];

const entryPages = [
  {
    title: "Home / Confidencial.ar",
    badge: "Nodo central",
    metric: "577 sesiones · 5,52 vistas/sesión",
    insight: "Cuando el usuario entra por la portada, navega más.",
    action: "Cuidar jerarquía editorial, visual y módulos internos.",
    category: "Home",
  },
  {
    title: "Jorge Macri / campo en Río Negro",
    badge: "Entrada puntual",
    metric: "447 sesiones · 1,13 vistas/sesión",
    insight: "Trae usuarios, pero genera poca navegación posterior.",
    action: "Agregar notas relacionadas y llamados a seguir leyendo.",
    category: "Política",
    image: "images/macri-hijos-propiedad.jpg",
  },
  {
    title: "SUP / interna gremial",
    badge: "Entrada sectorial",
    metric: "334 sesiones · 1,11 vistas/sesión",
    insight: "Buen ingreso por tema institucional, con baja recirculación.",
    action: "Vincular con otras notas gremiales o judiciales.",
    category: "Gremiales",
    image: "images/justicia-sup.jpg",
  },
  {
    title: "Adorni / Casa Rosada / Peter Thiel",
    badge: "Entrada política",
    metric: "292 sesiones · 1,11 vistas/sesión",
    insight: "Funciona como puerta de entrada, pero no distribuye tanto.",
    action: "Mejorar bloques de continuidad temática.",
    category: "Política",
    image: "images/adorni-casa-rosada.jpg",
  },
];

const seoNotes = [
  {
    title: "Jorge Macri / campo en Río Negro",
    badge: "Visibilidad sin conversión",
    metric: "311 impresiones · 1,61% CTR",
    insight: "Google la muestra bastante, pero convierte poco en clics.",
    action: "Optimizar título SEO, bajada y snippet.",
    category: "Oportunidad SEO",
    image: "images/macri-hijos-propiedad.jpg",
  },
  {
    title: "Home / Confidencial.ar",
    badge: "Activo orgánico",
    metric: "443 impresiones · posición 6,02",
    insight: "La portada concentra marca, búsqueda y navegación interna.",
    action: "Reforzar title, descripción y claridad de propuesta editorial.",
    category: "Marca",
    image: "images/sin-titulo.jpg",
  },
  {
    title: "Claudio Stivelman / sistema de salud",
    badge: "Alta conversión",
    metric: "42 impresiones · 26,19% CTR",
    insight: "Menos visibilidad, pero muy buena respuesta cuando aparece.",
    action: "Escalar cobertura relacionada para ganar impresiones.",
    category: "Salud y poder",
    image: "images/stivelman-salud.jpg",
  },
  {
    title: "Enargas / TGS / Bahía Blanca",
    badge: "Buena posición",
    metric: "26 impresiones · posición 4,62",
    insight: "Señal inicial de posicionamiento en tema específico.",
    action: "Actualizar y enlazar si el tema continúa vigente.",
    category: "Energía",
    image: "images/enargas-bahia-blanca.jpg",
  },
];

const tabs = [
  { id: "reach", label: "Más alcance", items: reachNotes, icon: Eye },
  { id: "depth", label: "Mejor lectura", items: depthNotes, icon: Sparkles },
  { id: "entry", label: "Puertas de entrada", items: entryPages, icon: MousePointerClick },
  { id: "seo", label: "Oportunidades SEO", items: seoNotes, icon: Search },
];

function NoteCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="min-w-[76vw] snap-start rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:min-w-[320px] sm:max-w-[340px]"
    >
      <div className="relative mb-4 h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-700 to-red-900 text-white">
        {item.image && (
          <img
            src={item.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5" />

        <div className="relative z-10 flex h-full items-end p-4">
          <div>
            <span className="mb-2 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
              {item.category}
            </span>
            <p className="text-sm font-bold leading-tight">{item.title}</p>
          </div>
        </div>
      </div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-800">
          {item.badge}
        </span>
        <ArrowUpRight className="h-4 w-4 text-zinc-400" />
      </div>
      <h3 className="text-lg font-bold leading-tight text-zinc-950">{item.metric}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.insight}</p>
      <div className="mt-4 rounded-2xl bg-zinc-50 p-3 text-sm text-zinc-700">
        <span className="font-semibold text-zinc-950">Acción: </span>
        {item.action}
      </div>
    </motion.article>
  );
}

function InsightCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-4 inline-flex rounded-2xl bg-zinc-950 p-3 text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-bold text-zinc-950">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">{text}</p>
    </div>
  );
}

export default function ConfidencialLanding() {
  const [activeTab, setActiveTab] = useState("reach");
  const active = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <main className="min-h-screen bg-[#f4f1ea] text-zinc-950">
      <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-red-200/50 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700">
              <Newspaper className="h-4 w-4" />
              Confidencial · 25 abr — 9 may 2026
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-tight text-zinc-950 sm:text-5xl md:text-7xl">
              Informe de rendimiento digital
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-xl">
              Un recorrido visual por las notas que traccionaron audiencia, las que retuvieron mejor lectura y las oportunidades concretas para escalar el crecimiento orgánico.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#hallazgos"
                className="inline-flex justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-zinc-900/10"
              >
                Ver hallazgos
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="rounded-[2rem] border border-zinc-200 bg-zinc-950 p-5 text-white shadow-2xl"
          >
            <div className="rounded-3xl bg-white p-5 text-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                <div>
                  <p className="text-sm text-zinc-500">Resumen ejecutivo</p>
                  <h2 className="text-2xl font-black">Tracción inicial</h2>
                </div>
                <BarChart3 className="h-7 w-7 text-red-600" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {kpis.slice(0, 4).map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl bg-zinc-50 p-4">
                    <p className="text-xs text-zinc-500">{kpi.label}</p>
                    <p className="mt-1 text-2xl font-black">{kpi.value}</p>
                    <p className="text-xs text-zinc-400">{kpi.note}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm leading-relaxed text-red-950">
                Las notas políticas atraen volumen; las investigaciones e institucionales sostienen mejor la lectura.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">
            Indicadores generales
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Resumen del período
          </h2>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth overscroll-x-contain">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="min-w-[68vw] snap-start rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:min-w-[220px] lg:min-w-0 lg:flex-1"
            >
              <p className="text-sm text-zinc-500">{kpi.label}</p>
              <p className="mt-2 text-3xl font-black text-zinc-950">{kpi.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{kpi.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="hallazgos" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Hallazgos clave</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">No todas las notas cumplen la misma función</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            El valor aparece al separar alcance, profundidad, entrada y oportunidad SEO. Esa lectura permite decidir qué repetir, qué optimizar y qué escalar.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <InsightCard
            icon={TrendingUp}
            title="Atracción"
            text="Las notas políticas de alto impacto generan volumen y entrada al sitio, pero no siempre sostienen lectura profunda."
          />
          <InsightCard
            icon={Users}
            title="Profundidad"
            text="Los contenidos investigativos, institucionales y de conflicto específico muestran mejor permanencia e interacción."
          />
          <InsightCard
            icon={Search}
            title="Crecimiento"
            text="Google ya muestra oportunidades: algunas URLs necesitan mejorar CTR y otras ganar escala temática."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">
              Top contenidos
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Carruseles por función editorial
            </h2>
          </div>

          <div className="flex max-w-full gap-2 overflow-x-auto rounded-full bg-white p-2 shadow-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${selected
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:bg-zinc-100"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mb-5 rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-700 shadow-sm">
          {active.id === "reach" && "Estas notas muestran qué temas lograron mayor volumen. La clave es distinguir alcance de profundidad."}
          {active.id === "depth" && "Estas piezas no fueron necesariamente las más vistas, pero sí las que sostuvieron mejor la atención."}
          {active.id === "entry" && "Estas páginas explican por dónde empieza la sesión: la portada distribuye, las notas suelen funcionar como entradas puntuales."}
          {active.id === "seo" && "Estas URLs muestran oportunidades concretas: mejorar conversión orgánica o escalar temas que ya responden bien."}
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {active.items.map((item, index) => (
            <NoteCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="rounded-[2rem] bg-zinc-950 p-8 text-white md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-300">Lectura estratégica</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Qué patrón aparece</h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-300">
                Confidencial atrae con temas políticos de alto impacto, pero construye mayor profundidad con contenidos investigativos e institucionales.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Home como sistema", "La portada funciona como nodo de navegación: concentra entrada, permanencia y recorrido."],
                ["Macri como oportunidad", "Alta visibilidad y volumen, pero baja interacción y bajo CTR: optimizar conversión."],
                ["Stivelman como línea", "Menos escala, mejor respuesta cualitativa: salud, poder y denuncias muestran potencial."],
                ["Mobile como desafío", "Mobile concentra volumen, pero desktop retiene más: mejorar experiencia de lectura móvil."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                  <h3 className="text-lg font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Próximos pasos</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Acciones recomendadas</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          {[
            ["01", "Optimizar notas con alto alcance y baja retención"],
            ["02", "Reforzar recirculación desde artículos"],
            ["03", "Escalar líneas con buena lectura"],
            ["04", "Mejorar CTR en URLs con impresiones"],
            ["05", "Medir scroll por tramos en segunda etapa"],
          ].map(([number, text]) => (
            <div key={number} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-black text-amber-700">{number}</p>
              <p className="mt-4 text-base font-bold leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}