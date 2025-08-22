import React, {useRef, useEffect} from 'react';
import {View, StyleSheet, Animated, useWindowDimensions} from 'react-native';
import Colors from '../../../constants/Colors';

export default function DummyCourseCard() {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const {width} = useWindowDimensions();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.6,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulseAnim]);

  return (
    <View style={styles.card}>
      <Animated.View style={[styles.imagePlaceholder, {opacity: pulseAnim}]} />

      <View style={styles.content}>
        <Animated.View
          style={[
            styles.skeletonText,
            {width: width * 0.4, height: 16, opacity: pulseAnim},
          ]}
        />
        <Animated.View
          style={[
            styles.skeletonText,
            {width: width * 0.2, height: 14, opacity: pulseAnim, marginTop: 8},
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    marginLeft: 12,
    borderRadius: 12,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  imagePlaceholder: {
    height: 100,
    backgroundColor: '#EFEFEF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  content: {
    padding: 12,
    display: 'flex',
    justifyContent: 'space-between',
    height: 100,
  },
  skeletonText: {
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
  },
});
