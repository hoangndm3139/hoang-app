import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import Colors from '../../../../../constants/Colors';
import FontSizes from '../../../../../constants/FontSizes';
import {useQuiz} from '../../../context/hooks';
import img_congratulations from '../../../../../assets/images/img_congratulations.png';
import img_failed from '../../../../../assets/images/img_failed_test.jpg';

const CompleteQuizModal = ({isVisible, onRetry, onCancel}: any) => {
  const {setShowCompleteModal, setIsReviewAnswers, resultQuiz} = useQuiz();
  const isPass = resultQuiz?.data.pass;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {isPass ? (
            <Image
              source={img_congratulations}
              style={{width: 220, height: 100}}
            />
          ) : (
            <Image source={img_failed} style={{width: 120, height: 100}} />
          )}
          <Text style={styles.description}>
            {isPass
              ? 'Great effort! You’ve successfully finished this quiz. Feel free to leave and explore other quizzes to test your knowledge further.'
              : 'You did not pass the quiz. Would you like to try again?'}
          </Text>

          <View
            style={{
              backgroundColor: '#135448',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              paddingVertical: 10,
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
            }}>
            <Text style={styles.scoreHeaderText}>
              Your score: {resultQuiz?.data.earned_percentage ?? 0}%
            </Text>
          </View>
          <View
            style={{
              backgroundColor: '#F5F7F9',
              width: '100%',
              justifyContent: 'center',
              alignItems: 'baseline',
              paddingVertical: 10,
              borderBottomLeftRadius: 8,
              borderBottomRightRadius: 8,
            }}>
            <View
              style={{
                width: '100%',
                justifyContent: 'center',
                alignItems: 'baseline',
                paddingVertical: 10,
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
                flexDirection: 'row',
              }}>
              <Text style={styles.scoreMainText}>
                {resultQuiz?.data.earned_points ?? 0}
                {'/'}
                {resultQuiz?.data.total_points ?? 0}{' '}
              </Text>
              <Text style={styles.pointsText}>
                {(resultQuiz?.data.total_points ?? 0) > 1 ? 'points' : 'point'}
              </Text>
            </View>

            <TouchableOpacity
              style={{alignSelf: 'center'}}
              onPress={() => {
                setShowCompleteModal(false);
                setIsReviewAnswers(true);
              }}>
              <Text style={styles.reviewAnswersText}>Review Answers</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            {isPass ? (
              <TouchableOpacity
                style={[styles.button, styles.buttonOk]}
                onPress={onCancel}>
                <Text style={styles.textStyle}>Back to quizzes</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  style={[styles.button, styles.buttonCancel]}
                  onPress={onCancel}>
                  <Text style={styles.textCancel}>Leave</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.buttonOk]}
                  onPress={onRetry}>
                  <Text style={styles.textStyle}>Retry</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: FontSizes.xlarge,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.black,
  },
  description: {
    fontSize: FontSizes.small,
    textAlign: 'center',
    marginBottom: 20,
    color: '#494949',
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    width: '100%',
    marginTop: 30,
  },
  button: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    elevation: 2,
    minWidth: 90,
    flex: 1,
  },
  buttonCancel: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  buttonOk: {backgroundColor: Colors.primary},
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
  scoreHeaderText: {
    color: Colors.white,
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
  scoreMainText: {
    color: Colors.primary,
    fontWeight: '500',
    fontSize: FontSizes.xxlarge,
  },
  pointsText: {
    color: Colors.primary,
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
  reviewAnswersText: {
    color: Colors.primary,
    fontSize: FontSizes.regular,
  },
});

export default CompleteQuizModal;
