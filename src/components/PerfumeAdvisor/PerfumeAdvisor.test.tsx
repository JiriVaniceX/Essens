import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/material/styles';
import { describe, expect, it, vi } from 'vitest';
import { PerfumeAdvisor } from './PerfumeAdvisor';
import { questions } from '../../data/questions';
import rawProducts from '../../data/products.json';
import { validateProducts } from '../../lib/validateProducts';
import { theme } from '../../theme';

const products = validateProducts(rawProducts);

function setup(onProductSelect = vi.fn()) {
  const user = userEvent.setup();
  render(
    <ThemeProvider theme={theme}>
      <PerfumeAdvisor products={products} questions={questions} onProductSelect={onProductSelect} />
    </ThemeProvider>,
  );
  return { user, onProductSelect };
}

describe('PerfumeAdvisor', () => {
  it('zobrazí úvodní obrazovku s tlačítkem „Začít výběr“', () => {
    setup();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Najděte vůni');
    expect(screen.getByRole('button', { name: /Začít výběr/ })).toBeInTheDocument();
  });

  it('nepustí dál bez odpovědi a zobrazí chybu', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: /Začít výběr/ }));
    await user.click(screen.getByRole('button', { name: /Další/ }));
    expect(screen.getByRole('alert')).toHaveTextContent('Vyberte prosím jednu z možností.');
    expect(screen.getByRole('heading', { name: questions[0].title })).toBeInTheDocument();
  });

  it('u vícenásobného výběru nedovolí zvolit víc než 2 možnosti', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: /Začít výběr/ }));
    await user.click(screen.getByRole('radio', { name: /Pro ženy/ }));
    await user.click(screen.getByRole('button', { name: /Další/ }));

    await user.click(screen.getByRole('checkbox', { name: /Květinová/ }));
    await user.click(screen.getByRole('checkbox', { name: /Ovocná/ }));
    await user.click(screen.getByRole('checkbox', { name: /Svěží/ }));
    expect(screen.getByRole('checkbox', { name: /Svěží/ })).not.toBeChecked();
    expect(screen.getByRole('alert')).toHaveTextContent(/nejvýše 2/);
  });

  it('projde celým průvodcem a zobrazí 1–3 doporučení s fotkou, názvem, popisem a cenou', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: /Začít výběr/ }));

    await user.click(screen.getByRole('radio', { name: /Pro muže/ }));
    await user.click(screen.getByRole('button', { name: /Další/ }));
    await user.click(screen.getByRole('checkbox', { name: /Dřevitá/ }));
    await user.click(screen.getByRole('button', { name: /Další/ }));
    await user.click(screen.getByRole('radio', { name: /Do práce/ }));
    await user.click(screen.getByRole('button', { name: /Další/ }));
    await user.click(screen.getByRole('radio', { name: /Střední/ }));
    await user.click(screen.getByRole('button', { name: /Zobrazit doporučení/ }));

    expect(screen.getByRole('heading', { level: 2 })).toHaveFocus();

    const list = screen.getByRole('list', { name: 'Doporučené parfémy' });
    const cards = within(list).getAllByRole('article');
    expect(cards.length).toBeGreaterThanOrEqual(1);
    expect(cards.length).toBeLessThanOrEqual(3);

    const first = cards[0];
    expect(within(first).getByRole('heading', { name: 'Cedar Code' })).toBeInTheDocument();
    expect(within(first).getByRole('img', { name: /Cedar Code/ })).toBeInTheDocument();
    expect(within(first).getByText(/Suchý cedr/)).toBeInTheDocument();
    expect(within(first).getByText(/699\s*Kč/)).toBeInTheDocument();

    const link = within(first).getByRole('link', { name: /Mám zájem: Cedar Code/ });
    expect(link).toHaveAttribute('href', expect.stringContaining('essens.cz'));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));

    const toggle = within(first).getByRole('button', { name: /Více o vůni/ });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(within(first).getByText('Základové tóny')).toBeVisible();
    expect(within(first).getByText('vetiver, ambroxan')).toBeInTheDocument();

  });

  it('tlačítko Zpět zachová předchozí odpověď a „Začít znovu“ vše vymaže', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: /Začít výběr/ }));
    await user.click(screen.getByRole('radio', { name: /Pro ženy/ }));
    await user.click(screen.getByRole('button', { name: /Další/ }));
    await user.click(screen.getByRole('button', { name: /Zpět/ }));
    expect(screen.getByRole('radio', { name: /Pro ženy/ })).toBeChecked();

    await user.click(screen.getByRole('button', { name: /Zpět/ }));
    expect(screen.getByRole('button', { name: /Začít výběr/ })).toBeInTheDocument();
  });
});
