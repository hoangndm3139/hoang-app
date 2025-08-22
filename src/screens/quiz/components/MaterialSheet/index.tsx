import React, {forwardRef, useImperativeHandle, useRef} from 'react';
import {
  Animated,
  Dimensions,
  PanResponder,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import HtmlView from '../../../../components/HtmlView';
import Colors from '../../../../constants/Colors';
import {useQuiz} from '../../context/hooks';
import NoData from '../../../../components/NoData';

export interface MaterialsSheetRef {
  toggleBottomSheet: () => void;
}

const MaterialsSheet = forwardRef<
  MaterialsSheetRef,
  {visible: boolean; setVisible: any}
>(({visible, setVisible}, ref) => {
  const {quiz} = useQuiz();
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const initialHeight = useRef(0);
  const {height} = Dimensions.get('window');
  const newHeight = height * 0.6;

  const handleVisible = () => {
    Animated.timing(animatedHeight, {
      toValue: visible ? 0 : newHeight,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setVisible(!visible);
  };

  useImperativeHandle(ref, () => ({
    toggleBottomSheet: handleVisible,
  }));

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        initialHeight.current = (animatedHeight as any)._value;
      },
      onPanResponderMove: (e, gestureState) => {
        const calculatedHeight = Math.max(
          0,
          Math.min(height, initialHeight.current - gestureState.dy),
        );
        animatedHeight.setValue(calculatedHeight);
      },
      onPanResponderRelease: (e, gestureState) => {
        const currentHeight = initialHeight.current - gestureState.dy;
        if (currentHeight < 200) {
          Animated.timing(animatedHeight, {
            toValue: 0,
            duration: 300,
            useNativeDriver: false,
          }).start(() => setVisible(false));
        } else if (gestureState.dy < 0) {
          Animated.timing(animatedHeight, {
            toValue: newHeight,
            duration: 300,
            useNativeDriver: false,
          }).start();
        }
      },
    }),
  ).current;

  return (
    <Animated.View
      style={[
        styles.bottomSheet,
        {
          height: animatedHeight,
          zIndex: 1,
        },
      ]}>
      <View style={styles.dragHandle} {...panResponder.panHandlers}>
        <View style={styles.dragIndicator} />
      </View>

      <ScrollView style={styles.content}>
        {quiz.materials ? <HtmlView value={quiz.materials} /> : <NoData />}
      </ScrollView>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  bottomSheet: {
    position: 'absolute',
    width: '100%',
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    bottom: 0,
    alignItems: 'center',
    elevation: 2,
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  dragHandle: {
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragIndicator: {
    width: 40,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ccc',
  },
  content: {
    flex: 1,
    padding: 16,
    width: '100%',
  },
});

export default MaterialsSheet;
