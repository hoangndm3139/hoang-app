import { ActivityIndicator, View } from 'react-native';
import Colors from '../../constants/Colors';

export default function Spiner({
  size = 'large',
  color = Colors.primary,
}: {
  size?: number | 'small' | 'large';
  color?: string;
}) {
  return (
    <View style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}
