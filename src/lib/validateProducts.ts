import type { Gender, Intensity, Occasion, Product, ScentFamily } from '../types';

const GENDERS: readonly Gender[] = ['female', 'male', 'unisex'];
const FAMILIES: readonly ScentFamily[] = ['floral', 'fruity', 'oriental', 'woody', 'fresh'];
const OCCASIONS: readonly Occasion[] = ['everyday', 'work', 'evening', 'sport'];
const INTENSITIES: readonly Intensity[] = ['light', 'medium', 'strong'];

const isNonEmptyString = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

const isListOf = <T extends string>(v: unknown, allowed: readonly T[]): v is T[] =>
  Array.isArray(v) && v.length > 0 && v.every((x) => allowed.includes(x as T));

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
    Array.isArray(p.notes) &&
    p.notes.every(isNonEmptyString) &&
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
