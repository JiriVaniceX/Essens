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

  it('nespadne, když data nejsou pole', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(validateProducts({})).toEqual([]);
    warn.mockRestore();
  });
});
