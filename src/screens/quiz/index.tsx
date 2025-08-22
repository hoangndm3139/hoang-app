import {
  RouteProp,
  useNavigation,
  usePreventRemove,
  useRoute,
} from '@react-navigation/native';
import {useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useSelector} from 'react-redux';
import {RootStackParamList} from '../../../type';
import CommonModal from '../../components/Modal';
import Colors from '../../constants/Colors';
import {RootState} from '../../store';
import BottomSheet, {BottomSheetRef} from './components/BottomSheet';
import MaterialsSheet, {MaterialsSheetRef} from './components/MaterialSheet';
import CompleteQuizModal from './components/Modal/CompleteQuizModal';
import Question from './components/Question';
import Timer from './components/Timer';
import {useQuiz} from './context/hooks';
import {QUESTION_TYPE} from '../../constants/constans';
import Spiner from '../../components/Spiner';
import FontSizes from '../../constants/FontSizes';

type QuizRouteProp = RouteProp<RootStackParamList, 'Quiz'>;
type QuizzesNavigationProp = StackNavigationProp<RootStackParamList, 'Quiz'>;

export default function QuizScreen() {
  const user = useSelector((state: RootState) => state.user);
  const {
    quiz,
    startQuiz,
    showCompleteModal,
    setShowCompleteModal,
    handleReset,
    startQuizData,
    questions,
    submitQuiz,
    submitModal,
    setSubmitModal,
    isSubmitting,
  } = useQuiz();

  const route = useRoute<QuizRouteProp>();
  const {showPopup} = route.params;

  const [visible, setVisible] = useState(true);
  const [bottomVisible, setBottomVisible] = useState(false);
  const [materialsVisible, setMaterialsVisible] = useState(false);
  const [confirmExitVisible, setConfirmExitVisible] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isReset, setIsReset] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const actionRef = useRef<any>(null);
  const bottomSheetRef = useRef<BottomSheetRef>(null);
  const materialsSheetRef = useRef<MaterialsSheetRef>(null);

  const navigation = useNavigation<QuizzesNavigationProp>();

  usePreventRemove(!isSubmit, ({data}) => {
    actionRef.current = data.action;
    setConfirmExitVisible(true);
  });

  const toggleBottomSheet = () => {
    if (bottomSheetRef.current) {
      bottomSheetRef.current.toggleBottomSheet();
    }
  };

  const toggleMaterialsSheet = () => {
    if (materialsSheetRef.current) {
      materialsSheetRef.current.toggleBottomSheet();
    }
  };

  const handleStart = () => {
    setShowCompleteModal(false);
    startQuiz({
      quiz_id: quiz.id,
      user_id: user.user_id,
    });
    setIsStarted(true);
  };

  const handleRetry = () => {
    setIsSubmit(false);
    handleReset();
    setIsReset(true);
    setResetTrigger(prev => prev + 1);
    setShowCompleteModal(false);
    startQuiz({
      quiz_id: quiz.id,
      user_id: user.user_id,
    });
  };

  const handleConfirmExit = () => {
    if (actionRef.current) {
      navigation.dispatch(actionRef.current);
    }
  };

  const closeMenu = () => {
    navigation.setParams({showPopup: false});
  };

  const handleSubmitQuiz = () => {
    const body: QuizRequest = {
      quiz_id: quiz.id,
      user_id: user.user_id,
      activity_id: startQuizData.activity_id,
      results: questions.map((q: QuestionType) => {
        const selectAnswer = q.answer
          .map((value, index) => (value === 1 ? index : -1))
          .filter(index => index !== -1);
        return {
          question_id: q.id,
          answer: q.type === QUESTION_TYPE.ESSAY ? q.essayAnswer : selectAnswer,
        };
      }),
    };
    setIsSubmit(true);
    submitQuiz(body);
  };

  return (
    <View style={styles.container}>
      {bottomVisible && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => toggleBottomSheet()}
        />
      )}

      {isSubmitting && (
        <View style={styles.secondeOverlay}>
          <Spiner size={60} />
        </View>
      )}

      {showPopup && (
        <TouchableOpacity
          style={styles.secondeOverlay}
          onPress={() => closeMenu()}
        />
      )}

      {showPopup && (
        <View style={styles.dropdown}>
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => {
              closeMenu();
              toggleMaterialsSheet();
            }}>
            <Text style={{color: Colors.black}}>Materials</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.content}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            paddingHorizontal: 16,
          }}>
          {quiz.postSetting.quiz_time_limit_enabled === 'on' && (
            <Timer
              isSubmit={isSubmit}
              isStarted={isStarted}
              time={quiz.postSetting.timeLimit}
              resetTrigger={resetTrigger}
            />
          )}
        </View>

        <Question isReset={isReset} />
      </View>

      <BottomSheet
        ref={bottomSheetRef}
        visible={bottomVisible}
        setVisible={setBottomVisible}
        setIsSubmit={setIsSubmit}
      />

      <MaterialsSheet
        ref={materialsSheetRef}
        visible={materialsVisible}
        setVisible={setMaterialsVisible}
      />

      <CommonModal
        visible={visible}
        setVisible={setVisible}
        title={quiz.title}
        description={quiz.content}
        buttonOkText="Start"
        isShowCancelButton={false}
        onOk={handleStart}
        type="start"
      />

      <CommonModal
        visible={confirmExitVisible}
        setVisible={setConfirmExitVisible}
        title="Discard unsaved test?"
        description={
          '<p>You have not submitted your test. Are you sure you want to leave without saving your progress?</p>'
        }
        showDescription
        type="cancel"
        onOk={handleConfirmExit}
      />

      <CommonModal
        visible={submitModal}
        setVisible={setSubmitModal}
        title="Submit Your Quiz?"
        description={
          '<p>Are you sure you want to submit your quiz? Once submitted, you cannot make any changes.</p>'
        }
        showDescription
        buttonOkText="Submit"
        type="submit"
        onOk={handleSubmitQuiz}
      />

      <CompleteQuizModal
        isVisible={showCompleteModal}
        onRetry={handleRetry}
        onCancel={() => {
          navigation.goBack();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.white,
  },

  content: {
    gap: 16,
    width: '100%',
    height: '100%',
    paddingBottom: 16,
  },

  bottomSheetWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },

  text: {
    color: Colors.black,
    fontSize: FontSizes.regular,
  },

  timerWraper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  timerText: {
    fontSize: FontSizes.xlarge,
    fontWeight: 'bold',
    color: 'red',
  },

  questionText: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
    marginBottom: 12,
  },
  optionButton: {
    padding: 12,
    marginBottom: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  selectedOption: {
    backgroundColor: '#e6f7ff',
    borderColor: '#1890ff',
  },
  optionText: {
    fontSize: FontSizes.regular,
    color: '#333',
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

  secondeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 3,
  },

  dropdown: {
    backgroundColor: 'white',
    position: 'absolute',
    right: 0,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    borderRadius: 5,
    width: 150,
    zIndex: 4,
  },

  dropdownItem: {
    padding: 10,
    fontSize: FontSizes.medium,
  },
});
