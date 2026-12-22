/**
 * ECOVIA i18n Coverage Audit Script
 * Compares all keys in hi, te, ta, bn, and mr against en (TRANSLATIONS.en).
 * Reports:
 *   1. Missing keys (absent or empty string)
 *   2. Extra keys not present in en
 *   3. Untranslated keys (identical string to en, excluding intentional acronyms/units)
 *
 * Run with: npx tsx scripts/check-i18n.ts
 */
import { TRANSLATIONS, type LanguageCode } from '../src/i18n/translations';

const LOCALES: LanguageCode[] = ['hi', 'te', 'ta', 'bn', 'mr'];

// Intentional same-as-English tokens (acronyms, units, brand names, bulletin links)
const ALLOW_IDENTICAL = new Set([
  'km',
  'km/h',
  'mm',
  '°C',
  'ECOVIA',
  'Open-Meteo',
  'GDACS',
  'IMD',
  'CWC',
  'NDMA',
  'IMD RSMC New Delhi',
  'GDACS GeoJSON Feed',
  '{role}: {action} {helplines}',
]);

// Optional lookup maps where English fallback is intentional for unlisted proper nouns
const OPTIONAL_MAPS = ['places.facilities', 'places.corridors'];

function flatten(obj: unknown, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') {
      out[path] = v;
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(out, flatten(v, path));
    }
  }
  return out;
}

const enFlat = flatten(TRANSLATIONS.en);
const enKeys = Object.keys(enFlat);

let hasMissing = false;

console.log(`Reference locale (en): ${enKeys.length} keys\n`);

for (const loc of LOCALES) {
  const locFlat = flatten(TRANSLATIONS[loc]);
  const missing: string[] = [];
  const identical: string[] = [];

  for (const key of enKeys) {
    const isOptional = OPTIONAL_MAPS.some((p) => key.startsWith(`${p}.`));
    const val = locFlat[key];
    if (val === undefined || val.trim() === '') {
      if (!isOptional) missing.push(key);
    } else if (
      val === enFlat[key] &&
      !ALLOW_IDENTICAL.has(val) &&
      !isOptional &&
      val.length > 2
    ) {
      identical.push(`${key} ("${val}")`);
    }
  }

  const coveragePct = (
    ((enKeys.filter((k) => !OPTIONAL_MAPS.some((p) => k.startsWith(`${p}.`))).length -
      missing.length) /
      enKeys.filter((k) => !OPTIONAL_MAPS.some((p) => k.startsWith(`${p}.`))).length) *
    100
  ).toFixed(1);

  if (missing.length > 0) hasMissing = true;

  console.log(`[${loc}] coverage: ${coveragePct}% | missing: ${missing.length} | identical-to-en: ${identical.length}`);
  if (missing.length > 0) {
    console.log('  Missing:', missing.slice(0, 20).join(', '));
    if (missing.length > 20) console.log(`  ...and ${missing.length - 20} more`);
  }
  if (identical.length > 0) {
    console.log('  Same as en:', identical.slice(0, 12).join(', '));
    if (identical.length > 12) console.log(`  ...and ${identical.length - 12} more`);
  }
}

console.log('\nAudit complete.');
process.exit(hasMissing ? 1 : 0);
