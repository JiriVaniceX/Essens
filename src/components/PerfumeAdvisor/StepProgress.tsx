import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

export interface StepProgressProps {
  /** Aktuální krok, číslováno od 1. */
  current: number;
  total: number;
}

export function StepProgress({ current, total }: StepProgressProps) {
  const label = `Krok ${current} z ${total}`;
  return (
    <Box sx={{ mb: { xs: 3, md: 4 } }}>
      <Typography variant="overline" component="p" sx={{ color: 'secondary.dark', mb: 1 }}>
        {label}
      </Typography>
      <LinearProgress variant="determinate" value={(current / total) * 100} aria-label={label} />
    </Box>
  );
}
