import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import EditIcon from '@mui/icons-material/EditOutlined';
import ReplayIcon from '@mui/icons-material/Replay';
import type { Ref } from 'react';
import type { Product, Recommendation } from '../../types';
import { ProductCard } from './ProductCard';

export interface ResultsScreenProps {
  recommendations: Recommendation[];
  /** Shrnutí odpovědí uživatele, např. ["Pro ženy", "Květinová", …] */
  summary: string[];
  onRestart: () => void;
  onEdit: () => void;
  onProductSelect?: (product: Product) => void;
  headingRef?: Ref<HTMLHeadingElement>;
}

export function ResultsScreen({ recommendations, summary, onRestart, onEdit, onProductSelect, headingRef }: ResultsScreenProps) {
  const count = recommendations.length;
  const heading =
    count === 0 ? 'Bohužel jsme nic nenašli' : count === 1 ? 'Doporučujeme vám tuto vůni' : 'Doporučujeme vám tyto vůně';

  return (
    <Box>
      <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 5 } }}>
        <Typography variant="overline" component="p" sx={{ color: 'secondary.dark' }}>
          Váš výsledek
        </Typography>
        <Typography variant="h2" ref={headingRef} tabIndex={-1} sx={{ outline: 'none', mt: 1, mb: 1.5 }}>
          {heading}
        </Typography>
        {summary.length > 0 && (
          <Typography sx={{ color: 'text.secondary' }}>
            Podle vašich odpovědí: <strong>{summary.join(' · ')}</strong>
          </Typography>
        )}
      </Box>

      {count === 0 ? (
        <Typography sx={{ textAlign: 'center', color: 'text.secondary', mb: 4 }}>
          Zkuste prosím upravit své odpovědi, například zvolit jiný typ vůně.
        </Typography>
      ) : (
        <Box
          component="ul"
          aria-label="Doporučené parfémy"
          sx={{
            listStyle: 'none',
            p: 0,
            m: 0,
            mx: 'auto',
            display: 'grid',
            gap: { xs: 2, md: 3 },
            // mobil a tablet: jeden sloupec (na tabletu jsou karty vodorovné), desktop: vedle sebe
            gridTemplateColumns: { xs: '1fr', md: `repeat(${count}, minmax(0, 1fr))` },
            maxWidth: { sm: 760, md: count === 1 ? 400 : count === 2 ? 820 : 'none' },
          }}
        >
          {recommendations.map((r, i) => (
            <Box component="li" key={r.product.id}>
              <ProductCard
                product={r.product}
                match={r.match}
                reasons={r.reasons}
                highlighted={i === 0 && count > 1}
                onSelect={onProductSelect}
              />
            </Box>
          ))}
        </Box>
      )}

      <Box
        sx={{
          mt: { xs: 4, md: 5 },
          display: 'flex',
          flexDirection: { xs: 'column-reverse', sm: 'row' },
          justifyContent: 'center',
          gap: 1.5,
        }}
      >
        <Button variant="outlined" startIcon={<EditIcon />} onClick={onEdit}>
          Upravit odpovědi
        </Button>
        <Button variant="contained" startIcon={<ReplayIcon />} onClick={onRestart}>
          Začít znovu
        </Button>
      </Box>
    </Box>
  );
}
