import axiosInstance from '../config';

const getListCourse = ({
  page,
  per_page,
  search,
  ld_course_category,
}: {
  page: number;
  per_page: number;
  search?: string;
  ld_course_category?: string;
}): Promise<CourseDataType[]> =>
  axiosInstance.get('/wp-json/ldlms/v1/sfwd-courses', {
    params: {page, per_page, search, ld_course_category},
  });

const getEnrolledCourses = ({
  page,
  per_page,
  user_id,
  search,
  ld_course_category,
}: {
  page?: number;
  per_page?: number;
  user_id: number;
  search?: string;
  ld_course_category?: string;
}): Promise<CourseDataType[]> =>
  axiosInstance.get(`/wp-json/ldlms/v1/sfwd-courses/enrolled/${user_id}`, {
    params: {page, per_page, search, ld_course_category},
  });

const getListCourseCategories = (): Promise<any[]> =>
  axiosInstance.get('/wp-json/wp/v2/ld_course_category');

const getCourseDetails = ({
  course_id,
}: {
  course_id: number;
}): Promise<CourseDataType> =>
  axiosInstance.get(`/wp-json/ldlms/v1/sfwd-courses/${course_id}`);

const getCourseSteps = ({course_id}: {course_id: number}): Promise<any> =>
  axiosInstance.get(`/wp-json/ldlms/v1/sfwd-courses/${course_id}/steps`);

const getLessons = ({
  course_id,
}: {
  course_id: number;
}): Promise<CourseDataType[]> =>
  axiosInstance.get('/wp-json/ldlms/v1/sfwd-lessons', {
    params: {course: course_id, orderby: 'menu_order'},
  });

const getLessonDetail = ({
  lesson_id,
}: {
  lesson_id: number;
}): Promise<CourseDataType> =>
  axiosInstance.get(`/wp-json/ldlms/v1/sfwd-lessons/${lesson_id}`);

const getTopics = ({
  course_id,
  lesson_id,
}: {
  course_id?: number;
  lesson_id?: number;
}): Promise<CourseDataType[]> =>
  axiosInstance.get('/wp-json/ldlms/v1/sfwd-topic', {
    params: {course: course_id, lesson: lesson_id},
  });

const getTopicDetail = ({topic_id}: {topic_id: number}): Promise<any> =>
  axiosInstance.get(`/wp-json/ldlms/v1/sfwd-topic/${topic_id}`);

const getQuizzes = ({
  course_id,
  lesson_id,
  topic_id,
}: {
  course_id?: number;
  lesson_id?: number;
  topic_id?: number;
}): Promise<CourseDataType[]> =>
  axiosInstance.get('/wp-json/ldlms/v1/sfwd-quiz', {
    params: {course: course_id, lesson: lesson_id, topic: topic_id},
  });

const getQuizDetail = ({quiz_id}: {quiz_id?: number}): Promise<any> =>
  axiosInstance.get(`/wp-json/ldlms/v1/sfwd-quiz/${quiz_id}`);

const getQuestions = ({quiz_id}: {quiz_id: number}): Promise<any[]> =>
  axiosInstance.get('/wp-json/ldlms/v2/sfwd-question', {
    params: {quiz: quiz_id},
  });

const startQuiz = (body: {quiz_id: number; user_id: number}): Promise<any> =>
  axiosInstance.post('/wp-json/ldlms/pp157/quiz/start', body);

const submitQuiz = (body: QuizRequest): Promise<QuizResponse> =>
  axiosInstance.post('/wp-json/ldlms/pp157/quiz/submit', body);

const getListQuizStatistic = (quiz_id: number): Promise<any> =>
  axiosInstance.get(`wp-json/ldlms/v2/sfwd-quiz/${quiz_id}/statistics`);

const getListQuizStatisticQuestions = ({
  quiz_id,
  statistic_id,
  per_page,
  page,
}: {
  quiz_id: number;
  statistic_id: number;
  per_page?: number;
  page?: number;
}): Promise<any> =>
  axiosInstance.get(
    `/wp-json/ldlms/v2/sfwd-quiz/${quiz_id}/statistics/${statistic_id}/questions`,
    {params: {per_page, page}},
  );

const courseServices = {
  getListCourse,
  getEnrolledCourses,
  getListCourseCategories,
  getCourseDetails,
  getLessons,
  getLessonDetail,
  getTopics,
  getTopicDetail,
  getQuizzes,
  getQuizDetail,
  getCourseSteps,
  getQuestions,
  startQuiz,
  submitQuiz,
  getListQuizStatistic,
  getListQuizStatisticQuestions,
};

export default courseServices;
