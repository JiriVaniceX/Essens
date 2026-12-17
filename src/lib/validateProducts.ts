import type { FragrancePyramid, Gender, Intensity, Occasion, Product, ScentFamily, Season } from '../types';

const GENDERS: readonly Gender[] = ['female', 'male', 'unisex'];
const FAMILIES: readonly ScentFamily[] = ['floral', 'fruity', 'oriental', 'woody', 'fresh'];
const OCCASIONS: readonly Occasion[] = ['everyday', 'work', 'evening', 'sport'];
const INTENSITIES: readonly Intensity[] = ['light', 'medium', 'strong'];
const SEASONS: readonly Season[] = ['spring', 'summer', 'autumn', 'winter'];

const isNonEmptyString = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

const isListOf = <T extends string>(v: unknown, allowed: readonly T[]): v is T[] =>
  Array.isArray(v) && v.length > 0 && v.every((x) => allowed.includes(x as T));

const isStringList = (v: unknown): v is string[] => Array.isArray(v) && v.length > 0 && v.every(isNonEmptyString);

function isPyramid(v: unknown): v is FragrancePyramid {
  if (typeof v !== 'object' || v === null) return false;
  const p = v as Record<string, unknown>;
  return isStringList(p.top) && isStringList(p.heart) && isStringList(p.base);
}

/** Povolíme jen http(s) odkazy – ochrana proti např. „javascript:“ URL v datech. */
function isHttpUrl(v: unknown): boolean {
  if (typeof v !== 'string') return false;
  try {
    const { protocol } = new URL(v);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

/** Ověří, že objekt z JSONu odpovídá typu Product. */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    isNonEmptyString(p.id) &&
    isNonEmptyString(p.name) &&
    isNonEmptyString(p.description) &&
    isNonEmptyString(p.image) &&
    GENDERS.includes(p.gender as Gender) &&
    INTENSITIES.includes(p.intensity as Intensity) &&
    isListOf(p.families, FAMILIES) &&
    isListOf(p.occasions, OCCASIONS) &&
    isPyramid(p.pyramid) &&
    isNonEmptyString(p.longevity) &&
    isListOf(p.seasons, SEASONS) &&
    (p.url === undefined || isHttpUrl(p.url)) &&
    typeof p.price === 'number' &&
    Number.isFinite(p.price) &&
    p.price >= 0 &&
    typeof p.volumeMl === 'number' &&
    p.volumeMl > 0
  );
}

/**
 * Vrátí jen validní produkty. Nevalidní záznamy (např. překlep v JSONu)
 * aplikaci neshodí – jsou vynechány a ve vývoji se vypíše varování.
 */
export function validateProducts(data: unknown): Product[] {
  if (!Array.isArray(data)) {
    console.warn('[PerfumeAdvisor] Data produktů nejsou pole.');
    return [];
  }
  const valid: Product[] = [];
  const seenIds = new Set<string>();
  data.forEach((item, index) => {
    if (!isProduct(item)) {
      if (import.meta.env.DEV) console.warn(`[PerfumeAdvisor] Neplatný produkt na indexu ${index}:`, item);
      return;
    }
    if (seenIds.has(item.id)) {
      if (import.meta.env.DEV) console.warn(`[PerfumeAdvisor] Duplicitní id produktu „${item.id}“.`);
      return;
    }
    seenIds.add(item.id);
    valid.push(item);
  });
  return valid;
}
