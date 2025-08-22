import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Collapsible from 'react-native-collapsible';
import Colors from '../../../../constants/Colors';
import LessonCard, {
  LessonCardType,
} from '../../../courseDetail/components/LessionCard';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../../../../type';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useQuery} from '@tanstack/react-query';
import courseServices from '../../../../services/courseServices';
import {decode} from 'html-entities';
import FontSizes from '../../../../constants/FontSizes';

type LessonCardNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Lesson'
>;
const Collapse = ({
  index,
  courseId,
  item,
  isEnrolled,
}: {
  index: number;
  courseId: number;
  item: LessonCardType;
  isEnrolled?: boolean;
}) => {
  const navigation = useNavigation<LessonCardNavigationProp>();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const {data: courseSteps} = useQuery({
    queryKey: ['courseServices.getCourseSteps', courseId],
    queryFn: () => courseServices.getCourseSteps({course_id: +courseId}),
    enabled: isEnrolled,
  });

  return (
    <View style={styles.container}>
      {item.type === 'lesson' ? (
        <>
          <TouchableOpacity
            disabled={!isEnrolled}
            onPress={toggleCollapse}
            style={styles.header}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                flex: 1,
              }}>
              <Text style={styles.contentNumber}>{index + 1}.</Text>
              <Text style={styles.contentTitle}>{decode(item.title)}</Text>
            </View>
          </TouchableOpacity>
          <Collapsible collapsed={isCollapsed}>
            <LessonCard
              key={1}
              type="intro"
              disabled={false}
              title="Introduction"
              style={{
                borderBottomWidth: 1,
                borderTopWidth: 1,
                backgroundColor: Colors.white,
                borderColor: Colors.ghostWhite,
              }}
              onPress={() => {
                navigation.navigate('Lesson', {
                  title: item.title || 'Lesson detail',
                  lesson_id: item.id,
                  course_id: courseId,
                });
              }}
            />
            <LessonCard
              key={2}
              disabled={
                !Object.keys(
                  courseSteps
                    ? courseSteps?.h?.['sfwd-lessons']?.[item.id]?.[
                        'sfwd-topic'
                      ]
                    : {},
                )?.length
              }
              type="topic"
              title={`Topics (${Object.keys(courseSteps ? courseSteps?.h?.['sfwd-lessons']?.[item.id]?.['sfwd-topic'] : {})?.length})`}
              style={{
                borderBottomWidth: 1,
                backgroundColor: Colors.white,
                borderColor: Colors.ghostWhite,
              }}
              onPress={() => {
                navigation.navigate('ListTopics', {
                  lesson_id: item.id,
                  course_id: courseId,
                });
              }}
            />
            <LessonCard
              key={3}
              type="quiz"
              disabled={
                !Object.keys(
                  courseSteps
                    ? courseSteps?.h?.['sfwd-lessons']?.[item.id]?.['sfwd-quiz']
                    : {},
                )?.length
              }
              title={`Quizzes (${Object.keys(courseSteps ? courseSteps?.h?.['sfwd-lessons']?.[item.id]?.['sfwd-quiz'] : {})?.length})`}
              style={{backgroundColor: Colors.white}}
              onPress={() => {
                navigation.navigate('ListQuizzes', {
                  lesson_id: item.id,
                  course_id: courseId,
                });
              }}
            />
          </Collapsible>
        </>
      ) : (
        <TouchableOpacity
          style={styles.header}
          disabled={!isEnrolled}
          onPress={() => {
            navigation.navigate('Quiz', {
              title: item.title,
              quiz_id: item.id,
            });
          }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 12,
            }}>
            <View style={{display: 'flex', flexDirection: 'row', flex: 1}}>
              <Text style={styles.contentNumber}>{index + 1}.</Text>
              <Text style={styles.contentTitle}>{item.title}</Text>
            </View>
            <Ionicons
              name={'chevron-forward'}
              size={16}
              color={Colors.ghostWhite}
            />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: Colors.ghostWhite,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: Colors.white,
    padding: 16,
    borderColor: Colors.ghostWhite,
    borderRadius: 8,
    gap: 8,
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
  content: {
    padding: 15,
    backgroundColor: '#fff',
  },
  contentText: {
    fontSize: FontSizes.regular,
    color: Colors.black,
  },
});

export default Collapse;
