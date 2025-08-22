import {RouteProp, useRoute} from '@react-navigation/native';
import {UseMutateFunction, useMutation, useQuery} from '@tanstack/react-query';
import React, {createContext, ReactNode, useEffect, useState} from 'react';
import {RootStackParamList} from '../../../../../type';
import {QUESTION_TYPE} from '../../../../constants/constans';
import courseServices from '../../../../services/courseServices';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../store';

type StartQuizMutate = UseMutateFunction<
  {success: boolean; started_time: number; activity_id: number},
  Error,
  {quiz_id: number; user_id: number},
  unknown
>;

interface QuizContextData {
  quiz: QuizType;
  isFetchingQuiz: boolean;
  questions: QuestionType[];
  questionSelected?: QuestionType;
  isStartQuiz: boolean;
  startQuizData: StartQuizType;
  resultQuiz?: QuizResponse;
  showCompleteModal: boolean;
  submitModal: boolean;
  toggleFlag: (id: number) => void;
  selectQuestion: (id: number) => void;
  handleChangeEssayAnswer: (questionId: number, text: string) => void;
  handleSelectOption: (questionId: number, selectedOptionIndex: number) => void;
  onPrev: () => void;
  onNext: () => void;
  handleReset: () => void;
  startQuiz: StartQuizMutate;
  submitQuiz: UseMutateFunction<QuizResponse, Error, QuizRequest, unknown>;
  isSubmitting: boolean;
  setResultQuiz: React.Dispatch<React.SetStateAction<QuizResponse | undefined>>;
  setShowCompleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleSubmitQuiz: () => void;
  setSubmitModal: React.Dispatch<React.SetStateAction<boolean>>;
  isReviewAnswers: boolean;
  setIsReviewAnswers: React.Dispatch<React.SetStateAction<boolean>>;
}

export const QuizContext = createContext<QuizContextData>(
  {} as QuizContextData,
);

type QuizRouteProp = RouteProp<RootStackParamList, 'Quiz'>;

let startQuizData: StartQuizType;
let initQuestionData: QuestionType[];
let initSelectedQuestion: number;

export const QuizProvider = ({children}: {children: ReactNode}) => {
  const user = useSelector((state: RootState) => state.user);
  const route = useRoute<QuizRouteProp>();
  const {quiz_id} = route.params;
  const [questions, setQuestions] = useState<QuestionType[]>([]);
  const [selectedQuestionId, setSelectedQuestionId] = useState<number | null>(
    null,
  );
  const [resultQuiz, setResultQuiz] = useState<QuizResponse>();
  const [showCompleteModal, setShowCompleteModal] = useState<boolean>(false);
  const [submitModal, setSubmitModal] = useState(false);
  const [isReviewAnswers, setIsReviewAnswers] = useState(false);

  const {data} = useQuery({
    queryKey: ['courseServices.getQuestions', quiz_id],
    queryFn: () => courseServices.getQuestions({quiz_id}),
  });

  const {data: quizData, isFetching: isFetchingQuiz} = useQuery({
    queryKey: ['courseServices.getQuizDetail', quiz_id],
    queryFn: () => courseServices.getQuizDetail({quiz_id}),
  });

  const {mutate: startQuiz, isPending: isStartQuiz} = useMutation({
    mutationFn: (body: {quiz_id: number; user_id: number}) =>
      courseServices.startQuiz(body),
    onSuccess: res => {
      startQuizData = {activity_id: res.data.activity_id};
    },
  });

  const {mutate: submitQuiz, isPending: isSubmitting} = useMutation({
    mutationFn: (body: QuizRequest) => {
      return courseServices.submitQuiz(body);
    },
    onSuccess: (res: QuizResponse) => {
      setResultQuiz(res);
      setShowCompleteModal(true);
    },
  });

  const quiz: QuizType = {
    id: quizData?.id,
    title: quizData?.title.rendered,
    content: quizData?.content.rendered,
    materials: quizData?.quiz_materials,
    postSetting: {
      quiz_time_limit_enabled: quizData?.post_settings?.quiz_time_limit_enabled,
      timeLimit: quizData?.post_settings?.timeLimit,
      quizModus_single_feedback:
        quizData?.post_settings?.quizModus_single_feedback,
    },
  };

  useEffect(() => {
    if (data) {
      const listQuestions = data.map((q, idx) => ({
        index: idx + 1,
        id: q.id,
        question: q.content.rendered,
        options: q.answers.map((e: any) => ({
          text: e._answer,
          isCorrect: e._correct,
        })),
        correctAnswer: q.answers.find((e: any) => e._correct)?._answer,
        isAnswer: false,
        isFlag: false,
        essayAnswer: '',
        answer: Array(q.answers.length).fill(0),
        type: q.question_type,
        correctMessage: q.correct_message.rendered,
        incorrectMessage: q.incorrect_message.rendered,
      }));
      initQuestionData = listQuestions;
      initSelectedQuestion = listQuestions[0]?.id;
      setQuestions(listQuestions);
      setSelectedQuestionId(listQuestions[0]?.id || null);
    }
  }, [data]);

  const toggleFlag = (id: number) => {
    setQuestions(prev =>
      prev.map(q => (q.id === id ? {...q, isFlag: !q.isFlag} : q)),
    );
  };

  const handleSelectOption = (
    questionId: number,
    selectedOptionIndex: number,
  ) => {
    if (!questionSelected) return;

    setQuestions(prevQuestions =>
      prevQuestions.map(question =>
        question.id === questionId
          ? {
              ...question,
              answer:
                question.type === QUESTION_TYPE.SINGLE
                  ? question.answer.map((_, index) =>
                      index === selectedOptionIndex ? 1 : 0,
                    )
                  : question.answer.map((answer, index) =>
                      index === selectedOptionIndex
                        ? answer === 1
                          ? 0
                          : 1
                        : answer,
                    ),
              isAnswer:
                question.type === QUESTION_TYPE.SINGLE
                  ? true
                  : question.answer
                      .map((answer, index) =>
                        index === selectedOptionIndex
                          ? answer === 1
                            ? 0
                            : 1
                          : answer,
                      )
                      .some(value => value === 1),
            }
          : question,
      ),
    );
  };

  const handleChangeEssayAnswer = (questionId: number, text: string) => {
    setQuestions(prevQuestions =>
      prevQuestions.map(question =>
        question.id === questionId
          ? {...question, essayAnswer: text, isAnswer: text.trim().length > 0}
          : question,
      ),
    );
  };

  const handleReset = () => {
    setQuestions(initQuestionData);
    setSelectedQuestionId(initSelectedQuestion);
  };

  const handleSubmitQuiz = () => {
    const body: QuizRequest = {
      quiz_id: quiz.id,
      user_id: user.user_id,
      activity_id: startQuizData.activity_id,
      results: questions.map((q: QuestionType) => {
        const selectAnswer = q.answer
          .map((value, index) => (value === 1 ? index : -1))
          .filter(index => index !== -1);
        return {
          question_id: q.id,
          answer: q.type === QUESTION_TYPE.ESSAY ? q.essayAnswer : selectAnswer,
        };
      }),
    };
    submitQuiz(body);
  };

  const onPrev = () => {
    setSelectedQuestionId(prev => {
      const currentIndex = questions.findIndex(q => q.id === prev);
      if (currentIndex > 0) {
        return questions[currentIndex - 1].id;
      }
      return prev;
    });
  };

  const onNext = () => {
    setSelectedQuestionId(prev => {
      const currentIndex = questions.findIndex(q => q.id === prev);
      if (currentIndex < questions.length - 1) {
        return questions[currentIndex + 1].id;
      }
      return prev;
    });
  };

  const selectQuestion = (id: number) => {
    setSelectedQuestionId(id);
  };

  const questionSelected =
    questions.find(q => q.id === selectedQuestionId) || undefined;

  return (
    <QuizContext.Provider
      value={{
        quiz,
        isFetchingQuiz,
        questions,
        questionSelected,
        isStartQuiz,
        isSubmitting,
        resultQuiz,
        submitModal,
        handleReset,
        setResultQuiz,
        toggleFlag,
        selectQuestion,
        handleChangeEssayAnswer,
        handleSelectOption,
        onPrev,
        onNext,
        startQuiz,
        submitQuiz,
        startQuizData,
        showCompleteModal,
        setShowCompleteModal,
        handleSubmitQuiz,
        setSubmitModal,
        isReviewAnswers,
        setIsReviewAnswers,
      }}>
      {children}
    </QuizContext.Provider>
  );
};
