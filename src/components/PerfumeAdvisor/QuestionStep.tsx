import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useId, useState, type FormEvent, type Ref } from 'react';
import type { Question } from '../../types';
import { validateAnswer } from '../../lib/recommend';
import { OptionCard } from './OptionCard';

export interface QuestionStepProps {
  question: Question;
  selected: string[];
  onChange: (selected: string[]) => void;
  onNext: () => void;
  onBack: () => void;
  isLast: boolean;
  headingRef?: Ref<HTMLHeadingElement>;
}

export function QuestionStep({ question, selected, onChange, onNext, onBack, isLast, headingRef }: QuestionStepProps) {
  const [error, setError] = useState<string | null>(null);
  const errorId = useId();
  const hintId = useId();
  const isMulti = question.maxSelections > 1;

  const handleOptionChange = (value: string, checked: boolean) => {
    if (!isMulti) {
      onChange([value]);
      setError(null);
      return;
    }
    if (checked && selected.length >= question.maxSelections) {
      setError(`Můžete vybrat nejvýše ${question.maxSelections} možnosti. Nejprve některou zrušte.`);
      return;
    }
    onChange(checked ? [...selected, value] : selected.filter((v) => v !== value));
    setError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateAnswer(question, selected);
    setError(validationError);
    if (!validationError) onNext();
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      <Box component="fieldset" sx={{ border: 0, p: 0, m: 0, minWidth: 0 }} aria-describedby={hintId}>
        <Box component="legend" sx={{ p: 0, mb: 1, width: '100%' }}>
          <Typography variant="h2" ref={headingRef} tabIndex={-1} sx={{ outline: 'none' }}>
            {question.title}
          </Typography>
        </Box>
        <Typography id={hintId} sx={{ color: 'text.secondary', mb: 3 }}>
          {question.subtitle}
          {isMulti && (
            <Box component="span" sx={{ ml: 1, fontWeight: 600, color: 'text.primary' }}>
              (vybráno {selected.length} z {question.maxSelections})
            </Box>
          )}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gap: 1.5,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
          }}
        >
          {question.options.map((option) => (
            <OptionCard
              key={option.value}
              type={isMulti ? 'checkbox' : 'radio'}
              name={question.id}
              value={option.value}
              label={option.label}
              description={option.description}
              icon={option.icon}
              checked={selected.includes(option.value)}
              onChange={handleOptionChange}
              describedBy={error ? errorId : undefined}
              invalid={Boolean(error) && selected.length === 0}
            />
          ))}
        </Box>
      </Box>

      {/* aria-live oblast existuje stále, aby čtečky spolehlivě oznámily novou chybu */}
      <Box id={errorId} role="alert" aria-live="assertive" sx={{ minHeight: 28, mt: 2 }}>
        {error && (
          <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 500 }}>
            {error}
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          mt: 2,
          display: 'flex',
          flexDirection: { xs: 'column-reverse', sm: 'row' },
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Button variant="outlined" color="primary" startIcon={<ArrowBackIcon />} onClick={onBack}>
          Zpět
        </Button>
        <Button type="submit" variant="contained" color="primary" endIcon={<ArrowForwardIcon />}>
          {isLast ? 'Zobrazit doporučení' : 'Další'}
        </Button>
      </Box>
    </Box>
  );
}
