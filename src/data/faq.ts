import { archive } from "./archive";
import { getArtists } from "../lib/artists";

// Perguntas frequentes: usadas na página /sobre (visível), no schema FAQPage e no llms.txt.
// Só fatos confirmados. A resposta em `answer` é texto puro (vai para o schema);
// `link` é opcional e só aparece na página.

export type FaqItem = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

const artists = getArtists().length;
const firstYear = archive[0].label.slice(-4);

export const faq: FaqItem[] = [
  {
    question: "o que é a obra?",
    answer: `uma festa e um coletivo de música eletrônica de Pelotas, no Rio Grande do Sul. a primeira edição foi em novembro de ${firstYear}. de lá pra cá, fizemos ${archive.length} edições.`,
  },
  {
    question: "que som toca na obra?",
    answer:
      "o techno é a base, de várias épocas e lugares. house, electro, breaks, trance e bass music também passam pela cabine.",
  },
  {
    question: "onde acontece?",
    answer:
      "em Pelotas, e não sempre no mesmo lugar. já teve obra no galpão, na relva, no terrário, em duas quadras, no Diamantinos, no Orion e no Porto Club, além das lives na pandemia.",
  },
  {
    question: "quem já tocou na obra?",
    answer: `${artists} artistas desde ${firstYear}, entre gente daqui e de fora. a lista completa, com as edições de cada um, está no arquivo.`,
    link: { href: "/arquivo#artistas", label: "ver artistas" },
  },
  {
    question: "quando é a próxima festa?",
    answer:
      "datas, lineup e ingressos de cada edição são anunciados no instagram da obra, @obra___.",
    link: { href: "https://www.instagram.com/obra___", label: "instagram" },
  },
];
