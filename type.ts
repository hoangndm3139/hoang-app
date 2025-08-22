export type DownloadData = {
  mediaId: string;
  otp: string;
  playbackInfo: string;
  enableAutoResume?: boolean;
};

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
  Home: undefined;
  Course: undefined;
  Login: undefined;
  WebView: {url: string; title?: string};
  CourseDetail: {id: number};
  Lesson: {title: string; lesson_id: number; course_id: number};
  Account: undefined;
  Topic: {title?: string; topic_id: number};
  Quiz: {title: string; quiz_id: number; showPopup?: boolean};
  EnrolledCourses: undefined;
  ListTopics: {lesson_id: number; course_id: number};
  ListQuizzes: {lesson_id: number; course_id: number};
  TermsAndConditions: undefined;
  PrivacyPolicy: undefined;
  Feedback: undefined;
  QuizStatistics: {title: string; quiz_id: number};
  QuizStatisticsDetail: {
    title: string;
    quiz_id: number;
    statistic_id: number;
    points_scored: number;
    points_total: number;
    answers_correct: number;
    answers_total: number;
    date: string;
  };
};

export type ErrorDescription = {
  errorCode: number;
  errorMsg: string;
  httpStatusCode: number;
};
