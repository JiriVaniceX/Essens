import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import type { ChangeEvent } from 'react';

export interface OptionCardProps {
  type: 'radio' | 'checkbox';
  name: string;
  value: string;
  label: string;
  description?: string;
  icon?: string;
  checked: boolean;
  onChange: (value: string, checked: boolean) => void;
  /** id prvku s chybovou hláškou – propojení pro čtečky obrazovky */
  describedBy?: string;
  invalid?: boolean;
}

/**
 * Jedna volba ve formě karty. Uvnitř je nativní <input>, takže funguje
 * ovládání klávesnicí (Tab, šipky u radio skupiny, mezerník) i čtečky obrazovky.
 */
export function OptionCard({
  type,
  name,
  value,
  label,
  description,
  icon,
  checked,
  onChange,
  describedBy,
  invalid,
}: OptionCardProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => onChange(value, e.target.checked);

  return (
    <Box
      component="label"
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: { xs: 1.5, sm: 2 },
        minHeight: { xs: 64, sm: 72 },
        p: { xs: 1.5, sm: 2 },
        pr: 6,
        cursor: 'pointer',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: checked ? 'secondary.main' : invalid ? 'error.main' : 'divider',
        borderRadius: 1,
        boxShadow: checked ? (t) => `inset 0 0 0 1px ${t.palette.secondary.main}` : 'none',
        transition: 'border-color .15s, box-shadow .15s, background-color .15s',
        '&:hover': { borderColor: 'secondary.main', bgcolor: checked ? 'background.paper' : '#fdfbf8' },
        '&:has(input:focus-visible)': { outline: '2px solid', outlineColor: 'secondary.main', outlineOffset: 2 },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      <Box
        component="input"
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        sx={{
          // vizuálně skryté, ale dostupné pro klávesnici a čtečky
          // pozor: v sx znamená width: 1 = 100 %, proto explicitně '1px'
          position: 'absolute',
          width: '1px',
          height: '1px',
          m: '-1px',
          p: 0,
          border: 0,
          overflow: 'hidden',
          clip: 'rect(0 0 0 0)',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap',
        }}
      />
      {icon && (
        <Box
          aria-hidden="true"
          sx={{
            flexShrink: 0,
            width: { xs: 40, sm: 44 },
            height: { xs: 40, sm: 44 },
            display: 'grid',
            placeItems: 'center',
            fontSize: { xs: 20, sm: 22 },
            borderRadius: '50%',
            bgcolor: checked ? 'secondary.light' : '#f3eee6',
            transition: 'background-color .15s',
          }}
        >
          {icon}
        </Box>
      )}
      <Box sx={{ minWidth: 0 }}>
        <Typography component="span" sx={{ display: 'block', fontWeight: 600 }}>
          {label}
        </Typography>
        {description && (
          <Typography component="span" variant="body2" sx={{ display: 'block', color: 'text.secondary' }}>
            {description}
          </Typography>
        )}
      </Box>
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          right: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 22,
          height: 22,
          display: 'grid',
          placeItems: 'center',
          borderRadius: type === 'radio' ? '50%' : '3px',
          border: '1px solid',
          borderColor: checked ? 'secondary.main' : '#c9c2b6',
          bgcolor: checked ? 'secondary.main' : 'transparent',
          color: 'secondary.contrastText',
        }}
      >
        {checked && <CheckIcon sx={{ fontSize: 16 }} />}
      </Box>
    </Box>
  );
}
