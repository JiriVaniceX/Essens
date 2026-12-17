import { describe, expect, it, vi } from 'vitest';
import rawProducts from '../data/products.json';
import { validateProducts } from './validateProducts';

describe('validateProducts', () => {
  it('všechny produkty v products.json jsou validní', () => {
    expect(validateProducts(rawProducts)).toHaveLength(rawProducts.length);
  });

  it('vynechá neplatné a duplicitní záznamy', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const valid = rawProducts[0];
    const result = validateProducts([valid, { ...valid }, { ...valid, id: 'x', price: 'levný' }, null]);
    expect(result).toEqual([valid]);
    warn.mockRestore();
  });

  it('odmítne produkt s nebezpečným nebo neplatným odkazem', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const valid = rawProducts[0];
    const result = validateProducts([
      { ...valid, id: 'a', url: 'javascript:alert(1)' },
      { ...valid, id: 'b', url: 'neni odkaz' },
      { ...valid, id: 'c', url: undefined },
    ]);
    expect(result.map((p) => p.id)).toEqual(['c']);
    warn.mockRestore();
  });

  it('nespadne, když data nejsou pole', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(validateProducts({})).toEqual([]);
    warn.mockRestore();
  });
});
