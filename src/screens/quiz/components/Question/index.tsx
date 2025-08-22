import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HtmlView from '../../../../components/HtmlView';
import Colors from '../../../../constants/Colors';
import {useQuiz} from '../../context/hooks';
import IconBook from '../../../../assets/icons/ic_book.svg';
import FontSizes from '../../../../constants/FontSizes';

const Question = ({isReset}: {isReset: boolean}) => {
  const {
    quiz,
    questionSelected,
    toggleFlag,
    handleSelectOption,
    handleChangeEssayAnswer,
    isReviewAnswers,
  } = useQuiz();
  const [text, setText] = useState('');
  const [checkedMap, setCheckedMap] = useState<{[key: string]: boolean}>({});

  useEffect(() => {
    if (isReset && questionSelected) {
      setText('');
      setCheckedMap(prev => ({...prev, [questionSelected.id]: false}));
    }
  }, [isReset, questionSelected]);

  useEffect(() => {
    if (isReset) {
      setText('');
    }
  }, [isReset]);

  if (!questionSelected) return;

  const isChecked = checkedMap[questionSelected.id] || isReviewAnswers;

  const handleCheck = () => {
    setCheckedMap(prev => ({...prev, [questionSelected.id]: true}));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.questionContainer}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text style={styles.questionText}>
            Question {questionSelected.index}:
          </Text>
          <TouchableOpacity onPress={() => toggleFlag(questionSelected.id)}>
            <Ionicons
              name={'bookmark'}
              size={24}
              color={
                questionSelected.isFlag ? Colors.yellow : Colors.ghostWhite
              }
            />
          </TouchableOpacity>
        </View>
        <HtmlView
          value={questionSelected.question}
          customStyle={{p: {fontWeight: '500'}}}
        />
        <View style={styles.optionWrapper}>
          {questionSelected.type === 'single' ||
          questionSelected.type === 'multiple' ? (
            <>
              {questionSelected.options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.optionButton,
                    questionSelected.answer[index] === 1 &&
                      styles.selectedOption,
                    isChecked && option.isCorrect && styles.correctOption,
                  ]}
                  onPress={() =>
                    handleSelectOption(questionSelected.id, index)
                  }>
                  <Text style={styles.optionText}>{option.text}</Text>
                </TouchableOpacity>
              ))}
            </>
          ) : (
            <TextInput
              style={styles.input}
              value={text}
              placeholder="Type your answer here..."
              placeholderTextColor="#BABABA"
              multiline
              onChangeText={(text: string) => {
                setText(text);
                handleChangeEssayAnswer(questionSelected.id, text);
              }}
              scrollEnabled
            />
          )}
        </View>
        {isChecked && questionSelected.correctMessage && (
          <View
            style={{backgroundColor: '#ECF1F8', padding: 12, borderRadius: 8}}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-end',
                gap: 8,
                marginBottom: 8,
              }}>
              <IconBook />
              <Text style={styles.explanationText}>Explanation:</Text>
            </View>
            <HtmlView value={questionSelected.correctMessage} />
          </View>
        )}

        {quiz?.postSetting?.quizModus_single_feedback === 'each' && (
          <TouchableOpacity
            style={{
              padding: 8,
              borderRadius: 6,
              backgroundColor: Colors.primary,
              width: 100,
              alignSelf: 'center',
              opacity: isChecked ? 0.7 : 1,
            }}
            disabled={isChecked}
            onPress={handleCheck}>
            <Text style={styles.checkButtonText}>Check</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},

  questionContainer: {padding: 16, gap: 16, paddingBottom: 80},
  questionText: {
    color: Colors.primary,
    fontSize: FontSizes.medium,
    fontWeight: '700',
  },

  optionWrapper: {gap: 4},

  optionButton: {
    padding: 12,
    marginBottom: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    backgroundColor: Colors.white,
    elevation: 1,
  },

  optionText: {color: Colors.black, fontSize: FontSizes.regular},

  selectedOption: {backgroundColor: '#e6f7ff', borderColor: Colors.primary},

  correctOption: {backgroundColor: '#EBFEFA', borderColor: '#29B59A'},

  input: {
    borderRadius: 8,
    fontSize: FontSizes.medium,
    backgroundColor: 'white',
    color: Colors.black,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    height: 350,
    padding: 12,
    textAlignVertical: 'top',
  },

  explanationText: {
    fontWeight: '500',
    fontSize: FontSizes.regular,
    color: Colors.black,
  },

  checkButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
});

export default Question;
