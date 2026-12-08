"use client";

import { useState } from "react";
import ArrowButton from "./ArrowButton";
import { DIAGNOSTICO_HREF } from "../constants/links";

// Mesma premissa dos planos: 8% ao ano = 0,643403% ao mês, vivendo só do rendimento
const TAXA_MES = 0.00643403;

const reais = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

// "R$ 1.234" → 1234
const lerValor = (texto: string) => Number(texto.replace(/\D/g, "")) || 0;

// Meses até o patrimônio atual + aportes mensais chegarem ao alvo (juros compostos)
function mesesAteAlvo(alvo: number, atual: number, aporte: number) {
  if (atual >= alvo) return 0;
  if (aporte <= 0 && atual <= 0) return null;
  return Math.ceil(
    Math.log((alvo * TAXA_MES + aporte) / (atual * TAXA_MES + aporte)) / Math.log(1 + TAXA_MES),
  );
}

function prazo(meses: number) {
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  const a = anos ? `${anos} ${anos === 1 ? "ano" : "anos"}` : "";
  const m = resto ? `${resto} ${resto === 1 ? "mês" : "meses"}` : "";
  return [a, m].filter(Boolean).join(" e ");
}

function CampoValor({
  id,
  rotulo,
  valor,
  onChange,
}: {
  id: string;
  rotulo: string;
  valor: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-cream/70">
        {rotulo}
      </label>
      <input
        id={id}
        inputMode="numeric"
        value={valor ? reais(valor) : ""}
        placeholder="R$ 0"
        onChange={(e) => onChange(lerValor(e.target.value))}
        className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-lg font-bold text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-gold"
      />
    </div>
  );
}

export default function CalculadoraRenda() {
  const [renda, setRenda] = useState(20000);
  const [atual, setAtual] = useState(0);
  const [aporte, setAporte] = useState(0);

  const alvo = renda / TAXA_MES;
  const meses = mesesAteAlvo(alvo, atual, aporte);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-6 rounded-[2.25rem] border border-gold-light/25 bg-white/[0.03] p-6 backdrop-blur-sm md:p-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-end justify-between gap-4">
            <label htmlFor="renda" className="text-sm text-cream/70">
              Renda que você quer por mês
            </label>
            <span className="text-lg font-bold text-cream md:text-2xl">{reais(renda)}</span>
          </div>
          <input
            id="renda"
            type="range"
            min={5000}
            max={100000}
            step={1000}
            value={renda}
            onChange={(e) => setRenda(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </div>

        <div className="border-y border-dashed border-white/10 py-6">
          <span className="text-sm text-cream/60">Patrimônio necessário</span>
          <p className="font-serif text-4xl font-medium text-gold sm:text-5xl md:text-6xl">{reais(alvo)}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <CampoValor id="atual" rotulo="Quanto você já tem investido" valor={atual} onChange={setAtual} />
          <CampoValor id="aporte" rotulo="Quanto consegue investir por mês" valor={aporte} onChange={setAporte} />
        </div>

        <p aria-live="polite" className="text-lg leading-relaxed text-cream/85">
          {meses === null ? (
            "Preencha quanto já tem e quanto consegue investir para ver em quanto tempo chega lá."
          ) : meses === 0 ? (
            <>Você <b className="text-gold-light">já chegou</b> ao seu número. Agora o trabalho é proteger e manter.</>
          ) : (
            <>
              Nesse ritmo, você chega lá em <b className="text-gold-light">{prazo(meses)}</b>.
            </>
          )}
        </p>

        <ArrowButton href={DIAGNOSTICO_HREF} tone="dark">
          Quero o meu plano para chegar lá
        </ArrowButton>
      </div>
      <p className="px-2 text-xs text-cream/55">
        *Premissa: rentabilidade de 8% ao ano (cerca de 0,64% ao mês), vivendo só do rendimento.
        Simulação educativa, não é promessa de retorno.
      </p>
    </div>
  );
}
