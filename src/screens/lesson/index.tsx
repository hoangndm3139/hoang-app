import {RouteProp, useRoute} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useQuery} from '@tanstack/react-query';
import {useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RootStackParamList} from '../../../type';
import Spiner from '../../components/Spiner';
import Colors from '../../constants/Colors';
import courseServices from '../../services/courseServices';
import {parseHTML} from '../../utils';
import VdoSection from './components/VdoSection';
import NoData from '../../components/NoData';
import HTMLView from 'react-native-htmlview';
import FontSizes from '../../constants/FontSizes';
import {getResponsiveFontSize} from '../../utils/deviceUtils';

type LessonRouteProp = RouteProp<RootStackParamList, 'Lesson'>;
export type QuizzesNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Quiz'
>;

export default function LessonScreen() {
  const route = useRoute<LessonRouteProp>();
  const {lesson_id} = route.params;

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const insets = useSafeAreaInsets();

  const {data, isPending} = useQuery({
    queryKey: ['courseServices.getLessonDetail', lesson_id],
    queryFn: () => courseServices.getLessonDetail({lesson_id}),
  });
  const results = parseHTML(data?.content.rendered) ?? [];

  const handleNext = () => {
    if (currentVideoIndex < results.length - 1) {
      setCurrentVideoIndex(currentVideoIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex(currentVideoIndex - 1);
    }
  };

  if (isPending) {
    return <Spiner />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.container}>
        {results.length > 0 ? (
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <VdoSection
              videoPlaylist={results}
              currentVideoIndex={currentVideoIndex}
            />
          </ScrollView>
        ) : (
          <NoData />
        )}

        <View
          style={[
            styles.buttonsContainer,
            {
              paddingTop: 16,
              paddingBottom: insets.bottom === 0 ? 16 : insets.bottom,
            },
          ]}>
          <TouchableOpacity
            disabled={currentVideoIndex === 0}
            style={styles.buttonOption}
            onPress={handlePrev}>
            <Ionicons
              name={'arrow-back-outline'}
              size={18}
              color={
                currentVideoIndex === 0 ? Colors.ghostWhite : Colors.royalBlue
              }
            />
            <Text
              style={
                currentVideoIndex === 0
                  ? styles.inActiveText
                  : styles.activeText
              }>
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={
              results.length <= 1 || currentVideoIndex === results.length - 1
            }
            style={styles.buttonOption}
            onPress={handleNext}>
            <Text
              style={
                results.length <= 1 || currentVideoIndex === results.length - 1
                  ? styles.inActiveText
                  : styles.activeText
              }>
              Next
            </Text>
            <Ionicons
              name={'arrow-forward-outline'}
              size={18}
              color={
                results.length <= 1 || currentVideoIndex === results.length - 1
                  ? Colors.ghostWhite
                  : Colors.royalBlue
              }
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 16,
  },

  player: {
    height: 'auto',
    width: '100%',
  },

  buttonsContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  buttonOption: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },

  activeText: {
    color: Colors.royalBlue,
    fontSize: getResponsiveFontSize(FontSizes.medium),
  },

  inActiveText: {
    color: Colors.ghostWhite,
    fontSize: getResponsiveFontSize(FontSizes.medium),
  },
});
