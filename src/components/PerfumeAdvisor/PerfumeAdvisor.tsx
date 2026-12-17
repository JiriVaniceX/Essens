import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect, useMemo, useRef } from 'react';
import type { Product, Question } from '../../types';
import { recommend } from '../../lib/recommend';
import { IntroScreen } from './IntroScreen';
import { QuestionStep } from './QuestionStep';
import { ResultsScreen } from './ResultsScreen';
import { StepProgress } from './StepProgress';
import { useAdvisor } from './useAdvisor';

export interface PerfumeAdvisorProps {
  products: Product[];
  questions: Question[];
  /** Maximální počet doporučení (výchozí 3). */
  maxResults?: number;
  /** Volitelná akce u doporučeného produktu (např. přidání do košíku). */
  onProductSelect?: (product: Product) => void;
}

/**
 * Vybere náhledy pro úvod tak, aby byly co nejrozmanitější:
 * přednostně produkty s jiným určením (dámské/pánské/unisex) a jiným typem vůně.
 */
function pickDiverseImages(products: Product[], count: number): string[] {
  const picked: Product[] = [];
  const isDifferent = (p: Product) =>
    picked.every((q) => q.gender !== p.gender && q.families[0] !== p.families[0]);
  for (const p of products) if (picked.length < count && isDifferent(p)) picked.push(p);
  for (const p of products) if (picked.length < count && !picked.includes(p)) picked.push(p);
  return picked.map((p) => p.image);
}

/**
 * Interaktivní poradce výběru parfému.
 * Komponenta je nezávislá na datech – produkty i otázky dostává přes props.
 */
export function PerfumeAdvisor({ products, questions, maxResults = 3, onProductSelect }: PerfumeAdvisorProps) {
  const { state, start, answer, next, back, edit, restart } = useAdvisor(questions.length);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  // Po každé změně obrazovky přesuneme fokus na nadpis – čtečka ho přečte
  // a uživatel klávesnice pokračuje od začátku nového obsahu.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [state.stage, state.stepIndex]);

  const recommendations = useMemo(
    () => (state.stage === 'results' ? recommend(products, state.answers, questions, maxResults) : []),
    [state.stage, state.answers, products, questions, maxResults],
  );

  const summary = useMemo(
    () =>
      questions.flatMap((q) =>
        (state.answers[q.id] ?? [])
          .map((value) => q.options.find((o) => o.value === value)?.label)
          .filter((label): label is string => Boolean(label)),
      ),
    [questions, state.answers],
  );

  const previewImages = useMemo(() => pickDiverseImages(products, 3), [products]);
  const question = questions[state.stepIndex];
  const screenKey = state.stage === 'questions' ? `q-${state.stepIndex}` : state.stage;

  return (
    <Box component="section" aria-label="Parfémový poradce" sx={{ width: '100%' }}>
      {state.stage === 'questions' && <StepProgress current={state.stepIndex + 1} total={questions.length} />}

      <Fade in key={screenKey} timeout={reduceMotion ? 0 : 350}>
        <div>
          {state.stage === 'intro' && (
            <IntroScreen
              questionCount={questions.length}
              onStart={start}
              previewImages={previewImages}
              headingRef={headingRef}
            />
          )}

          {state.stage === 'questions' && question && (
            <QuestionStep
              question={question}
              selected={state.answers[question.id] ?? []}
              onChange={(values) => answer(question.id, values)}
              onNext={next}
              onBack={back}
              isLast={state.stepIndex === questions.length - 1}
              headingRef={headingRef}
            />
          )}

          {state.stage === 'results' && (
            <ResultsScreen
              recommendations={recommendations}
              summary={summary}
              onRestart={restart}
              onEdit={edit}
              onProductSelect={onProductSelect}
              headingRef={headingRef}
            />
          )}
        </div>
      </Fade>
    </Box>
  );
}
