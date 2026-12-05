import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const tmpBundle = path.join(__dirname, '.tmp_manifest_bundle.mjs');

const entryCode = `
  export { VOCAB_LIST } from './src/data/curriculum.ts';
  export { ALPHABET_DATA } from './src/data/alphabet.ts';
  export { AUDIO_COURSE_DATA } from './src/data/audioCourse.ts';
  export { CULTURE_CHAPTERS } from './src/data/culture.ts';
`;

await esbuild.build({
  stdin: {
    contents: entryCode,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmpBundle,
});

const mod = await import(pathToFileURL(tmpBundle).href);
fs.unlinkSync(tmpBundle);

const entries = [];
const seenIds = new Set();

function pushEntry(id, karachay, balkar, category) {
  if (!id || seenIds.has(id)) return;
  seenIds.add(id);
  entries.push({
    id,
    category,
    karachay: (karachay || '').trim(),
    balkar: (balkar || karachay || '').trim(),
  });
}

for (const v of mod.VOCAB_LIST) {
  pushEntry(v.id, v.karachay, v.balkar, 'vocab');
}

for (const a of mod.ALPHABET_DATA) {
  pushEntry(`alpha_${a.id}`, a.exampleKarachay, a.exampleBalkar, 'alphabet');
}

for (const lesson of mod.AUDIO_COURSE_DATA) {
  for (const seg of lesson.segments) {
    pushEntry(seg.id, seg.karachay, seg.balkar, 'audio_course');
  }
}

for (const ch of mod.CULTURE_CHAPTERS) {
  pushEntry(`proverb_${ch.id}`, ch.proverb.karachay, ch.proverb.balkar, 'culture');
}

const outPath = path.join(__dirname, 'audio_manifest.json');
fs.writeFileSync(outPath, JSON.stringify(entries, null, 2) + '\n', 'utf-8');

const diffCount = entries.filter((e) => e.karachay !== e.balkar).length;
console.log(
  `Generated ${outPath}: ${entries.length} entries (${diffCount} with Karachay/Balkar dialect differences, ${entries.length + diffCount} unique MP3 files total)`
);
