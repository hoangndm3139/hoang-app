import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import logo from '../../../../assets/images/logo.png';
import Colors from '../../../../constants/Colors';
import FontSizes from '../../../../constants/FontSizes';
import useTimeOfDay from '../../../../hooks/useTimeOfDay';
import {RootState} from '../../../../store';

export default function Header() {
  const user = useSelector((state: RootState) => state.user);

  const timeOfDay = useTimeOfDay();

  const getTextWelcome = () => {
    switch (timeOfDay) {
      case 'morning':
        return 'Good morning';
      case 'afternoon':
        return 'Good afternoon';
      case 'night':
        return 'Good evening';
      default:
        return 'Hello';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <TouchableOpacity>
          <Image source={logo} style={styles.logo} />
        </TouchableOpacity>
        <View
          style={{
            justifyContent: 'space-between',
            height: 40,
          }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: 6,
              alignItems: 'center',
            }}>
            <Text style={styles.helloText}>{getTextWelcome()},</Text>
          </View>
          <Text style={[styles.text, {color: '#FFE425'}]}>
            {user?.user_display_name ?? 'CPA Admin'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
  },

  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  logo: {
    width: 44,
    height: 44,
    borderRadius: 100,
    alignSelf: 'center',
  },

  text: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
  },

  helloText: {
    color: Colors.white,
    fontWeight: '500',
    fontSize: FontSizes.regular,
  },
});
