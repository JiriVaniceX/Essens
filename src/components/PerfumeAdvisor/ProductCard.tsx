import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useId, useState } from 'react';
import type { Product } from '../../types';
import { formatPrice } from '../../lib/format';
import { INTENSITY_LABELS, formatSeasons } from '../../lib/labels';

export interface ProductCardProps {
  product: Product;
  /** Shoda v procentech – pokud není zadána, nezobrazí se. */
  match?: number;
  reasons?: string[];
  highlighted?: boolean;
  /**
   * Zavolá se po kliknutí na tlačítko akce (např. pro analytiku nebo košík).
   * Má-li produkt `url`, tlačítko je zároveň odkazem do e-shopu.
   */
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
  const detailsId = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { pyramid } = product;

  const details: [string, string][] = [
    ['Hlavové tóny', pyramid.top.join(', ')],
    ['Srdcové tóny', pyramid.heart.join(', ')],
    ['Základové tóny', pyramid.base.join(', ')],
    ['Intenzita', INTENSITY_LABELS[product.intensity]],
    ['Výdrž', product.longevity],
    ['Roční období', formatSeasons(product.seasons)],
  ];

  const hasAction = Boolean(product.url || onSelect);
  const linkProps = product.url
    ? {
        component: 'a' as const,
        href: product.url,
        target: '_blank',
        rel: 'noopener noreferrer',
        endIcon: <OpenInNewIcon fontSize="small" aria-hidden="true" />,
        'aria-label': `${actionLabel}: ${product.name} (otevře e-shop ESSENS v novém okně)`,
      }
    : { 'aria-label': `${actionLabel}: ${product.name}` };

  return (
    <Card
      component="article"
      aria-labelledby={titleId}
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        // mobil: pod sebou · tablet: obrázek vlevo, text vpravo · desktop: pod sebou ve sloupcích
        flexDirection: { xs: 'column', sm: 'row', md: 'column' },
        borderColor: highlighted ? 'secondary.main' : 'divider',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          flexShrink: 0,
          width: { xs: '100%', sm: '40%', md: '100%' },
          aspectRatio: { xs: '4 / 3', sm: 'auto', md: '1 / 1' },
          minHeight: { sm: 280, md: 0 },
          bgcolor: '#f6f1ea',
        }}
      >
        <Box
          component="img"
          src={product.image}
          alt={`Flakon parfému ${product.name}`}
          loading="lazy"
          width={400}
          height={400}
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {highlighted && (
          <Chip
            label="Nejlepší shoda"
            size="small"
            color="secondary"
            sx={{ position: 'absolute', top: 12, left: 12, borderRadius: 1, fontWeight: 600, letterSpacing: '0.05em' }}
          />
        )}
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          p: { xs: 2.5, md: 3 },
          '&:last-child': { pb: { xs: 2.5, md: 3 } },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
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
          {[pyramid.top[0], pyramid.heart[0], pyramid.base[0]].join(' · ')}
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

        <Box>
          <Button
            variant="text"
            size="small"
            onClick={() => setDetailsOpen((o) => !o)}
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            endIcon={
              <ExpandMoreIcon
                sx={{
                  transform: detailsOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform .2s',
                  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                }}
              />
            }
            sx={{ minHeight: 36, px: 0, letterSpacing: '0.08em', color: 'secondary.dark' }}
          >
            {detailsOpen ? 'Méně informací' : 'Více o vůni'}
          </Button>
          <Collapse in={detailsOpen} id={detailsId}>
            <Box
              component="dl"
              sx={{
                m: 0,
                mt: 1,
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                columnGap: 2,
                rowGap: 0.75,
                fontSize: '0.875rem',
                '& dt': { color: 'text.secondary', fontWeight: 500 },
                '& dd': { m: 0 },
              }}
            >
              {details.map(([term, value]) => (
                <Box key={term} sx={{ display: 'contents' }}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </Box>
              ))}
            </Box>
          </Collapse>
        </Box>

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
          {hasAction && (
            <Button
              variant={highlighted ? 'contained' : 'outlined'}
              onClick={() => onSelect?.(product)}
              sx={{ minHeight: 44, px: 2.5 }}
              {...linkProps}
            >
              {actionLabel}
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
