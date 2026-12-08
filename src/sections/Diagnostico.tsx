"use client";

import { useState } from "react";
import { FORM_ENDPOINT, whatsapp } from "../constants/links";

// Formulário de diagnóstico, igual ao da landing page de tráfego.
// Sem FORM_ENDPOINT, as respostas vão escritas para o WhatsApp da Isabel.
const PERGUNTAS = [
  {
    nome: "objetivo",
    legenda: "1. Qual o seu principal objetivo hoje?",
    opcoes: [
      "Organizar as finanças e fazer sobrar",
      "Aposentadoria e viver de renda",
      "Separar as finanças da empresa e as pessoais",
      "Proteger a família",
      "Investir melhor o que já tenho",
    ],
  },
  {
    nome: "renda",
    legenda: "2. Qual a sua renda mensal? (pessoal ou familiar)",
    opcoes: ["Até R$ 10 mil", "De R$ 10 mil a R$ 20 mil", "De R$ 20 mil a R$ 40 mil", "Acima de R$ 40 mil"],
  },
  {
    nome: "ocupacao",
    legenda: "3. Qual a sua ocupação?",
    opcoes: [
      "Empresário(a)",
      "Profissional liberal (médico, dentista, advogado etc.)",
      "Servidor(a) público(a)",
      "CLT",
      "Aposentado(a)",
    ],
  },
];

const campo =
  "w-full rounded-2xl border border-line bg-cream/60 px-4 py-3 text-base text-graphite outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/40";

export default function Diagnostico() {
  const [erro, setErro] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const ok =
      ["objetivo", "renda", "ocupacao", "nome", "whatsapp", "email"].every((k) =>
        String(d.get(k) ?? "").trim(),
      ) && d.get("consentimento") === "on";
    setErro(!ok);
    if (!ok) return;

    // origem do lead (utm_source / utm_campaign do link do anúncio)
    const qs = new URLSearchParams(window.location.search);
    const origem = ["Site", qs.get("utm_source"), qs.get("utm_campaign")].filter(Boolean).join(" – ");
    d.append("origem", origem);
    d.delete("consentimento");

    setEnviando(true);
    if (FORM_ENDPOINT) {
      try {
        await fetch(FORM_ENDPOINT, { method: "POST", mode: "no-cors", body: d });
      } catch {}
    } else {
      const incomoda = String(d.get("incomoda") ?? "").trim();
      const texto =
        `Olá, Isabel! Quero meu diagnóstico.\n\nNome: ${d.get("nome")}\nObjetivo: ${d.get("objetivo")}` +
        `\nRenda: ${d.get("renda")}\nOcupação: ${d.get("ocupacao")}` +
        (incomoda ? `\nO que me incomoda: ${incomoda}` : "");
      window.open(whatsapp(texto), "_blank");
    }
    setEnviado(true);
  }

  return (
    <section id="diagnostico" className="scroll-mt-20 bg-sand/60 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col">
          <div className="mb-8 flex flex-col gap-4 border-t border-line pt-8">
            <span className="eyebrow">Sessão de diagnóstico</span>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06]">
              Vamos olhar para os <em className="accent">seus números.</em>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-warm-gray">
            Atendo poucas famílias por mês. Estas perguntas me ajudam a entender o seu momento antes
            da nossa conversa.
          </p>
          <ol className="mt-8 flex flex-col gap-3">
            {[
              "Você responde as perguntas ao lado.",
              "Eu te chamo no WhatsApp em até 1 dia útil.",
              "Marcamos a sua sessão de diagnóstico, individual e online.",
            ].map((p, i) => (
              <li key={p} className="flex items-center gap-4 text-graphite">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy">
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ol>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-warm-gray">
            {["Sem custo e sem compromisso", "Seus números ficam entre nós", "Dados protegidos pela LGPD"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="font-bold text-gold">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[2rem] bg-surface p-6 shadow-[0_20px_60px_rgba(15,30,51,0.08)] md:p-10">
          {enviado ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <h3 className="text-3xl">
                Recebido! <em className="accent">Obrigada.</em>
              </h3>
              <p className="max-w-sm leading-relaxed text-warm-gray">
                Vou te chamar no WhatsApp em até 1 dia útil.
              </p>
            </div>
          ) : (
            <form onSubmit={enviar} noValidate className="flex flex-col gap-7">
              {PERGUNTAS.map((p) => (
                <fieldset key={p.nome}>
                  <legend className="mb-3 font-bold text-navy">{p.legenda}</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {p.opcoes.map((o) => (
                      <label
                        key={o}
                        className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line px-4 py-3 text-[0.95rem] leading-snug transition-colors has-[:checked]:border-navy has-[:checked]:bg-chip"
                      >
                        <input type="radio" name={p.nome} value={o} className="mt-0.5 accent-navy" />
                        {o}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}

              <div>
                <label htmlFor="incomoda" className="mb-3 block font-bold text-navy">
                  4. O que mais te incomoda hoje nas suas finanças?{" "}
                  <span className="font-medium text-warm-gray">(opcional)</span>
                </label>
                <textarea id="incomoda" name="incomoda" rows={2} className={campo} />
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <label htmlFor="nome" className="mb-2 block font-bold text-navy">Nome completo</label>
                  <input id="nome" name="nome" type="text" autoComplete="name" className={campo} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="whatsapp" className="mb-2 block font-bold text-navy">WhatsApp com DDD</label>
                    <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="(21) 99999-9999" className={campo} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block font-bold text-navy">E-mail</label>
                    <input id="email" name="email" type="email" autoComplete="email" className={campo} />
                  </div>
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm leading-relaxed text-warm-gray">
                <input type="checkbox" name="consentimento" className="mt-1 accent-navy" />
                Concordo em ser contatado(a) por WhatsApp e e-mail sobre o diagnóstico, conforme a LGPD.
              </label>

              <button
                type="submit"
                disabled={enviando}
                className="rounded-full bg-navy px-8 py-5 text-sm font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-terracotta disabled:opacity-60"
              >
                {enviando ? "Enviando…" : "Solicitar meu diagnóstico →"}
              </button>
              {erro && (
                <p role="alert" className="text-center text-sm text-terracotta">
                  Responda as 3 primeiras perguntas, preencha nome, WhatsApp e e-mail e marque a concordância.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
