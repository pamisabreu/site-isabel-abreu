import Image from "next/image";
import foto from "../assets/palestra.jpg";

// "Quem sou", com a foto da palestra e os números da landing page
export default function Sobre() {
  return (
    <section id="quem-sou" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(15,30,51,0.45)]">
          <Image
            src={foto}
            alt="Isabel Abreu em uma palestra sobre finanças"
            placeholder="blur"
            sizes="(min-width: 1024px) 35vw, 90vw"
            className="h-auto w-full"
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-8 flex max-w-2xl flex-col gap-4 border-t border-line pt-8">
            <span className="eyebrow">Quem sou</span>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06]">
              Isabel Abreu, <em className="accent">economista.</em>
            </h2>
          </div>
          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-warm-gray">
            <p>
              Sou economista e planejadora financeira. Ajudo profissionais e empresários a transformar
              renda alta em patrimônio, com segurança para a família e um caminho claro até a
              independência financeira.
            </p>
            <p>
              Comento economia e finanças pessoais na imprensa, com participações na CNN, SBT News,
              Record News, Band, RedeTV, Jovem Pan e CBN, e entrevistas nos jornais O Globo e O Dia.
              Também dou palestras sobre dinheiro e carreira.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex flex-col gap-1">
              <span className="font-serif text-5xl font-medium leading-none text-navy">+150</span>
              <span className="text-sm font-semibold text-warm-gray">
                profissionais, empresários e famílias
                <br />
                com controle do futuro
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-serif text-5xl font-medium leading-none text-navy">+10</span>
              <span className="text-sm font-semibold text-warm-gray">veículos de imprensa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
