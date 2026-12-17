import { useReducer } from 'react';
import type { Answers, QuestionId } from '../../types';

export type Stage = 'intro' | 'questions' | 'results';

export interface AdvisorState {
  stage: Stage;
  stepIndex: number;
  answers: Answers;
}

type Action =
  | { type: 'start' }
  | { type: 'answer'; questionId: QuestionId; values: string[] }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'edit' }
  | { type: 'restart' };

export const initialState: AdvisorState = { stage: 'intro', stepIndex: 0, answers: {} };

export function createReducer(totalSteps: number) {
  return function reducer(state: AdvisorState, action: Action): AdvisorState {
    switch (action.type) {
      case 'start':
        return { ...state, stage: 'questions', stepIndex: 0 };
      case 'answer':
        return { ...state, answers: { ...state.answers, [action.questionId]: action.values } };
      case 'next':
        return state.stepIndex + 1 >= totalSteps
          ? { ...state, stage: 'results' }
          : { ...state, stepIndex: state.stepIndex + 1 };
      case 'back':
        return state.stepIndex === 0 ? { ...state, stage: 'intro' } : { ...state, stepIndex: state.stepIndex - 1 };
      case 'edit':
        return { ...state, stage: 'questions', stepIndex: 0 };
      case 'restart':
        return initialState;
    }
  };
}

/** Stav průvodce: aktuální obrazovka, krok a odpovědi. */
export function useAdvisor(totalSteps: number) {
  const [state, dispatch] = useReducer(createReducer(totalSteps), initialState);
  return {
    state,
    start: () => dispatch({ type: 'start' }),
    answer: (questionId: QuestionId, values: string[]) => dispatch({ type: 'answer', questionId, values }),
    next: () => dispatch({ type: 'next' }),
    back: () => dispatch({ type: 'back' }),
    edit: () => dispatch({ type: 'edit' }),
    restart: () => dispatch({ type: 'restart' }),
  };
}
