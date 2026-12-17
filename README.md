# Parfémový poradce – ESSENS

Interaktivní komponenta, která zákazníkovi pomůže vybrat parfém podle jeho preferencí.
Postaveno na **React 19 + TypeScript + Vite + MUI**.

## Spuštění

```bash
npm install
npm run dev       # vývojový server (http://localhost:5173)
npm test          # unit + komponentové testy (Vitest + Testing Library)
npm run build     # produkční build do /dist (relativní cesty, lze nasadit do podsložky)
npm run lint      # oxlint
npm run images    # znovu vygeneruje ilustrační obrázky produktů
```

## Jak to funguje

1. **Úvodní obrazovka** s představením poradce a tlačítkem „Začít výběr“.
2. **4 kroky výběru:** pro koho, typ vůně (1–2 možnosti), příležitost a intenzita.
3. **Výsledky:** 1–3 doporučené parfémy (fotografie, název, vonné tóny, popis, cena, procento shody
   a důvody doporučení). Po rozbalení „Více o vůni“ se zobrazí vonná pyramida, intenzita, výdrž a roční období.
   Tlačítko **„Mám zájem“** otevře e-shop ESSENS v novém okně. Odpovědi lze upravit nebo začít znovu.

### Responzivita

| Zařízení | Rozložení |
|---|---|
| Mobil (< 600 px) | Volby v jednom sloupci, navigace Zpět/Další přichycená u spodního okraje, náhledy flakonů nad textem |
| Tablet (600–900 px) | Volby ve dvou sloupcích, karty výsledků vodorovně (fotka vlevo, informace vpravo) |
| Desktop (> 900 px) | Úvod ve dvou sloupcích, výsledky vedle sebe |

### Logika doporučení (`src/lib/recommend.ts`)

- Pohlaví funguje jako **filtr**. Unisex vůně se nabízí všem a volba „Nezáleží“ nefiltruje nic.
- Každá shoda přidá body: typ vůně **3** (za každý zvolený typ), příležitost **2**, intenzita **2**
  (sousední intenzita **1**) a přesná shoda pohlaví **1**.
- Z bodů se počítá procento shody. Zobrazí se nejvýše 3 produkty se shodou alespoň 50 %.
  Když takový produkt neexistuje, zobrazí se aspoň ten nejbližší. Uživatel tak nikdy neskončí s prázdným výsledkem.
- Při stejné shodě má přednost vůně bez dalších, nezvolených vonných rodin, potom ta levnější.

## Struktura

```
src/
  components/PerfumeAdvisor/
    PerfumeAdvisor.tsx   hlavní komponenta: přepíná obrazovky, řídí fokus a animace
    useAdvisor.ts        stav průvodce (useReducer): krok, odpovědi, navigace
    IntroScreen.tsx      úvodní obrazovka
    QuestionStep.tsx     obecný krok s otázkou: radio i checkbox, validace, Zpět/Další
    OptionCard.tsx       volba ve formě karty (s nativním inputem uvnitř)
    StepProgress.tsx     ukazatel postupu
    ResultsScreen.tsx    výsledky a akce
    ProductCard.tsx      karta produktu (použitelná i mimo poradce)
  data/
    products.json        katalog produktů (lokální JSON)
    questions.ts         definice otázek a možností
  lib/
    recommend.ts         doporučovací algoritmus a validace odpovědí
    validateProducts.ts  runtime validace dat z JSONu
    format.ts            formátování ceny (cs-CZ, Kč)
  theme.ts               MUI theme ve stylu ESSENS
```

### Znovupoužitelnost

`PerfumeAdvisor` nemá data napevno. Dostává je přes props, takže ho lze vložit na libovolnou stránku webu:

```tsx
<PerfumeAdvisor
  products={products}            // pole produktů
  questions={questions}          // vlastní otázky / pořadí kroků
  maxResults={3}
  onProductSelect={(p) => addToCart(p)} // volitelné – bez něj se tlačítko nezobrazí
/>
```

`ProductCard`, `OptionCard` i `StepProgress` jsou samostatné a lze je použít i jinde (výpis produktů, jiné kvízy).
Novou otázku stačí přidat do `questions.ts` a doplnit odpovídající bodování do `recommend.ts`.

## Přístupnost

- Volby jsou nativní `<input type="radio|checkbox">` ve `<fieldset>` s `<legend>`, takže fungují šipky, Tab a mezerník.
- Viditelný fokus (zlatý outline) u všech ovládacích prvků.
- Po přechodu na další krok se fokus přesune na nadpis, který čtečka obrazovky hned přečte.
- Chybové hlášky jsou v `role="alert"` a s volbami propojené přes `aria-describedby` / `aria-invalid`.
- Ukazatel postupu má textový popis („Krok 2 z 4“), obrázky mají `alt` a stránka obsahuje odkaz „Přeskočit na obsah“.
- Respektuje `prefers-reduced-motion` (vypne animace).

## Validace

- **Vstup uživatele:** bez odpovědi nejde pokračovat. U typu vůně lze vybrat nejvýše 2 možnosti a neznámé hodnoty se odmítnou.
- **Data:** `validateProducts` ověří každý záznam v JSONu (typy, povolené hodnoty, cena, vonná pyramida,
  duplicitní `id` a odkaz, který musí být `http(s)`, takže v datech neprojde např. `javascript:` URL).
  Neplatný záznam se přeskočí s varováním v konzoli a aplikace kvůli němu nespadne.

## Poznámky

- Produkty, ceny a obrázky jsou **ilustrační**. Obrázky jsou vygenerované SVG (`scripts/generate-images.mjs`)
  a každý parfém má vlastní tvar flakonu, uzávěr a barvu. Skutečné fotografie stačí uložit do `public/images`
  a upravit pole `image` v `products.json`.
- Projekt nemá backend a nákup neprobíhá. Pole `url` u produktů zatím vede na kategorii parfémů na essens.cz.
  S reálným katalogem stačí vyplnit odkazy na konkrétní produkty.
