import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {decode} from 'html-entities';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {RootStackParamList} from '../../../../type';
import Colors from '../../../constants/Colors';
import FontSizes from '../../../constants/FontSizes';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store';
import {memo} from 'react';
import React from 'react';

type CourseCardNavigationProp = StackNavigationProp<
  RootStackParamList,
  'CourseDetail'
>;

const CourseCard = ({
  item,
  imgHeight = 140,
  isEnrolled = false,
}: {
  item: any;
  imgHeight?: number;
  isEnrolled?: boolean;
}) => {
  const navigation = useNavigation<CourseCardNavigationProp>();
  const categories = useSelector((state: RootState) => state.categories);

  const courseCategory = item?.course_category?.map((id: number) => {
    const category = categories.find(item => item.id === id);
    return category ? category.name : null;
  });

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('CourseDetail', {id: item.id})}>
      <View style={styles.imagePlaceholder}>
        <Image
          style={[styles.imagePlaceholder, {height: imgHeight}]}
          source={{uri: item.thumbnail}}
        />
      </View>
      <View style={styles.content}>
        <View>
          {courseCategory?.length > 0 && (
            <View style={styles.listCategories}>
              {courseCategory.map((name: string, idx: number) => {
                return (
                  <Text key={idx} style={styles.categoryText}>
                    {name}
                  </Text>
                );
              })}
            </View>
          )}
        </View>
        <Text numberOfLines={2} ellipsizeMode="tail" style={styles.courseTitle}>
          {decode(item.title)}
        </Text>
        {isEnrolled && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {width: `${item.progress_percentage || 0}%`},
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              Completed {item.completed_steps || 0}/{item.total_steps || 0}{' '}
              steps
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  imagePlaceholder: {
    width: '100%',
    resizeMode: 'stretch',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  content: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    display: 'flex',
    justifyContent: 'space-between',
    gap: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  infoRow: {flexDirection: 'row', alignItems: 'center', gap: 4},
  listCategories: {flexDirection: 'row', gap: 8, flexWrap: 'wrap'},
  categoryText: {
    color: Colors.primary,
    fontSize: FontSizes.tiny,
    fontWeight: '500',
  },
  courseTitle: {
    color: Colors.black,
    fontSize: FontSizes.small,
    fontWeight: '500',
  },
  progressContainer: {marginTop: 8},
  progressBar: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: FontSizes.small,
    color: '#6B7280',
    marginTop: 4,
  },
});

export default memo(CourseCard);
