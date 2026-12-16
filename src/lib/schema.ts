import type { ArchiveEdition } from "../data/archive";
import { driveThumbnail } from "../data/archive";

export type JsonLd = Record<string, unknown>;

export const SITE_URL = String(import.meta.env.SITE).replace(/\/$/, "");
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const organizationSchema: JsonLd = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Obra",
  alternateName: "OBRA",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/obra-logo-mark.png`,
    width: 2754,
    height: 2754,
  },
  image: `${SITE_URL}/og-default.jpg`,
  description:
    "Obra é festa e coletivo de música eletrônica de Pelotas (RS), com o techno como base. Arquivo com fotos, vídeos e lineups das edições desde 2019.",
  foundingDate: "2019",
  foundingLocation: {
    "@type": "Place",
    name: "Pelotas, Rio Grande do Sul, Brasil",
  },
  areaServed: {
    "@type": "City",
    name: "Pelotas",
    containedInPlace: {
      "@type": "State",
      name: "Rio Grande do Sul",
    },
  },
  knowsAbout: [
    "techno",
    "house",
    "electro",
    "breaks",
    "trance",
    "bass music",
    "música eletrônica underground",
    "pesquisa musical",
    "curadoria musical",
    "cultura de pista",
  ],
  email: "mailto:obra.rec@gmail.com",
  contactPoint: {
    "@type": "ContactPoint",
    email: "obra.rec@gmail.com",
    contactType: "general inquiries",
    availableLanguage: "Portuguese",
  },
  sameAs: [
    "https://www.instagram.com/obra___",
    "https://soundcloud.com/obra-coletivo",
    "https://shotgun.live/pt-br/venues/obra-sessions",
  ],
};

export const websiteSchema: JsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Obra",
  alternateName: "OBRA",
  description:
    "Site e arquivo da Obra, festa de techno e coletivo de música eletrônica de Pelotas (RS).",
  inLanguage: "pt-BR",
  publisher: { "@id": ORGANIZATION_ID },
};

export function webPageSchema({
  url,
  name,
  description,
  image,
  type = "WebPage",
}: {
  url: string;
  name: string;
  description: string;
  image?: string;
  type?: string;
}): JsonLd {
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: image } } : {}),
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>,
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function archiveCollectionSchema(editions: ArchiveEdition[]): JsonLd {
  const url = `${SITE_URL}/arquivo/`;
  return {
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: "Arquivo da Obra",
    description: "Fotos e vídeos das edições da Obra, reunidos desde 2019.",
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: editions.length,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: [...editions].reverse().map((edition, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: edition.name,
        url: `${SITE_URL}/arquivo/${edition.slug}/`,
      })),
    },
  };
}

function dateFromLabel(label: string) {
  const match = label.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  return match ? `${match[3]}-${match[2]}-${match[1]}` : undefined;
}

export function editionGallerySchema(edition: ArchiveEdition): JsonLd {
  const url = `${SITE_URL}/arquivo/${edition.slug}/`;
  const dateCreated = dateFromLabel(edition.label);
  const cover = edition.cover ?? edition.media.find((item) => item.type === "image");
  const creatorName = edition.credit?.replace(/^fotos:\s*/i, "").trim();
  const creator = creatorName
    ? { "@type": "Person", name: creatorName }
    : undefined;

  return {
    "@type": "ImageGallery",
    "@id": `${url}#gallery`,
    url,
    name: `Registros de ${edition.name}`,
    description: edition.context
      ? `Fotos e vídeos de ${edition.name} no arquivo da Obra. ${edition.context}`
      : `Fotos e vídeos de ${edition.name} no arquivo da Obra.`,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    ...(cover
      ? { primaryImageOfPage: { "@type": "ImageObject", url: cover.src ? `${SITE_URL}${cover.src}` : driveThumbnail(cover.id, 1920) } }
      : {}),
    ...(edition.slug === "alicerce" ? { mainEntity: { "@id": `${url}#event` } } : {}),
    ...(dateCreated ? { dateCreated } : {}),
    associatedMedia: edition.media.map((item, index) =>
      item.type === "image"
        ? {
            "@type": "ImageObject",
            name: item.title,
            contentUrl: item.src ? `${SITE_URL}${item.src}` : driveThumbnail(item.id, 2400),
            thumbnailUrl: item.src ? `${SITE_URL}${item.src}` : driveThumbnail(item.id, 800),
            representativeOfPage: index === 0,
            ...(creator ? { creator, creditText: edition.credit } : {}),
          }
        : {
            "@type": "MediaObject",
            name: item.title,
            ...(item.src
              ? {
                  contentUrl: `${SITE_URL}${item.src}`,
                  ...(item.poster ? { thumbnailUrl: `${SITE_URL}${item.poster}` } : {}),
                }
              : { embedUrl: `https://drive.google.com/file/d/${item.id}/preview` }),
          },
    ),
  };
}

export function alicerceEventSchema(edition: ArchiveEdition): JsonLd {
  const url = `${SITE_URL}/arquivo/${edition.slug}/`;
  const images = edition.media
    .filter((item) => item.type === "image")
    .slice(0, 3)
    .map((item) => item.src ? `${SITE_URL}${item.src}` : driveThumbnail(item.id, 1920));

  return {
    "@type": "MusicEvent",
    "@id": `${url}#event`,
    name: "Obra: Alicerce",
    description:
      "Dez horas de pista em uma edição da Obra com Gustavo Bassani, Hellena, Pucinelli, Vespa e Patark b2b Rosalía.",
    url,
    sameAs: "https://shotgun.live/pt-br/events/obra-alicerce",
    startDate: "2026-08-15T22:00:00-03:00",
    endDate: "2026-08-16T08:00:00-03:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: images,
    location: {
      "@type": "Place",
      name: "Porto Club",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Benjamin Constant, 1070",
        addressLocality: "Pelotas",
        addressRegion: "RS",
        postalCode: "96010-020",
        addressCountry: "BR",
      },
    },
    organizer: { "@id": ORGANIZATION_ID },
    performer: (edition.lineup ?? []).map((name) => ({ "@type": "Person", name })),
  };
}
