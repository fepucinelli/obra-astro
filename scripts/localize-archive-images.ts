import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { archive } from "../src/data/archive";

const outputDir = path.resolve("public/media/archive");
await mkdir(outputDir, { recursive: true });

const targets = archive.flatMap((edition) =>
  edition.media
    .filter((item) => item.type === "image" && !item.id.startsWith("/"))
    .map((item) => ({ id: item.id, edition: edition.slug })),
);

let completed = 0;
let cursor = 0;

async function downloadNext() {
  while (cursor < targets.length) {
    const target = targets[cursor++];
    const destination = path.join(outputDir, `${target.id}.webp`);

    try {
      const existing = await stat(destination);
      if (existing.size > 0) {
        completed++;
        continue;
      }
    } catch {
      // The file has not been downloaded yet.
    }

    const source = `https://drive.google.com/thumbnail?id=${target.id}&sz=w2400`;
    const response = await fetch(source);
    if (!response.ok) {
      throw new Error(`${target.edition}/${target.id}: HTTP ${response.status}`);
    }

    const input = Buffer.from(await response.arrayBuffer());
    await sharp(input)
      .rotate()
      .resize({ width: 2000, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(destination);

    completed++;
    if (completed % 10 === 0 || completed === targets.length) {
      console.log(`${completed}/${targets.length} imagens incorporadas`);
    }
  }
}

await Promise.all(Array.from({ length: 5 }, () => downloadNext()));
console.log(`concluído: ${completed} imagens em ${outputDir}`);
