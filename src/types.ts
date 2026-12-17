export type Gender = 'female' | 'male' | 'unisex';
export type ScentFamily = 'floral' | 'fruity' | 'oriental' | 'woody' | 'fresh';
export type Occasion = 'everyday' | 'work' | 'evening' | 'sport';
export type Intensity = 'light' | 'medium' | 'strong';

export interface Product {
  id: string;
  name: string;
  gender: Gender;
  families: ScentFamily[];
  occasions: Occasion[];
  intensity: Intensity;
  description: string;
  notes: string[];
  price: number;
  volumeMl: number;
  image: string;
}

/** Klíč otázky = vlastnost, podle které se produkty hodnotí. */
export type QuestionId = 'gender' | 'families' | 'occasion' | 'intensity';

export interface QuestionOption {
  value: string;
  label: string;
  description?: string;
  /** Emoji nebo krátký symbol zobrazený u volby (dekorativní). */
  icon?: string;
}

export interface Question {
  id: QuestionId;
  title: string;
  subtitle?: string;
  options: QuestionOption[];
  /** Kolik voleb lze vybrat najednou. 1 = jednoduchý výběr (radio). */
  maxSelections: number;
}

export type Answers = Partial<Record<QuestionId, string[]>>;

export interface Recommendation {
  product: Product;
  /** Shoda s odpověďmi v procentech (0–100). */
  match: number;
  /** Lidsky čitelné důvody, proč je produkt doporučen. */
  reasons: string[];
}
