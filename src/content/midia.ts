// Reportagens, entrevistas e participações da Isabel na imprensa.
//
// Para adicionar uma matéria, copie um bloco { ... } e preencha:
//   veiculo: nome do canal, jornal, rádio ou podcast
//   tipo:    "TV", "Rádio", "Podcast", "Jornal" ou "Portal"
//   titulo:  título da matéria ou do quadro
//   data:    no formato AAAA-MM-DD
//   link:    endereço para assistir/ler (deixe "" se não houver)
//   imagem:  opcional, caminho de uma imagem dentro da pasta /public (ex.: "/midia/sbt.jpg")
//
// A lista aparece na página /na-midia, da mais recente para a mais antiga.

export type Materia = {
  veiculo: string;
  tipo: "TV" | "Rádio" | "Podcast" | "Jornal" | "Portal";
  titulo: string;
  data: string;
  link: string;
  imagem?: string;
};

// Exemplo:
//   { veiculo: "CNN", tipo: "TV", titulo: "Como sair das dívidas do cartão", data: "2026-09-10", link: "https://..." },
export const MATERIAS: Materia[] = [
  {
    veiculo: "EmpoderAção",
    tipo: "Podcast",
    titulo: "As bets saíram do ar. O vício não.",
    data: "2026-10-06",
    link: "https://www.instagram.com/isabreu.co/reel/DeKDpOlgaf8/",
  },
  {
    veiculo: "PEGN",
    tipo: "Portal",
    titulo: "Casas Bahia: quais são os riscos de vender pelo marketplace da varejista em recuperação judicial?",
    data: "2026-08-17",
    link: "https://revistapegn.globo.com/gestao/noticia/2026/08/casas-bahia-quais-sao-os-riscos-de-vender-pelo-marketplace-da-varejista-em-recuperacao-judicial.ghtml",
  },
  {
    veiculo: "CBN Rio Branco",
    tipo: "Rádio",
    titulo: "Dia do Estagiário: quais lições de finanças eles podem aprender?",
    data: "2026-08-18",
    link: "https://www.instagram.com/kbcomunicacao/reel/DcMNtXjKyQX/",
  },
  {
    veiculo: "O Povo News",
    tipo: "TV",
    titulo: "Casas Bahia pede recuperação judicial",
    data: "2026-08-18",
    link: "https://www.instagram.com/kbcomunicacao/reel/DcLuH9qKBtr/",
  },
];

// Veículos em que a Isabel já falou sobre dinheiro (aparecem na home e no topo de /na-midia)
export const VEICULOS = [
  "CNN",
  "O Globo",
  "SBT News",
  "Record News",
  "Band",
  "RedeTV",
  "Jovem Pan",
  "CBN",
  "TV Globo · Inter TV",
  "BandNews FM",
  "Rádio Record",
  "O Dia",
  "O Povo News",
];
