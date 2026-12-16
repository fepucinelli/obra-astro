import type { APIRoute } from "astro";
import { archive } from "../data/archive";
import { faq } from "../data/faq";
import { getArtists } from "../lib/artists";

// Resumo do site para assistentes de IA (https://llmstxt.org).
// Gerado a partir de src/data/archive.ts e src/data/faq.ts: não editar fatos aqui.

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const artists = getArtists();

  const editions = [...archive].reverse().map((edition) => {
    const people = edition.lineup ?? edition.schedule?.map((item) => item.artists) ?? [];
    const parts = [
      edition.label,
      edition.venue,
      edition.collaborators?.length ? `com ${edition.collaborators.join(", ")}` : undefined,
      people.length ? `lineup: ${people.join(", ")}` : undefined,
    ].filter(Boolean);
    return `- [${edition.name}](${url(`/arquivo/${edition.slug}/`)}): ${parts.join(" · ")}`;
  });

  const body = `# Obra

> Obra é festa e coletivo de música eletrônica de Pelotas, Rio Grande do Sul, Brasil, desde 2019. O techno é a base, de várias épocas e lugares; house, electro, breaks, trance e bass music também fazem parte. ${archive.length} edições e ${artists.length} artistas até agora.

## Páginas

- [Início](${url("/")}): apresentação e destaques do arquivo.
- [Sobre](${url("/sobre/")}): história, som, números e respostas para quem está chegando.
- [Arquivo](${url("/arquivo/")}): fotos, vídeos e lineups de todas as edições, e a lista de artistas que já tocaram.

## Para quem está chegando

${faq.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Edições

${editions.join("\n")}

## Artistas que já tocaram

${artists.map((artist) => artist.name).join(", ")}

## Contato e perfis

- Email: obra.rec@gmail.com
- Instagram: https://www.instagram.com/obra___
- SoundCloud: https://soundcloud.com/obra-coletivo
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
