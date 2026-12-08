import CalculadoraRenda from "../components/CalculadoraRenda";

// Seção no estilo do carrossel detalhado: fundo marinho com grade, números em ouro
export default function Numbers() {
  return (
    <section className="bg-detalhado relative overflow-hidden px-6 py-24 text-cream md:px-10 md:py-32">
      <div aria-hidden="true" className="bg-grade absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-navy">
            Viver de renda
          </span>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] text-cream">
            Quanto você precisa juntar para{" "}
            <em className="accent-dark">nunca mais depender do próprio trabalho?</em>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-cream/70">
            A maioria das pessoas que ganha bem nunca fez essa conta. Por isso não sabe se está no
            caminho ou só pagando um padrão de vida mais caro. Faça a conta ao lado e, no
            diagnóstico, eu monto o plano para chegar lá.
          </p>
        </div>

        <CalculadoraRenda />
      </div>
    </section>
  );
}
