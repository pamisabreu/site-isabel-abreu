import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CheckList, FAQ, NumberedCards, PageHeader, Section, SectionHead, Steps } from "../../components/blocks";
import CTAFinal from "../../sections/CTAFinal";
import { DIAGNOSTICO_HREF } from "../../constants/links";
import Numbers from "../../sections/Numbers";

export const metadata: Metadata = {
  title: "Consultoria Pessoal | Isabel Abreu",
  description:
    "Planejamento financeiro para profissionais liberais e PJ: renda variável, retirada da PJ, impostos, reserva, proteção e investimentos em um plano só.",
};

// Os 5 sinais, a consultoria de 12 meses e o FAQ vêm da landing page de tráfego
const sinais = [
  {
    title: "Não sabe quanto custa o seu padrão de vida.",
    text: "Sem esse número não existe meta de aposentadoria nem de patrimônio.",
  },
  {
    title: "A renda subiu. O patrimônio, não.",
    text: "Cada aumento virou carro novo, escola mais cara, viagem maior.",
  },
  {
    title: "PJ e PF misturados na mesma conta.",
    text: "Você não sabe se a empresa dá lucro nem quanto realmente ganha.",
  },
  {
    title: "A família depende só do seu trabalho.",
    text: "Sem reserva, seguro e sucessão, um afastamento desmonta anos de esforço.",
  },
  {
    title: "Você investe, mas sem objetivo.",
    text: "Produto bom sem plano é aposta. Investimento precisa de prazo, valor e motivo.",
  },
];

const passos = [
  {
    title: "Responda 4 perguntas",
    text: "Leva menos de 2 minutos e me ajuda a entender o seu momento.",
  },
  {
    title: "Sessão de diagnóstico",
    text: "Individual, online e sem custo. Você descobre quanto custa o seu padrão de vida, quanto tem, quanto falta e o que fazer primeiro.",
  },
  {
    title: "Plano com prazo e valor",
    text: "Se fizer sentido seguirmos juntos, você recebe metas de curto, médio e longo prazo, com quanto investir por mês para cada uma.",
  },
  {
    title: "Acompanhamento por 12 meses",
    text: "Revisamos os números todo mês, ajustamos a rota e o plano não fica na gaveta.",
  },
];

const incluso = [
  "O raio-x: quanto custa o seu padrão de vida, quanto você tem e quanto deve",
  "O seu número para viver de renda",
  "Metas de curto, médio e longo prazo, com valor mensal para cada uma",
  "PJ e PF no lugar certo: pró-labore definido e contas separadas",
  "Orçamento que funciona com renda variável",
  "Investimentos com objetivo, cada aplicação ligada a uma meta",
  "Família protegida com reserva, seguros e sucessão",
  "Acompanhamento todo mês durante 12 meses",
];

const faq = [
  {
    q: "O diagnóstico tem custo?",
    a: "Não. O diagnóstico é gratuito e sem compromisso. Nele você descobre quanto custa o seu padrão de vida, quanto precisa para viver de renda e o que fazer primeiro. Depois eu explico como funciona o acompanhamento, e você só segue se fizer sentido.",
  },
  {
    q: "Para quem é a consultoria?",
    a: "Para profissionais e empresários de alta renda, em geral a partir de R$ 20 mil por mês na família, que sentem que o dinheiro não está construindo patrimônio ou que querem um plano claro para a aposentadoria e para proteger a família.",
  },
  {
    q: "Por que contratar um planejamento se o gerente do banco é de graça?",
    a: "O gerente cuida dos produtos do banco em que ele trabalha. O planejamento olha para a sua vida financeira inteira: quanto custa o seu padrão de vida, a empresa, a aposentadoria e a proteção da família.",
  },
  {
    q: "A consultoria substitui o meu contador?",
    a: "Não. O contador cuida das obrigações fiscais da PJ. A consultoria cuida das decisões: quanto retirar, quanto guardar, onde investir e como proteger a renda. Os dois trabalhos se completam.",
  },
  {
    q: "Você vende produtos financeiros?",
    a: "O foco é o seu plano. As recomendações são pensadas para os seus objetivos, e você entende o porquê de cada uma.",
  },
  {
    q: "Você atende em todo o Brasil?",
    a: "Sim. O diagnóstico e o acompanhamento são individuais e online, então atendo pessoas de qualquer cidade.",
  },
  {
    q: "Vou ser pressionado a contratar?",
    a: "Não. Se a consultoria não fizer sentido para o seu momento, eu digo com sinceridade e você sai da conversa com orientações para dar o primeiro passo sozinho.",
  },
];

export default function ConsultoriaPessoalPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Consultoria pessoal · Profissionais liberais e PJ"
          title={
            <>
              Sua renda é alta. <em className="accent">Seu plano precisa ser também.</em>
            </>
          }
          intro="Para médicos, advogados, dentistas, arquitetos, consultores e quem atua como PJ. A gente organiza a renda que varia, separa o que é da empresa e o que é da casa e transforma o que você fatura em patrimônio."
          cta="Agendar diagnóstico"
          ctaHref={DIAGNOSTICO_HREF}
        />

        <Section>
          <SectionHead
            eyebrow="Você se reconhece?"
            title={
              <>
                5 sinais de que você ganha bem, mas está <em className="accent">desprotegido.</em>
              </>
            }
          />
          <NumberedCards items={sinais} />
        </Section>

        <Steps
          eyebrow="Como funciona"
          title={
            <>
              Tudo começa com <em className="accent-dark">uma conversa.</em>
            </>
          }
          steps={passos}
        />

        <Section>
          <SectionHead
            eyebrow="A consultoria"
            title={
              <>
                12 meses para colocar o seu dinheiro <em className="accent">no rumo certo.</em>
              </>
            }
          />
          <CheckList items={incluso} />
        </Section>

        <Numbers />

        <Section>
          <SectionHead eyebrow="Dúvidas frequentes" title="Perguntas que sempre aparecem" />
          <FAQ items={faq} />
        </Section>

        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
