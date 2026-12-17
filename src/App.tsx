import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { PerfumeAdvisor } from './components/PerfumeAdvisor';
import { questions } from './data/questions';
import rawProducts from './data/products.json';
import { validateProducts } from './lib/validateProducts';
import type { Product } from './types';

// Data z JSONu validujeme jednou při načtení modulu.
const products = validateProducts(rawProducts);

export default function App() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'absolute',
          left: 8,
          top: -48,
          zIndex: 10,
          p: 1.5,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          '&:focus': { top: 8 },
        }}
      >
        Přeskočit na obsah
      </Box>

      <Box component="header" sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container sx={{ py: 2.5, display: 'flex', justifyContent: 'center' }}>
          <Typography
            component="p"
            sx={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '1.6rem', letterSpacing: '0.35em', pl: '0.35em' }}
          >
            ESSENS
          </Typography>
        </Container>
      </Box>

      <Container component="main" id="main" maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 4, md: 8 } }}>
        <PerfumeAdvisor products={products} questions={questions} onProductSelect={setSelected} />
      </Container>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Ukázková komponenta – produkty a ceny jsou ilustrační.
        </Typography>
      </Box>

      <Snackbar
        open={selected !== null}
        autoHideDuration={4000}
        onClose={() => setSelected(null)}
        message={selected ? `${selected.name} – v této ukázce nákup neprobíhá.` : ''}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
}
