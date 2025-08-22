import {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import CommonModal from '../../../../components/Modal';
import {useQuiz} from '../../context/hooks';
import {useNavigation} from '@react-navigation/native';
import {QuizzesNavigationProp} from '../../../lesson';
import IconClock from '../../../../assets/icons/ic_clock.svg';
import Colors from '../../../../constants/Colors';
import FontSizes from '../../../../constants/FontSizes';

const Timer = ({
  isStarted,
  time,
  resetTrigger,
  isSubmit,
}: {
  isStarted: boolean;
  time: number;
  resetTrigger: number;
  isSubmit: boolean;
}) => {
  const navigation = useNavigation<QuizzesNavigationProp>();

  const [timeLeft, setTimeLeft] = useState(time);
  const [visible, setVisible] = useState(false);
  const {handleSubmitQuiz} = useQuiz();

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  useEffect(() => {
    setTimeLeft(time);
  }, [resetTrigger, time]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (isStarted && !isSubmit) {
      timer = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            clearInterval(timer!);
            setVisible(true);
            handleSubmitQuiz();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isStarted, isSubmit]);

  return (
    <View style={styles.timerWraper}>
      <IconClock width={32} height={32} color={Colors.primary} />
      <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
      <CommonModal
        visible={visible}
        setVisible={setVisible}
        title="Time's Up!"
        description="The allotted time for this test has expired. Your progress will be automatically submitted. Thank you for completing the test!"
        isShowCancelButton={false}
        onOk={() => {
          navigation.goBack();
        }}
        buttonOkText="Leave"
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
});

export default Timer;
