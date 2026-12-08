import Link from "next/link";
import { VEICULOS } from "../content/midia";

// Faixa "Na mídia": selo "Foi ao ar" marinho com ponto vermelho, como no post do guia
export default function TrustBand() {
  return (
    <section aria-label="Na mídia" className="border-y border-line bg-surface px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 lg:flex-row lg:gap-12">
        <div className="flex shrink-0 items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">Já falei sobre dinheiro em</span>
          <span className="flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-[0.7rem] font-semibold text-cream">
            <span className="h-2 w-2 animate-pulse rounded-full bg-live" />
            Foi ao ar
          </span>
        </div>

        <Link
          href="/na-midia"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start"
        >
          {VEICULOS.map((v) => (
            <span key={v} className="font-serif text-lg font-medium text-navy/70 transition-colors hover:text-navy">
              {v}
            </span>
          ))}
        </Link>
      </div>
    </section>
  );
}
