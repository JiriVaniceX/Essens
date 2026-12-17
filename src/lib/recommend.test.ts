import { describe, expect, it } from 'vitest';
import { questions } from '../data/questions';
import rawProducts from '../data/products.json';
import { recommend, validateAnswer } from './recommend';
import { validateProducts } from './validateProducts';
import type { Answers, Product } from '../types';

const products = validateProducts(rawProducts);

describe('recommend', () => {
  it('vrací 1 až 3 produkty', () => {
    const answers: Answers = { gender: ['female'], families: ['floral'], occasion: ['work'], intensity: ['light'] };
    const result = recommend(products, answers, questions);
    expect(result.length).toBeGreaterThanOrEqual(1);
    expect(result.length).toBeLessThanOrEqual(3);
  });

  it('nejlepší shoda odpovídá všem kritériím', () => {
    const answers: Answers = { gender: ['male'], families: ['woody'], occasion: ['work'], intensity: ['medium'] };
    const [best] = recommend(products, answers, questions);
    expect(best.product.id).toBe('cedar-code');
    expect(best.match).toBe(100);
  });

  it('pro muže nedoporučí dámskou vůni', () => {
    const answers: Answers = { gender: ['male'], families: ['floral'], occasion: ['evening'], intensity: ['strong'] };
    const result = recommend(products, answers, questions);
    expect(result.every((r) => r.product.gender !== 'female')).toBe(true);
  });

  it('volba „Nezáleží“ nefiltruje podle pohlaví', () => {
    const answers: Answers = { gender: ['unisex'], families: ['oriental'], occasion: ['evening'], intensity: ['strong'] };
    const genders = new Set(recommend(products, answers, questions).map((r) => r.product.gender));
    expect(genders.size).toBeGreaterThan(1);
  });

  it('výsledky jsou seřazené sestupně podle shody', () => {
    const answers: Answers = { gender: ['female'], families: ['fresh', 'fruity'], occasion: ['sport'], intensity: ['light'] };
    const matches = recommend(products, answers, questions).map((r) => r.match);
    expect(matches).toEqual([...matches].sort((a, b) => b - a));
  });

  it('vždy vrátí aspoň jeden produkt, i když shoda je nízká', () => {
    const only: Product[] = [{ ...products[0], gender: 'female', families: ['fruity'], occasions: ['sport'], intensity: 'light' }];
    const answers: Answers = { gender: ['female'], families: ['oriental'], occasion: ['evening'], intensity: ['strong'] };
    expect(recommend(only, answers, questions)).toHaveLength(1);
  });

  it('vrací prázdné pole bez produktů', () => {
    expect(recommend([], { gender: ['female'] }, questions)).toEqual([]);
  });

  it('uvádí důvody doporučení', () => {
    const answers: Answers = { gender: ['male'], families: ['woody'], occasion: ['work'], intensity: ['medium'] };
    const [best] = recommend(products, answers, questions);
    expect(best.reasons).toEqual(['Dřevitá vůně', 'Do práce', 'Střední intenzita']);
  });
});

describe('validateAnswer', () => {
  const single = questions.find((q) => q.id === 'gender')!;
  const multi = questions.find((q) => q.id === 'families')!;

  it('vyžaduje odpověď', () => {
    expect(validateAnswer(single, [])).toMatch(/Vyberte/);
    expect(validateAnswer(multi, undefined)).toMatch(/alespoň jednu/);
  });

  it('hlídá maximální počet voleb', () => {
    expect(validateAnswer(multi, ['floral', 'fresh', 'woody'])).toMatch(/nejvýše 2/);
  });

  it('odmítne neznámou hodnotu', () => {
    expect(validateAnswer(single, ['alien'])).toMatch(/není platná/);
  });

  it('přijme platnou odpověď', () => {
    expect(validateAnswer(multi, ['floral', 'fresh'])).toBeNull();
  });
});
