import {useRef} from 'react';
import {FlatList, View} from 'react-native';
import CourseCard from '../../../../components/Cards/CourseCard';
import DummyCard from '../../../../components/Cards/DummyCard';

export default function ListCourses({
  data,
  isEnrolled = false,
}: {
  data?: any[];
  isEnrolled?: boolean;
}) {
  const flatListRef = useRef(null);

  return (
    <View>
      {data ? (
        <FlatList
          ref={flatListRef}
          data={data}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{paddingVertical: 2}}
          renderItem={({item}) => {
            return (
              <View style={{width: 200, marginLeft: 12}}>
                <CourseCard isEnrolled={isEnrolled} item={item} />
              </View>
            );
          }}
        />
      ) : (
        <FlatList
          data={[1, 2, 3, 4, 5]}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingVertical: 2}}
          keyExtractor={item => item.toString()}
          renderItem={() => <DummyCard />}
        />
      )}
    </View>
  );
}
