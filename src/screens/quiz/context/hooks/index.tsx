import { useContext } from 'react';
import { QuizContext } from '../provider';

export const useQuiz = () => useContext(QuizContext);
