import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useQuery} from '@tanstack/react-query';
import IconQuiz from '../../assets/icons/ic_quiz.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../type';
import courseServices from '../../services/courseServices';
import Spiner from '../../components/Spiner';
import Colors from '../../constants/Colors';
import FontSizes from '../../constants/FontSizes';
import NoData from '../../components/NoData';

type QuizNavigationProp = StackNavigationProp<RootStackParamList, 'Quiz'>;
type QuizStatisticsNavigationProp = StackNavigationProp<
  RootStackParamList,
  'QuizStatistics'
>;

type ListQuizzesRouteProp = RouteProp<RootStackParamList, 'ListQuizzes'>;

export default function Quizzes() {
  const navigation = useNavigation<
    QuizNavigationProp | QuizStatisticsNavigationProp
  >();
  const route = useRoute<ListQuizzesRouteProp>();
  const {course_id, lesson_id} = route.params;
  const {data, isPending} = useQuery({
    queryKey: ['courseServices.getQuizzes', course_id, lesson_id],
    queryFn: () => courseServices.getQuizzes({course_id, lesson_id}),
  });

  if (isPending) return <Spiner />;

  const renderItem = ({item}: {item: CourseDataType}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('Quiz', {
          title: item.title.rendered,
          quiz_id: item.id,
        })
      }>
      <View style={{flexDirection: 'row'}}>
        <View
          style={{flexDirection: 'row', flex: 1, gap: 8, alignItems: 'center'}}>
          <IconQuiz width={24} height={24} />
          <Text style={styles.cardTitle}>{item.title.rendered}</Text>
        </View>
        <Ionicons
          name={'chevron-forward'}
          size={18}
          color={Colors.ghostWhite}
        />
      </View>

      <TouchableOpacity
        style={{alignSelf: 'flex-start'}}
        onPress={() =>
          navigation.navigate('QuizStatistics', {
            title: item.title.rendered,
            quiz_id: item.id,
          })
        }>
        <Text style={styles.statisticsText}>View Quiz Statistics</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {data && data.length > 0 ? (
        <FlatList
          data={data}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      ) : (
        <NoData />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  list: {
    gap: 12,
  },
  card: {
    gap: 12,
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    borderRadius: 8,
  },
  cardTitle: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
    color: Colors.black,
  },
  statisticsText: {
    color: Colors.primary,
    fontSize: FontSizes.regular,
  },
});
