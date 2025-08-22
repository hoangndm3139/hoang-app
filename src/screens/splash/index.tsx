import { StyleSheet, View } from 'react-native';
import Spiner from '../../components/Spiner';
import Colors from '../../constants/Colors';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Spiner color={Colors.yellow} size={50} />
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
  },
});
