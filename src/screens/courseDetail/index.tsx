import {RouteProp, useRoute} from '@react-navigation/native';
import {useQuery} from '@tanstack/react-query';
import * as React from 'react';
import {
  Image,
  Linking,
  StyleSheet,
  useWindowDimensions,
  View,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {SceneMap, TabBar, TabView} from 'react-native-tab-view';
import {RootStackParamList} from '../../../type';
import Button from '../../components/Button';
import Spiner from '../../components/Spiner';
import Colors from '../../constants/Colors';
import courseServices from '../../services/courseServices';
import {LessonCardType} from './components/LessionCard';
import {CourseInfo, ListModule} from './tabs';
import {useSelector} from 'react-redux';
import {RootState} from '../../store';
import Module from '../../assets/icons/ic_module.svg';
import Introduction from '../../assets/icons/ic_introduction.svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FontSizes from '../../constants/FontSizes';

const routes = [
  {key: 'first', title: 'Introduction', icon: Introduction},
  {key: 'second', title: 'Modules', icon: Module},
];

type CourseCardRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;

export default function CourseDetail() {
  const enrolledCourses = useSelector(
    (state: RootState) => state.enrolledCourses,
  );
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const route = useRoute<CourseCardRouteProp>();
  const {id} = route.params;
  const isEnrolled = enrolledCourses.includes(id);

  const {data: course} = useQuery({
    queryKey: ['courseServices.getCourseDetails', id],
    queryFn: () => courseServices.getCourseDetails({course_id: +id}),
  });

  const {data: lesson} = useQuery({
    queryKey: ['courseServices.getLessons', id],
    queryFn: () => courseServices.getLessons({course_id: +id}),
  });

  const {data: quizz} = useQuery({
    queryKey: ['courseServices.getQuizzes', id],
    queryFn: () => courseServices.getQuizzes({course_id: +id, lesson_id: 0}),
  });

  const courseContent: LessonCardType[] = [
    ...(lesson?.map(item => ({
      id: item.id,
      slug: item.slug,
      title: item.title.rendered || '',
      type: 'lesson',
    })) ?? []),

    ...(quizz?.map(item => ({
      id: item.id,
      slug: item.slug,
      title: item.title.rendered || '',
      type: 'quizz',
    })) ?? []),
  ];

  if (!course || !lesson || !quizz) {
    return <Spiner />;
  }

  const renderScene = SceneMap({
    first: () => {
      return <CourseInfo course={course} />;
    },
    second: () => {
      return (
        <ListModule
          course={course}
          courseContent={courseContent}
          isEnrolled={isEnrolled}
        />
      );
    },
  });

  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={{backgroundColor: Colors.primary}}
      style={styles.tabBar}
      activeColor={Colors.primary}
      inactiveColor={Colors.gray}
      tabStyle={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
      }}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: course.featured_media_data.source_url,
          }}
          style={styles.courseImage}
        />
      </View>
      {!isEnrolled && (
        <View style={{padding: 16}}>
          <TouchableOpacity
            style={{
              padding: 16,
              borderRadius: 6,
              backgroundColor: Colors.primary,
              alignItems: 'center',
              opacity: 0.8,
            }}
            disabled={true}>
            <Text style={styles.enrollButtonText}>Enroll (Coming soon)</Text>
          </TouchableOpacity>
        </View>
      )}
      <TabView
        commonOptions={{
          icon: ({route}) => <route.icon height={24} width={24} />,
          label: ({route, labelText, focused, color}) => (
            <Text style={[styles.tabLabel, {color}]}>
              {labelText ?? route.name}
            </Text>
          ),
        }}
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{width: layout.width}}
        style={styles.tabView}
        renderTabBar={renderTabBar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: hp('40%'),
    backgroundColor: Colors.white,
    overflow: 'hidden', // Đảm bảo ảnh không tràn ra ngoài container
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  courseImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover', // Thay đổi từ 'cover' sang 'contain' để ảnh fit trong container
  },

  tabView: {
    flex: 1,
  },

  tabBar: {
    backgroundColor: Colors.white,
    elevation: 2,
  },

  enrollButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: FontSizes.buttonMedium,
  },

  tabLabel: {
    fontWeight: '500',
    fontSize: FontSizes.medium,
  },
});
