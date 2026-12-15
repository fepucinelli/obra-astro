import { archive } from "../data/archive";

export type ArtistAppearance = {
  edition: string;
  slug: string;
  year: string;
};

export type Artist = {
  name: string;
  slug: string;
  appearances: ArtistAppearance[];
};

const slugify = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const yearOf = (text: string) => text.match(/(\d{4})\s*$/)?.[1] ?? "";

// Split "Patark b2b Rosalía", "Patark b3b Pucinelli b3b Vespa" and "Niches · Patark" into names.
const splitNames = (entry: string) =>
  entry
    .split(/\s+b\d+b\s+|\s+·\s+/i)
    .map((name) => name.trim())
    .filter(Boolean);

/**
 * Every artist who played at Obra, derived from the lineups in src/data/archive.ts.
 * The archive is the single source of truth: add new lineups there, not here.
 */
export function getArtists(): Artist[] {
  const byKey = new Map<string, Artist>();

  const add = (name: string, appearance: ArtistAppearance) => {
    const key = name.toLocaleLowerCase("pt-BR");
    const artist = byKey.get(key) ?? { name, slug: slugify(name), appearances: [] };
    if (!artist.appearances.some((a) => a.slug === appearance.slug)) {
      artist.appearances.push(appearance);
    }
    byKey.set(key, artist);
  };

  for (const edition of archive) {
    for (const entry of edition.lineup ?? []) {
      for (const name of splitNames(entry)) {
        add(name, { edition: edition.name, slug: edition.slug, year: yearOf(edition.label) });
      }
    }
    for (const live of edition.schedule ?? []) {
      for (const name of splitNames(live.artists)) {
        add(name, { edition: edition.name, slug: edition.slug, year: yearOf(live.date) });
      }
    }
  }

  return [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}
