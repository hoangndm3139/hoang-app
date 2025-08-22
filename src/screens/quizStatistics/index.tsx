import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Colors from '../../constants/Colors';
import {useQuery} from '@tanstack/react-query';
import {RouteProp, useRoute, useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../../type';
import courseServices from '../../services/courseServices';
import Spiner from '../../components/Spiner';
import Ionicons from 'react-native-vector-icons/Ionicons';
import NoData from '../../components/NoData';
import {AnimatedCircularProgress} from 'react-native-circular-progress';
import {StackNavigationProp} from '@react-navigation/stack';
import {formatDateToLocalTimestamp} from '../../utils/datetime';
import FontSizes from '../../constants/FontSizes';

type ListQuizzesRouteProp = RouteProp<RootStackParamList, 'QuizStatistics'>;
type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function QuizStatistics() {
  const route = useRoute<ListQuizzesRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const {quiz_id, title} = route.params;

  const {data, isPending} = useQuery({
    queryKey: ['courseServices.getListQuizStatistic', quiz_id],
    queryFn: () => courseServices.getListQuizStatistic(quiz_id),
  });

  if (isPending) return <Spiner />;

  const handleItemPress = (item: any) => {
    navigation.navigate('QuizStatisticsDetail', {
      title,
      quiz_id: quiz_id,
      statistic_id: item.id,
      points_scored: item.points_scored,
      points_total: item.points_total,
      answers_correct: item.answers_correct,
      answers_total: item.answers_correct + item.answers_incorrect,
      date: item.date,
    });
  };

  const renderItem = ({item}: {item: any}) => (
    <TouchableOpacity style={styles.card} onPress={() => handleItemPress(item)}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <AnimatedCircularProgress
          size={40}
          width={3}
          fill={(item.points_scored / item.points_total) * 100}
          tintColor={Colors.primary}
          rotation={0}
          backgroundColor={Colors.ghostWhite}>
          {fill => (
            <Text
              style={{
                color: Colors.primary,
                fontSize: 12,
                textAlign: 'center',
              }}>
              {item.points_total > 0
                ? Math.round((item.points_scored / item.points_total) * 100) +
                  '%'
                : '0%'}
            </Text>
          )}
        </AnimatedCircularProgress>
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
            gap: 8,
            alignItems: 'center',
            marginLeft: 8,
          }}>
          <View style={styles.scoreContainer}>
            <View style={{display: 'flex', flexDirection: 'row', gap: 4}}>
              <Text style={styles.scoreLabel}>Score:</Text>
              <Text style={styles.scoreLabel}>
                {item.points_scored}/{item.points_total}
              </Text>
            </View>

            <View style={{display: 'flex', flexDirection: 'row', gap: 4}}>
              <Text style={styles.scoreLabel}>Correct:</Text>
              <Text style={styles.scoreLabel}>
                {item.answers_correct}/
                {item.answers_correct + item.answers_incorrect} questions
              </Text>
            </View>

            <View style={{display: 'flex', flexDirection: 'row', gap: 4}}>
              <Ionicons
                name="calendar-outline"
                size={14}
                color={Colors.primary}
              />
              <Text style={styles.dateValue}>
                {formatDateToLocalTimestamp(item.date)}
              </Text>
            </View>
          </View>
        </View>
        <Ionicons
          name={'chevron-forward'}
          size={18}
          color={Colors.ghostWhite}
        />
      </View>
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
  scoreContainer: {
    alignItems: 'flex-start',
    gap: 4,
  },
  scoreLabel: {
    fontSize: FontSizes.small,
    fontWeight: '500',
    color: Colors.black,
  },
  dateLabel: {
    fontSize: FontSizes.small,
    fontWeight: '500',
    color: Colors.black,
  },
  dateValue: {
    fontSize: FontSizes.small,
    fontWeight: '500',
    color: Colors.black,
  },
});
