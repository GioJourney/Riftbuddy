// Scarica da OpenRift il catalogo aggiornato delle carte di Riftbound.
// Uso: npm run catalog:update
import { readFile, rename, writeFile } from 'node:fs/promises';

const CATALOG_URL = 'https://openrift.app/api/v1/catalog?langs=EN,FR';
const DATA_FOLDER = new URL('../public/data/', import.meta.url);

// OpenRift chiede uno User-Agent con il nome del progetto e un contatto: personalizzalo qui.
const USER_AGENT = 'riftbound-catalog-updater/1.0';

function assertValidCatalog(catalog) {
  const { sets, cards, printings } = catalog ?? {};
  if (!Array.isArray(sets) || !sets.length || !cards || !printings) {
    throw new Error('la risposta non ha la struttura attesa (sets, cards, printings).');
  }

  const setIds = new Set(sets.map((set) => set.id));
  const faces = Object.values(printings).flatMap((p) => (p.side2 ? [p, p.side2] : [p]));
  const broken = faces.filter((face) => !cards[face.cardId] || !setIds.has(face.setId));
  if (broken.length) {
    throw new Error(`${broken.length} stampe puntano a carte o set inesistenti.`);
  }
}

function printingsIn({ printings }, language) {
  const entries = Object.entries(printings).filter(([, p]) => p.language === language);
  if (!entries.length) {
    throw new Error(`il catalogo non contiene stampe in lingua ${language}.`);
  }
  return Object.fromEntries(entries);
}

async function readCurrent(name) {
  try {
    return await readFile(new URL(name, DATA_FOLDER), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

try {
  const response = await fetch(CATALOG_URL, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) {
    throw new Error(`OpenRift ha risposto ${response.status} ${response.statusText}.`);
  }

  const catalog = await response.json();
  assertValidCatalog(catalog);

  // L'inglese è il catalogo completo. Il francese contiene solo le stampe, così lo scarica
  // soltanto chi sceglie quella lingua.
  const english = printingsIn(catalog, 'EN');
  const french = printingsIn(catalog, 'FR');
  const files = [
    ['catalog.json', JSON.stringify({ ...catalog, printings: english })],
    ['catalog.fr.json', JSON.stringify({ printings: french })],
  ];

  const changed = [];
  for (const [name, text] of files) {
    if ((await readCurrent(name)) !== text) changed.push([name, text]);
  }

  // Prima scrive tutti i file temporanei, così un errore a metà non rovina quelli esistenti.
  for (const [name, text] of changed) await writeFile(new URL(`${name}.tmp`, DATA_FOLDER), text);
  for (const [name] of changed) {
    await rename(new URL(`${name}.tmp`, DATA_FOLDER), new URL(name, DATA_FOLDER));
  }

  console.log(
    `${catalog.sets.length} set, ${Object.keys(catalog.cards).length} carte, ` +
      `${Object.keys(english).length} stampe in inglese, ${Object.keys(french).length} in francese.`,
  );
  console.log(
    changed.length
      ? `Aggiornati: ${changed.map(([name]) => name).join(', ')}.`
      : 'Il catalogo era già aggiornato.',
  );
} catch (error) {
  console.error(`Aggiornamento non riuscito: ${error.message}`);
  process.exitCode = 1;
}
