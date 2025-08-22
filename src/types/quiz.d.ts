type QuestionType = {
  index: number;
  id: number;
  question: string;
  isAnswer: boolean;
  isFlag: boolean;
  options: {
    text: string;
    isCorrect: boolean;
  }[];
  essayAnswer: string;
  answer: number[];
  correctAnswer: string;
  type: string;
  correctMessage: string;
  incorrectMessage: string;
};

type QuizType = {
  id: number;
  title: string;
  content: string;
  materials: string;
  postSetting: {
    quiz_time_limit_enabled: string;
    timeLimit: number;
    quizModus_single_feedback: string;
  };
};

type StartQuizType = {
  activity_id: number;
};

type QuizRequest = {
  quiz_id: number;
  user_id: number;
  activity_id: number;
  results: {question_id: number; answer: number[] | string}[];
};

type QuizResponse = {
  quiz_id: number;
  user_id: number;
  activity_id: number;
  data: {
    started: number;
    completed: number;
    timespent: number;
    pass: boolean;
    has_graded: boolean;
    total_points: number;
    earned_points: number;
    earned_percentage: number;
    passing_percentage: number;
    results: any[];
  };
};
