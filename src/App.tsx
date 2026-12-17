import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { PerfumeAdvisor } from './components/PerfumeAdvisor';
import { questions } from './data/questions';
import rawProducts from './data/products.json';
import { validateProducts } from './lib/validateProducts';

// Data z JSONu validujeme jednou při načtení modulu.
const products = validateProducts(rawProducts);

export default function App() {
  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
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
        <Container sx={{ py: { xs: 2, md: 2.5 }, display: 'flex', justifyContent: 'center' }}>
          <Typography
            component="p"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: { xs: '1.3rem', md: '1.6rem' },
              letterSpacing: '0.35em',
              pl: '0.35em',
            }}
          >
            ESSENS
          </Typography>
        </Container>
      </Box>

      <Container component="main" id="main" maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 3, sm: 5, md: 8 } }}>
        <PerfumeAdvisor products={products} questions={questions} />
      </Container>

      <Box component="footer" sx={{ py: 3, px: 2, textAlign: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Ukázková komponenta – produkty a ceny jsou ilustrační.
        </Typography>
      </Box>
    </Box>
  );
}
