import {useQuery} from '@tanstack/react-query';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
} from 'react-native';
import courseServices from '../../services/courseServices';
import {parseHTML} from '../../utils';
import Spiner from '../../components/Spiner';
import VdoSection from '../lesson/components/VdoSection';
import {RouteProp, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../../../type';
import {useState} from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../constants/Colors';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import FontSizes from '../../constants/FontSizes';
import {getResponsiveFontSize} from '../../utils/deviceUtils';

type TopicRouteProp = RouteProp<RootStackParamList, 'Topic'>;

export default function Topic() {
  const route = useRoute<TopicRouteProp>();
  const insets = useSafeAreaInsets();
  const {topic_id} = route.params;
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const {data, isPending} = useQuery({
    queryKey: ['courseServices.getTopicDetail'],
    queryFn: () => courseServices.getTopicDetail({topic_id}),
  });
  const results = parseHTML(data?.content.rendered);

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
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <VdoSection
          videoPlaylist={results}
          currentVideoIndex={currentVideoIndex}
        />
      </ScrollView>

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
              currentVideoIndex === 0 ? styles.inActiveText : styles.activeText
            }>
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={currentVideoIndex === results.length - 1}
          style={styles.buttonOption}
          onPress={handleNext}>
          <Text
            style={
              currentVideoIndex === results.length - 1
                ? styles.inActiveText
                : styles.activeText
            }>
            Next
          </Text>
          <Ionicons
            name={'arrow-forward-outline'}
            size={18}
            color={
              currentVideoIndex === results.length - 1
                ? Colors.ghostWhite
                : Colors.royalBlue
            }
          />
        </TouchableOpacity>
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
    padding: 20,
    marginHorizontal: 8,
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
