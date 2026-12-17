import type { Question } from '../types';

/**
 * Definice kroků poradce. Pořadí v poli = pořadí kroků.
 * Přidání nebo úprava otázky nevyžaduje zásah do komponent.
 */
export const questions: Question[] = [
  {
    id: 'gender',
    title: 'Pro koho vůni hledáte?',
    subtitle: 'Vyberte jednu možnost.',
    maxSelections: 1,
    options: [
      { value: 'female', label: 'Pro ženy', icon: '♀' },
      { value: 'male', label: 'Pro muže', icon: '♂' },
      { value: 'unisex', label: 'Nezáleží', description: 'Ukážeme dámské, pánské i unisex vůně', icon: '⚥' },
    ],
  },
  {
    id: 'families',
    title: 'Jaký typ vůně máte rádi?',
    subtitle: 'Vyberte jednu nebo dvě možnosti.',
    maxSelections: 2,
    options: [
      { value: 'floral', label: 'Květinová', description: 'Růže, jasmín, pivoňka', icon: '🌸' },
      { value: 'fruity', label: 'Ovocná', description: 'Broskev, hruška, lesní plody', icon: '🍑' },
      { value: 'fresh', label: 'Svěží', description: 'Citrusy, moře, zelené tóny', icon: '🍋' },
      { value: 'woody', label: 'Dřevitá', description: 'Cedr, santal, vetiver', icon: '🌲' },
      { value: 'oriental', label: 'Orientální', description: 'Vanilka, ambra, koření', icon: '✨' },
    ],
  },
  {
    id: 'occasion',
    title: 'Při jaké příležitosti ji budete nosit?',
    subtitle: 'Vyberte jednu možnost.',
    maxSelections: 1,
    options: [
      { value: 'everyday', label: 'Každý den', description: 'Nenápadná vůně na běžné dny', icon: '☀️' },
      { value: 'work', label: 'Do práce', description: 'Elegantní a profesionální', icon: '💼' },
      { value: 'evening', label: 'Večer a rande', description: 'Svůdná a výrazná', icon: '🌙' },
      { value: 'sport', label: 'Sport a volný čas', description: 'Lehká a osvěžující', icon: '🏃' },
    ],
  },
  {
    id: 'intensity',
    title: 'Jak výraznou vůni preferujete?',
    subtitle: 'Vyberte jednu možnost.',
    maxSelections: 1,
    options: [
      { value: 'light', label: 'Jemná', description: 'Drží blízko pleti', icon: '○' },
      { value: 'medium', label: 'Střední', description: 'Vyvážená stopa', icon: '◐' },
      { value: 'strong', label: 'Výrazná', description: 'Dlouhotrvající, je cítit kolem vás', icon: '●' },
    ],
  },
];
