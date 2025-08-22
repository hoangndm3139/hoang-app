import React from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useQuery} from '@tanstack/react-query';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import IconTopic from '../../assets/icons/ic_topic.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RootStackParamList} from '../../../type';
import courseServices from '../../services/courseServices';
import Spiner from '../../components/Spiner';
import Colors from '../../constants/Colors';
import FontSizes from '../../constants/FontSizes';
import NoData from '../../components/NoData';

type TopicNavigationProp = StackNavigationProp<RootStackParamList, 'Topic'>;
type ListTopicsRouteProp = RouteProp<RootStackParamList, 'ListTopics'>;

export default function ListTopics() {
  const route = useRoute<ListTopicsRouteProp>();
  const {course_id, lesson_id} = route.params;
  const navigation = useNavigation<TopicNavigationProp>();

  const {data, isPending} = useQuery({
    queryKey: ['courseServices.getTopics', course_id, lesson_id],
    queryFn: () => courseServices.getTopics({course_id, lesson_id}),
  });

  if (isPending) return <Spiner />;

  const renderItem = ({item}: {item: CourseDataType}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('Topic', {
          topic_id: item.id,
        })
      }>
      <View
        style={{flexDirection: 'row', flex: 1, gap: 8, alignItems: 'center'}}>
        <IconTopic width={24} height={24} color={Colors.primary} />
        <Text style={styles.cardTitle}>{item.title.rendered}</Text>
      </View>
      <Ionicons name={'chevron-forward'} size={18} color={Colors.ghostWhite} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {data && data.length > 0 ? (
        <FlatList
          data={data}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      ) : (
        <NoData />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  list: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    borderRadius: 8,
  },
  cardTitle: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
    color: Colors.black,
  },
});
