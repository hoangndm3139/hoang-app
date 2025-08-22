import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useQuery} from '@tanstack/react-query';
import React, {useEffect} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {RootStackParamList} from '../../../type';
import Colors from '../../constants/Colors';
import FontSizes from '../../constants/FontSizes';
import {PAGE_DEFAULT, PER_PAGE_DEFAULT} from '../../constants/constans';
import courseServices from '../../services/courseServices';
import {RootState} from '../../store';
import {setCategories} from '../../store/reducers/categoriesSlice';
import {setEnrolledCourses} from '../../store/reducers/enrolledCoursesSlice';
import ListCourses from './component/Courses';
import Header from './component/Header';
import HomeBannerSlider from './component/Slider';

type CourseNavigationProp = StackNavigationProp<RootStackParamList, 'Course'>;

export default function HomeScreen() {
  const navigation = useNavigation<CourseNavigationProp>();

  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const {data} = useQuery({
    queryKey: ['courseServices.getListCourseCategories'],
    queryFn: () => courseServices.getListCourseCategories(),
  });

  const {data: enrolledCourses} = useQuery({
    queryKey: ['courseServices.getEnrolledCourses', user.user_id],
    queryFn: () =>
      courseServices.getEnrolledCourses({
        user_id: user.user_id,
        page: PAGE_DEFAULT,
        per_page: PER_PAGE_DEFAULT,
      }),
  });

  const {data: listCourse} = useQuery({
    queryKey: ['courseServices.getListCourse'],
    queryFn: () =>
      courseServices.getListCourse({
        page: PAGE_DEFAULT,
        per_page: PER_PAGE_DEFAULT,
      }),
  });

  const listCourseData = listCourse?.map(item => ({
    id: item.id,
    title: item?.title?.rendered,
    status: item?.status,
    slug: item?.slug,
    author: item?.author,
    content: item?.content?.rendered,
    course_price: item?.course_price,
    course_price_type: item?.course_price_type ?? 0,
    thumbnail: item?.featured_media_data?.source_url ?? '',
    course_category: item?.ld_course_category,
  }));

  const listEnrolledCourseData = enrolledCourses?.map(item => ({
    id: item.id,
    title: item?.title?.rendered,
    status: item?.status,
    slug: item?.slug,
    author: item?.author,
    content: item?.content?.rendered,
    course_price: item?.course_price,
    course_price_type: item?.course_price_type ?? 0,
    thumbnail: item?.featured_media_data?.source_url ?? '',
    course_category: item?.ld_course_category,
    progress_percentage: item?.process?.progress_percentage,
    completed_steps: item?.process?.completed_steps,
    total_steps: item?.process?.total_steps,
  }));

  useEffect(() => {
    if (data) {
      const listCategories = data.map(c => ({
        id: c.id,
        name: c.name,
      }));
      dispatch(setCategories(listCategories));
    }
    if (enrolledCourses) {
      const listEnrolledCourses = enrolledCourses.map(e => e.id);
      dispatch(setEnrolledCourses(listEnrolledCourses));
    }
  }, [data, enrolledCourses, dispatch]);

  return (
    <View style={{flex: 1}}>
      <SafeAreaView style={{backgroundColor: Colors.primary}}>
        <View style={styles.container}>
          <Header />
        </View>
      </SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            gap: 32,
            paddingVertical: 20,
          }}>
          <View style={{marginHorizontal: 16}}>
            <HomeBannerSlider />
          </View>
          <View style={{gap: 8}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginHorizontal: 16,
              }}>
              <Text style={styles.sectionTitle}>All courses</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Course')}>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>
            <ListCourses data={listCourseData} />
          </View>

          <View style={{gap: 8}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginHorizontal: 16,
              }}>
              <Text style={styles.sectionTitle}>My courses</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('EnrolledCourses')}>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>
            <ListCourses isEnrolled data={listEnrolledCourseData} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: FontSizes.medium,
    color: Colors.black,
    fontWeight: '500',
  },
  seeAllText: {
    fontSize: FontSizes.regular,
    color: Colors.primary,
    fontWeight: '500',
  },
});
