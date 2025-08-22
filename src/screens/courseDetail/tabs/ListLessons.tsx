import {FlatList, StyleSheet, View} from 'react-native';
import Collapse from '../../lesson/components/Collapse';

export default function ListModule({course, courseContent, isEnrolled}: any) {
  return (
    <View style={styles.contentSection}>
      <View>
        <FlatList
          data={courseContent}
          renderItem={({item, index}: {item: any; index: number}) => (
            <Collapse
              key={index}
              index={index}
              courseId={+course.id}
              item={item}
              isEnrolled={isEnrolled}
            />
          )}
          keyExtractor={item => String(item.id)}
          scrollEnabled={true}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentSection: {
    flex: 1,
    padding: 16,
  },
});
