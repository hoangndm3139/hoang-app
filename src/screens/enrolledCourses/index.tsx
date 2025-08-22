import {useIsFocused} from '@react-navigation/native';
import {useInfiniteQuery} from '@tanstack/react-query';
import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import CourseCard from '../../components/Cards/CourseCard';
import NoData from '../../components/NoData';
import Search from '../../components/Search';
import Spiner from '../../components/Spiner';
import Colors from '../../constants/Colors';
import FontSizes from '../../constants/FontSizes';
import {PAGE_DEFAULT, PER_PAGE_DEFAULT} from '../../constants/constans';
import useDebounce from '../../hooks/useDebounce';
import courseServices from '../../services/courseServices';
import {RootState} from '../../store';
import {CategoryType} from '../../store/reducers/categoriesSlice';

const {width} = Dimensions.get('window');

const CheckBox = ({
  checked,
  onPress,
}: {
  checked: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.checkbox, checked && styles.checkboxChecked]}>
    {checked && <Text style={styles.checkboxText}>✓</Text>}
  </TouchableOpacity>
);

const getResponsiveImageHeight = () => {
  const isTablet = width >= 768;
  if (isTablet) {
    return Math.floor(width * 0.35);
  } else {
    return 180;
  }
};

const EnrolledCourseScreen = () => {
  const user = useSelector((state: RootState) => state.user);
  const categories = useSelector((state: RootState) => state.categories);
  const isFocused = useIsFocused();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filterParams, setFilterParams] = useState({
    search: '',
    ld_course_category: '',
  });
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const debouncedSearch = useDebounce({value: filterParams.search});
  const slideAnim = useRef(new Animated.Value(width)).current;

  const handleSearchText = (text: string) => {
    setFilterParams(prev => ({
      ...prev,
      search: text,
    }));
  };

  const handleSubmitEditing = () => {
    Keyboard.dismiss();
  };

  const handleVisibleFilter = () => {
    if (isFilterVisible) {
      Animated.timing(slideAnim, {
        toValue: width,
        duration: 300,
        useNativeDriver: false,
      }).start(() => {
        setIsFilterVisible(false);
      });
    } else {
      setIsFilterVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  const {
    data,
    fetchNextPage,
    refetch,
    hasNextPage,
    isFetching,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: [
      'allEnrolledCourses',
      user.user_id,
      debouncedSearch,
      filterParams.ld_course_category,
    ],
    queryFn: ({pageParam = PAGE_DEFAULT}) => {
      const {ld_course_category} = filterParams;

      const params: {
        page: number;
        per_page: number;
        user_id: number;
        search?: string;
        ld_course_category?: string;
      } = {
        user_id: user.user_id,
        page: pageParam,
        per_page: PER_PAGE_DEFAULT,
        search: debouncedSearch,
      };

      if (ld_course_category) {
        params.ld_course_category = ld_course_category;
      }

      return courseServices.getEnrolledCourses(params);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      return lastPage.length === PER_PAGE_DEFAULT
        ? pages.length + 1
        : undefined;
    },
  });

  const listCourseData = data?.pages.flatMap(page =>
    page.map(item => ({
      id: item.id,
      title: item.title.rendered,
      status: item.status,
      slug: item.slug,
      author: item.author,
      content: item.content.rendered,
      course_price: item?.course_price,
      course_price_type: item.course_price_type,
      thumbnail: item?.featured_media_data?.source_url,
      course_category: item.ld_course_category,
      progress_percentage: item?.process?.progress_percentage,
      completed_steps: item?.process?.completed_steps,
      total_steps: item?.process?.total_steps,
    })),
  );

  const handleLoadMore = () => {
    if (!isFetching && hasNextPage) {
      fetchNextPage();
    }
  };

  const handleFilter = () => {
    setFilterParams({
      search: debouncedSearch,
      ld_course_category: selectedCategories.join(','),
    });
    setIsFilterVisible(false);
  };

  const handleReset = () => {
    setFilterParams(prev => ({
      ...prev,
      ld_course_category: '',
    }));
    setSelectedCategories([]);
    refetch();
  };

  useEffect(() => {
    if (isFocused) {
      handleReset();
      setIsFilterVisible(false);
      Keyboard.dismiss();
    }
  }, [isFocused]);

  useEffect(() => {
    refetch();
  }, [debouncedSearch, refetch]);

  useEffect(() => {}, [selectedCategories]);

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

  return (
    <View style={{flex: 1}}>
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 12,
        }}>
        <Search
          search={filterParams.search}
          openFilter={handleVisibleFilter}
          onChangeText={handleSearchText}
          onSubmitEditing={handleSubmitEditing}
        />
      </View>
      <View style={styles.container}>
        {isLoading ? (
          <Spiner />
        ) : isError ? (
          <Text style={styles.errorText}>Something went wrong</Text>
        ) : (
          <>
            {listCourseData && listCourseData.length > 0 ? (
              <FlatList
                data={listCourseData}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => (
                  <CourseCard
                    isEnrolled
                    item={item}
                    imgHeight={getResponsiveImageHeight()}
                  />
                )}
                contentContainerStyle={styles.courseList}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
              />
            ) : (
              <NoData />
            )}
          </>
        )}
        {isFilterVisible && (
          <Animated.View
            style={[
              styles.filterContainer,
              {transform: [{translateX: slideAnim}]},
            ]}>
            <View style={{justifyContent: 'space-between', flex: 1}}>
              <View>
                {/* Filter Options */}
                <View>
                  <Text style={styles.filterOption}>Category</Text>
                  <View style={styles.categoryList}>
                    {categories.map((item: CategoryType, idx: number) => {
                      const isSelected = selectedCategories.includes(item.id);
                      return (
                        <TouchableOpacity
                          key={idx}
                          style={styles.categoryItem}
                          onPress={() => {
                            setSelectedCategories(prev =>
                              prev.includes(item.id)
                                ? prev.filter(id => id !== item.id)
                                : [...prev, item.id],
                            );
                          }}>
                          <CheckBox
                            checked={isSelected}
                            onPress={() => {
                              setSelectedCategories(prev =>
                                prev.includes(item.id)
                                  ? prev.filter(id => id !== item.id)
                                  : [...prev, item.id],
                              );
                            }}
                          />
                          <Text style={styles.categoryText}>{item.name}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  gap: 16,
                  alignSelf: 'flex-end',
                  marginBottom: 24,
                }}>
                <TouchableOpacity
                  style={[styles.button, styles.buttonCancel]}
                  onPress={() => handleReset()}>
                  <Text style={styles.textCancel}>Clear</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.buttonOk]}
                  onPress={() => handleFilter()}>
                  <Text style={styles.textStyle}>Filter</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  courseList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  filterContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    padding: 16,
    zIndex: 2,
  },
  filterHeader: {
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: FontSizes.large,
    fontWeight: 'bold',
    color: Colors.black,
  },
  filterOption: {
    marginBottom: 16,
    color: Colors.black,
    fontWeight: '700',
    fontSize: FontSizes.medium,
  },
  button: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    elevation: 2,
    minWidth: 90,
  },
  buttonCancel: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  buttonOk: {
    backgroundColor: Colors.primary,
  },
  textCancel: {
    color: Colors.primary,
    textAlign: 'center',
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
  textStyle: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
  categoryList: {
    flexDirection: 'column',
    gap: 8,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryText: {
    color: Colors.black,
    fontSize: FontSizes.regular,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
  },
  checkboxText: {
    color: Colors.white,
    fontSize: FontSizes.small,
    lineHeight: FontSizes.small * 1.2,
  },
  errorText: {
    alignSelf: 'center',
    fontSize: FontSizes.regular,
    color: Colors.black,
  },
});

export default EnrolledCourseScreen;
