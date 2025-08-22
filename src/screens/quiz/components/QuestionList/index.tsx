import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import Colors from '../../../../constants/Colors';
import FontSizes from '../../../../constants/FontSizes';
import {useQuiz} from '../../context/hooks';

const QuestionList = () => {
  const {questions, selectQuestion, questionSelected} = useQuiz();

  const renderQuestionItem = ({item}: {item: QuestionType}) => {
    const isAnswer = item.isAnswer;
    const isSelect = item.id === questionSelected?.id;
    const isFlag = item.isFlag;

    return (
      <TouchableOpacity
        style={[
          styles.questionItem,
          isAnswer && styles.answeredItem,
          isSelect && styles.selectedItem,
          isFlag && styles.flagItem,
        ]}
        onPress={() => selectQuestion(item.id)}>
        <Text
          style={[
            styles.questionText,
            (isAnswer || isFlag) && styles.answeredText,
          ]}>
          {item.index}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
      <View style={{flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
        {questions.map(item => (
          <View key={item.id}>{renderQuestionItem({item})}</View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  questionItem: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: Colors.ghostWhite,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
  },

  answeredItem: {
    backgroundColor: Colors.royalBlue,
    borderColor: Colors.royalBlue,
  },

  selectedItem: {
    borderColor: Colors.primary,
  },

  flagItem: {
    backgroundColor: Colors.yellow,
    borderColor: Colors.yellow,
    color: Colors.ghostWhite,
  },

  questionText: {
    fontSize: FontSizes.regular,
    color: Colors.gray,
    fontWeight: 'bold',
  },

  answeredText: {
    color: Colors.ghostWhite,
  },
});

export default QuestionList;
