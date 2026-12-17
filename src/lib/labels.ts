import type { Intensity, Season } from '../types';

export const SEASON_LABELS: Record<Season, string> = {
  spring: 'jaro',
  summer: 'léto',
  autumn: 'podzim',
  winter: 'zima',
};

export const INTENSITY_LABELS: Record<Intensity, string> = {
  light: 'jemná',
  medium: 'střední',
  strong: 'výrazná',
};

export const formatSeasons = (seasons: Season[]) =>
  seasons.length === 4 ? 'celoročně' : seasons.map((s) => SEASON_LABELS[s]).join(', ');
