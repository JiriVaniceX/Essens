import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useId } from 'react';
import type { Product } from '../../types';
import { formatPrice } from '../../lib/format';

export interface ProductCardProps {
  product: Product;
  /** Shoda v procentech – pokud není zadána, nezobrazí se. */
  match?: number;
  reasons?: string[];
  highlighted?: boolean;
  /** Akce tlačítka. Bez ní se tlačítko nezobrazí (karta je čistě informativní). */
  onSelect?: (product: Product) => void;
  actionLabel?: string;
}

export function ProductCard({
  product,
  match,
  reasons = [],
  highlighted = false,
  onSelect,
  actionLabel = 'Mám zájem',
}: ProductCardProps) {
  const titleId = useId();

  return (
    <Card
      component="article"
      aria-labelledby={titleId}
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderColor: highlighted ? 'secondary.main' : 'divider',
      }}
    >
      {highlighted && (
        <Chip
          label="Nejlepší shoda"
          size="small"
          color="secondary"
          sx={{ position: 'absolute', top: 12, left: 12, borderRadius: 1, fontWeight: 600, letterSpacing: '0.05em' }}
        />
      )}
      <CardMedia
        component="img"
        image={product.image}
        alt={`Flakon parfému ${product.name}`}
        loading="lazy"
        width={400}
        height={400}
        sx={{ aspectRatio: { xs: '4 / 3', sm: '1 / 1' }, objectFit: 'cover', bgcolor: '#f6f1ea' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5, p: { xs: 2.5, md: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="h3" id={titleId}>
            {product.name}
          </Typography>
          {match !== undefined && (
            <Typography variant="body2" sx={{ color: 'secondary.dark', fontWeight: 600, whiteSpace: 'nowrap' }}>
              {match}&nbsp;% shoda
            </Typography>
          )}
        </Box>

        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
          {product.notes.join(' · ')}
        </Typography>

        <Typography variant="body2">{product.description}</Typography>

        {reasons.length > 0 && (
          <Box>
            <Typography variant="caption" component="h4" sx={{ color: 'text.secondary', fontWeight: 600, mb: 0.5 }}>
              Odpovídá vašemu výběru:
            </Typography>
            <Stack component="ul" direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, listStyle: 'none', p: 0, m: 0 }}>
              {reasons.map((reason) => (
                <Chip
                  key={reason}
                  component="li"
                  label={reason}
                  size="small"
                  variant="outlined"
                  sx={{ borderRadius: 1, borderColor: 'divider' }}
                />
              ))}
            </Stack>
          </Box>
        )}

        <Box
          sx={{
            mt: 'auto',
            pt: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography sx={{ fontSize: '1.25rem', fontWeight: 700 }}>{formatPrice(product.price)}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {product.volumeMl} ml
            </Typography>
          </Box>
          {onSelect && (
            <Button
              variant={highlighted ? 'contained' : 'outlined'}
              onClick={() => onSelect(product)}
              aria-label={`${actionLabel}: ${product.name}`}
              sx={{ minHeight: 44, px: 2.5 }}
            >
              {actionLabel}
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
