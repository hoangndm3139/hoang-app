import React from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Colors from '../../constants/Colors';
import FontSizes from '../../constants/FontSizes';

export default function Button({
  buttonText,
  onPress,
  isDisabled,
}: {
  buttonText: string;
  onPress: () => void;
  isDisabled?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.button, {opacity: isDisabled ? 0.7 : 1}]}
      disabled={isDisabled}
      onPress={onPress}>
      {isDisabled ? (
        <ActivityIndicator size="small" color={'white'} />
      ) : (
        <Text style={styles.buttonText}>{buttonText}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: FontSizes.buttonMedium,
    fontWeight: '500',
  },
});
