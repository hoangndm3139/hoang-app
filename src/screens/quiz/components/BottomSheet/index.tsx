import React, {forwardRef, useImperativeHandle, useRef} from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Button from '../../../../components/Button';
import Colors from '../../../../constants/Colors';
import {useQuiz} from '../../context/hooks';
import QuestionList from '../QuestionList';
import {getResponsiveFontSize} from '../../../../utils/deviceUtils';

export interface BottomSheetRef {
  toggleBottomSheet: () => void;
}

const BottomSheet = forwardRef<
  BottomSheetRef,
  {visible: boolean; setVisible: any; setIsSubmit: any}
>(({visible, setVisible}, ref) => {
  const {
    questions,
    questionSelected,
    onPrev,
    onNext,
    setSubmitModal,
    isReviewAnswers,
  } = useQuiz();
  const animatedHeight = useRef(new Animated.Value(74)).current;
  const {height} = Dimensions.get('window');
  const newHeight = height * 0.6;

  const isFirstQuestion = questions[0]?.id === questionSelected?.id;
  const isLastQuestion =
    questions[questions.length - 1]?.id === questionSelected?.id;

  const handleVisible = () => {
    Animated.timing(animatedHeight, {
      toValue: visible ? 74 : newHeight,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setVisible(!visible);
  };

  useImperativeHandle(ref, () => ({toggleBottomSheet: handleVisible}));

  const handleSubmitQuiz = () => {
    setSubmitModal(true);
    handleVisible();
  };

  return (
    <Animated.View
      style={[styles.bottomSheet, {height: animatedHeight, zIndex: 2}]}>
      <View style={styles.controlContainer}>
        <View style={styles.content}>
          <TouchableOpacity
            disabled={isFirstQuestion}
            style={styles.buttonOption}
            onPress={onPrev}>
            <Ionicons
              name={'arrow-back-outline'}
              size={18}
              color={!isFirstQuestion ? Colors.royalBlue : Colors.ghostWhite}
            />
            <Text
              style={
                !isFirstQuestion ? styles.activeText : styles.inActiveText
              }>
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonMenu} onPress={handleVisible}>
            <Ionicons name={'grid'} size={18} color={Colors.royalBlue} />
          </TouchableOpacity>

          <TouchableOpacity
            disabled={isLastQuestion}
            style={styles.buttonOption}
            onPress={onNext}>
            <Text
              style={!isLastQuestion ? styles.activeText : styles.inActiveText}>
              Next
            </Text>
            <Ionicons
              name={'arrow-forward-outline'}
              size={18}
              color={!isLastQuestion ? Colors.royalBlue : Colors.ghostWhite}
            />
          </TouchableOpacity>
        </View>

        <View
          style={{
            alignSelf: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 30,
          }}>
          <View style={{flexDirection: 'row', gap: 8}}>
            <Ionicons name={'ellipse'} size={16} color={Colors.ghostWhite} />
            <Text
              style={{
                color: Colors.black,
                fontWeight: '400',
                fontSize: getResponsiveFontSize(14),
              }}>
              Incomplete
            </Text>
          </View>
          <View style={{flexDirection: 'row', gap: 8}}>
            <Ionicons name={'ellipse'} size={16} color={Colors.royalBlue} />
            <Text
              style={{
                color: Colors.black,
                fontWeight: '400',
                fontSize: getResponsiveFontSize(14),
              }}>
              Completed
            </Text>
          </View>
          <View style={{flexDirection: 'row', gap: 8}}>
            <Ionicons name={'ellipse'} size={16} color={Colors.yellow} />
            <Text
              style={{
                color: Colors.black,
                fontWeight: '400',
                fontSize: getResponsiveFontSize(14),
              }}>
              Flagged
            </Text>
          </View>
        </View>
        <QuestionList />
        <TouchableOpacity
          style={{
            padding: 16,
            borderRadius: 6,
            backgroundColor: Colors.primary,
            opacity: isReviewAnswers ? 0.7 : 1,
          }}
          disabled={isReviewAnswers}
          onPress={handleSubmitQuiz}>
          <Text
            style={{
              color: 'white',
              textAlign: 'center',
              fontSize: getResponsiveFontSize(16),
              fontWeight: '500',
            }}>
            Submit
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  bottomSheet: {
    position: 'absolute',
    paddingVertical: 14,
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    bottom: 0,
    alignItems: 'center',
    elevation: 2,
  },

  controlContainer: {gap: 24, paddingBottom: 16, paddingHorizontal: 24},

  content: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  buttonMenu: {
    alignSelf: 'center',
    padding: 8,
    borderRadius: 100,
    backgroundColor: Colors.mintBlue,
  },

  buttonOption: {flexDirection: 'row', gap: 8, alignItems: 'center', width: 80},

  activeText: {color: Colors.royalBlue, fontSize: getResponsiveFontSize(16)},

  inActiveText: {color: Colors.ghostWhite, fontSize: getResponsiveFontSize(16)},
});

export default BottomSheet;
