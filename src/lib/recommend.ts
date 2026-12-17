import type { Answers, Intensity, Product, Question, Recommendation } from '../types';

export const WEIGHTS = {
  gender: 1,
  family: 3,
  occasion: 2,
  intensityExact: 2,
  intensityNear: 1,
} as const;

/** Výsledky pod touto shodou se nezobrazí (kromě nejlepšího, vždy ukážeme aspoň 1). */
export const MIN_MATCH = 50;

const INTENSITY_ORDER: Intensity[] = ['light', 'medium', 'strong'];

const labelFor = (questions: Question[], questionId: string, value: string) =>
  questions.find((q) => q.id === questionId)?.options.find((o) => o.value === value)?.label ?? value;

/** Odpověď „Nezáleží“ (unisex) nebo chybějící odpověď = bez filtru podle pohlaví. */
function matchesGender(product: Product, gender: string | undefined): boolean {
  if (!gender || gender === 'unisex') return true;
  return product.gender === gender || product.gender === 'unisex';
}

function scoreProduct(product: Product, answers: Answers, questions: Question[]): Recommendation {
  const gender = answers.gender?.[0];
  const families = answers.families ?? [];
  const occasion = answers.occasion?.[0];
  const intensity = answers.intensity?.[0] as Intensity | undefined;

  let score = 0;
  let max = 0;
  const reasons: string[] = [];

  if (gender && gender !== 'unisex') {
    max += WEIGHTS.gender;
    if (product.gender === gender) score += WEIGHTS.gender;
  }

  if (families.length > 0) {
    max += WEIGHTS.family * families.length;
    for (const family of families) {
      if (product.families.includes(family as Product['families'][number])) {
        score += WEIGHTS.family;
        reasons.push(`${labelFor(questions, 'families', family)} vůně`);
      }
    }
  }

  if (occasion) {
    max += WEIGHTS.occasion;
    if (product.occasions.includes(occasion as Product['occasions'][number])) {
      score += WEIGHTS.occasion;
      reasons.push(labelFor(questions, 'occasion', occasion));
    }
  }

  if (intensity) {
    max += WEIGHTS.intensityExact;
    const distance = Math.abs(INTENSITY_ORDER.indexOf(product.intensity) - INTENSITY_ORDER.indexOf(intensity));
    if (distance === 0) {
      score += WEIGHTS.intensityExact;
      reasons.push(`${labelFor(questions, 'intensity', intensity)} intenzita`);
    } else if (distance === 1) {
      score += WEIGHTS.intensityNear;
    }
  }

  const match = max === 0 ? 0 : Math.round((score / max) * 100);
  return { product, match, reasons };
}

/**
 * Vrátí 1 až `limit` doporučených produktů seřazených podle shody s odpověďmi.
 * Pokud žádný produkt nedosáhne MIN_MATCH, vrátí se aspoň ten nejbližší.
 */
export function recommend(
  products: Product[],
  answers: Answers,
  questions: Question[],
  limit = 3,
): Recommendation[] {
  const wanted = new Set(answers.families ?? []);
  // Kolik vonných rodin produktu uživatel NEchtěl – méně = vůně přesněji odpovídá výběru.
  const extraFamilies = (p: Product) => p.families.filter((f) => !wanted.has(f)).length;

  const ranked = products
    .filter((p) => matchesGender(p, answers.gender?.[0]))
    .map((p) => scoreProduct(p, answers, questions))
    .sort(
      (a, b) =>
        b.match - a.match ||
        extraFamilies(a.product) - extraFamilies(b.product) ||
        a.product.price - b.product.price ||
        a.product.name.localeCompare(b.product.name, 'cs'),
    );

  if (ranked.length === 0) return [];
  const good = ranked.filter((r) => r.match >= MIN_MATCH).slice(0, limit);
  return good.length > 0 ? good : ranked.slice(0, 1);
}

/** Validace odpovědi na otázku. Vrací chybovou hlášku, nebo null, pokud je vše v pořádku. */
export function validateAnswer(question: Question, selected: string[] | undefined): string | null {
  const values = selected ?? [];
  if (values.length === 0) {
    return question.maxSelections > 1
      ? 'Vyberte prosím alespoň jednu možnost.'
      : 'Vyberte prosím jednu z možností.';
  }
  if (values.length > question.maxSelections) {
    return `Můžete vybrat nejvýše ${question.maxSelections} možnosti.`;
  }
  const allowed = new Set(question.options.map((o) => o.value));
  if (!values.every((v) => allowed.has(v))) {
    return 'Vybraná možnost není platná.';
  }
  return null;
}
