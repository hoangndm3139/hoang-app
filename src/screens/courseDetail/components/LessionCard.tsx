import {
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Colors from '../../../constants/Colors';
import FontSizes from '../../../constants/FontSizes';
import Ionicons from 'react-native-vector-icons/Ionicons';
import IconTopic from '../../../assets/icons/ic_topic.svg';
import IconQuiz from '../../../assets/icons/ic_quiz.svg';
import IconIntroduction from '../../../assets/icons/ic_introduction.svg';

export type LessonCardType = {
  id: number;
  slug: string;
  title: string;
  type: string;
};

export default function LessonCard({
  disabled,
  type,
  title,
  style,
  onPress,
}: {
  disabled?: boolean;
  title: string;
  type: string;
  style?: StyleProp<ViewStyle>;
  onPress: ((event: GestureResponderEvent) => void) | undefined;
}) {
  return (
    <TouchableOpacity
      style={[styles.contentItem, style]}
      disabled={disabled}
      onPress={onPress}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
        }}>
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            flex: 1,
          }}>
          {type === 'topic' && (
            <IconTopic width={22} height={22} color={Colors.primary} />
          )}
          {type === 'quiz' && (
            <IconQuiz width={22} height={22} color={Colors.primary} />
          )}
          {type === 'intro' && (
            <IconIntroduction width={22} height={22} color={Colors.primary} />
          )}
          <Text style={styles.contentTitle}>{title}</Text>
        </View>
        <Ionicons
          name={'chevron-forward'}
          size={16}
          color={Colors.ghostWhite}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  contentItem: {
    backgroundColor: Colors.royalBlue,
    paddingRight: 16,
    paddingLeft: 38,
    paddingVertical: 12,
  },
  contentNumber: {
    fontSize: FontSizes.medium,
    fontWeight: 'bold',
    marginRight: 10,
    color: Colors.black,
  },
  contentTitle: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
    color: Colors.black,
  },
});
