import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Colors from '../../constants/Colors';
import {useInfiniteQuery} from '@tanstack/react-query';
import {RouteProp, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../../../type';
import courseServices from '../../services/courseServices';
import Spiner from '../../components/Spiner';
import NoData from '../../components/NoData';
import {formatDateToLocalTimestamp} from '../../utils/datetime';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  PAGE_DEFAULT,
  PER_PAGE_DEFAULT,
  QUESTION_TYPE,
} from '../../constants/constans';
import React, {useState, useEffect} from 'react';
import IcCorrect from '../../assets/icons/ic_correct.svg';
import IcError from '../../assets/icons/ic_error.svg';
import IcPending from '../../assets/icons/ic_pending.svg';
import HtmlView from '../../components/HtmlView';
import IconBook from '../../assets/icons/ic_book.svg';
import FontSizes from '../../constants/FontSizes';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

type QuizStatisticsDetailRouteProp = RouteProp<
  RootStackParamList,
  'QuizStatisticsDetail'
>;

type StudentAnswer = {answer_key: string; correct: boolean; answer: boolean};

type Student = {[key: string]: StudentAnswer};

export default function QuizStatisticsDetail() {
  const route = useRoute<QuizStatisticsDetailRouteProp>();
  const {
    quiz_id,
    statistic_id,
    points_scored,
    date,
    answers_correct,
    answers_total,
  } = route.params;

  const [expandedItems, setExpandedItems] = useState<{[key: string]: boolean}>(
    {},
  );

  const {
    data,
    fetchNextPage,
    isFetching,
    refetch,
    hasNextPage,
    isPending,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: [
      'courseServices.getListQuizStatisticQuestions',
      quiz_id,
      statistic_id,
    ],
    queryFn: ({pageParam = PAGE_DEFAULT}) => {
      const params: {
        page: number;
        per_page: number;
        quiz_id: number;
        statistic_id: number;
      } = {quiz_id, statistic_id, page: pageParam, per_page: PER_PAGE_DEFAULT};

      return courseServices.getListQuizStatisticQuestions(params);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      return lastPage.length === PER_PAGE_DEFAULT
        ? pages?.length + 1
        : undefined;
    },
  });

  const handleLoadMore = () => {
    if (!isFetching && hasNextPage) {
      fetchNextPage();
    }
  };

  const renderFooter = () => {
    if (isFetching) {
      return (
        <View style={{marginVertical: 16}}>
          <Spiner size="small" />
        </View>
      );
    }
    return null;
  };

  if (isPending) return <Spiner />;

  const renderAnswer = (item: any, answer: any, key: string) => {
    const studentAnswers = item.student as Student;
    const studentAnswer = Object.values(studentAnswers).find(
      student => student.answer_key === key,
    );

    const isSelected = studentAnswer?.answer || false;
    const isAnswerCorrect = answer.correct;

    return (
      <View
        key={key}
        style={[
          styles.answerItem,
          isSelected && styles.selectedAnswer,
          isAnswerCorrect && styles.correctAnswer,
          isSelected && !isAnswerCorrect && styles.wrongAnswer,
        ]}>
        <Text
          style={[styles.answerText, isSelected && styles.selectedAnswerText]}>
          {answer.label}
        </Text>
        {isSelected && (
          <View style={styles.answerIcon}>
            {isAnswerCorrect ? (
              <IcCorrect width={16} height={16} />
            ) : (
              <IcError width={16} height={16} />
            )}
          </View>
        )}
      </View>
    );
  };

  const renderItem = ({item, index}: {item: any; index: number}) => {
    const isPending = item.question_type === QUESTION_TYPE.ESSAY;
    const isExpanded = expandedItems[item.id] || false;

    const isCorrect =
      !isPending &&
      Object.values(item.student).some(
        (item: any) => item?.correct === true && item?.answer === true,
      );

    const toggleExpand = () => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setExpandedItems(prev => ({...prev, [item.id]: !prev[item.id]}));
    };

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={toggleExpand}
        style={styles.questionCard}>
        <View style={styles.questionHeader}>
          <Text style={styles.questionNumber}>Question {index + 1}</Text>
          {isPending ? (
            <IcPending width={24} height={24} />
          ) : isCorrect ? (
            <IcCorrect width={24} height={24} />
          ) : (
            <IcError width={24} height={24} />
          )}
        </View>

        <HtmlView value={item.question_text} />

        {isExpanded && (
          <>
            {isPending ? (
              <Text style={styles.pendingText}>
                Waiting for trainer's review
              </Text>
            ) : (
              <View style={styles.answersContainer}>
                {Object.entries(item.answers || {}).map(([key, answer]) =>
                  renderAnswer(item, answer, key),
                )}
                {item.correct_message && (
                  <View
                    style={{
                      backgroundColor: '#ECF1F8',
                      padding: 12,
                      borderRadius: 8,
                    }}>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'flex-end',
                        gap: 8,
                        marginBottom: 8,
                      }}>
                      <IconBook />
                      <Text style={styles.explanationText}>Explanation:</Text>
                    </View>
                    <HtmlView value={item.correct_message} />
                  </View>
                )}
              </View>
            )}
          </>
        )}

        <View style={styles.expandIcon}>
          <Text style={styles.viewDetailsText}>View details</Text>
          <Ionicons
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={Colors.primary}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.scoreHeader}>
        <Text style={styles.scoreHeaderText}>
          Your score: {points_scored ?? 0}
        </Text>
      </View>
      <View style={styles.scoreBody}>
        <View style={styles.scoreBodyInner}>
          <Text style={styles.scoreMainText}>
            {answers_correct ?? 0}
            {'/'}
            {answers_total ?? 0}{' '}
          </Text>
          <Text style={styles.questionsText}>questions</Text>
        </View>
      </View>

      {/* Date display header */}
      <View style={styles.dateHeader}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
          <Ionicons name="calendar-outline" size={20} color={Colors.primary} />
          <Text style={styles.dateText}>
            {formatDateToLocalTimestamp(date)}
          </Text>
        </View>
      </View>
      {isLoading ? (
        <Spiner />
      ) : isError ? (
        <Text style={{alignSelf: 'center'}}>Something went wrong</Text>
      ) : (
        <>
          {data ? (
            <FlatList
              data={data.pages.flatMap(page => page)}
              keyExtractor={(item, index) => String(index)}
              renderItem={renderItem}
              contentContainerStyle={styles.list}
              showsVerticalScrollIndicator={false}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={renderFooter}
            />
          ) : (
            <NoData />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16},
  list: {gap: 16},
  questionCard: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  questionNumber: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
    color: Colors.black,
  },

  statusText: {fontSize: FontSizes.small, fontWeight: '500'},
  correctText: {color: '#4CAF50'},
  incorrectText: {color: '#F44336'},
  questionText: {
    fontSize: FontSizes.regular,
    color: Colors.black,
    marginBottom: 16,
    lineHeight: FontSizes.regular * 1.4,
  },
  answerSection: {marginBottom: 12},
  answerLabel: {
    fontSize: FontSizes.small,
    fontWeight: '500',
    color: Colors.black,
    marginBottom: 4,
  },
  userAnswer: {
    fontSize: FontSizes.regular,
    color: Colors.black,
    padding: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  correctAnswer: {backgroundColor: '#EBFEFA', borderColor: '#29B59A'},
  pointsSection: {marginTop: 8, alignItems: 'flex-end'},
  pointsText: {
    fontSize: FontSizes.small,
    fontWeight: '500',
    color: Colors.primary,
  },
  dateHeader: {backgroundColor: Colors.white, padding: 16, alignSelf: 'center'},
  dateText: {
    fontSize: FontSizes.regular,
    fontWeight: '500',
    color: Colors.black,
  },
  answersContainer: {marginTop: 16, gap: 12},
  answerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
  },
  selectedAnswer: {borderColor: Colors.primary},
  wrongAnswer: {backgroundColor: '#FFEBEE', borderColor: '#F44336'},
  answerText: {flex: 1, fontSize: FontSizes.regular, color: Colors.black},
  selectedAnswerText: {fontWeight: '500'},
  answerIcon: {marginLeft: 8},
  expandIcon: {
    alignItems: 'center',
    marginTop: 8,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
  },

  scoreHeader: {
    backgroundColor: '#135448',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 10,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  scoreHeaderText: {
    color: Colors.white,
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },

  scoreBody: {
    backgroundColor: '#F5F7F9',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'baseline',
    paddingVertical: 10,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },

  scoreBodyInner: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'baseline',
    paddingVertical: 10,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    flexDirection: 'row',
  },

  scoreMainText: {
    color: Colors.primary,
    fontWeight: '500',
    fontSize: FontSizes.largeTitle,
  },

  questionsText: {
    color: Colors.primary,
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },

  pendingText: {
    fontSize: FontSizes.regular,
    color: Colors.black,
  },

  explanationText: {
    fontWeight: '500',
    fontSize: FontSizes.regular,
    color: Colors.black,
  },

  viewDetailsText: {
    color: Colors.primary,
    fontSize: FontSizes.regular,
  },
});
