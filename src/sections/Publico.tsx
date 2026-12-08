// "Atendo principalmente": chips com os públicos da landing page de tráfego
export default function Publico() {
  const publicos = ["Médicos e dentistas", "Advogados", "Empresários", "Servidores públicos", "Executivos"];

  return (
    <section aria-label="Para quem é" className="px-6 pt-14 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3">
        <span className="eyebrow mr-2 text-terracotta">Atendo principalmente</span>
        {publicos.map((p) => (
          <span key={p} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-navy">
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}
