import {View, StyleSheet, Image, Text} from 'react-native';
import Colors from '../../../constants/Colors';
import FontSizes from '../../../constants/FontSizes';
import logo from '../../../assets/images/logo.png';
import IconStar from '../../../assets/icons/star.svg';

function FeedbackCard() {
  return (
    <View style={styles.container}>
      <View style={styles.contentHeader}>
        <Image source={logo} style={styles.avatar} />
        <Text style={styles.name}>Mike Nguyen</Text>
      </View>
      <View style={styles.rating}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {[...Array(5)].map((_, index) => (
            <IconStar key={index} height={16} width={16} />
          ))}
        </View>
        <Text style={styles.dateText}>5 days ago</Text>
      </View>
      <Text style={styles.description}>
        Just getting started with the course... but really like the framestorm
        big change. This is letting me look at things...
      </Text>
    </View>
  );
}

export default FeedbackCard;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: Colors.white,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
    gap: 4,
  },

  contentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  avatar: {
    width: 24,
    height: 24,
    borderRadius: 100,
    alignSelf: 'center',
  },

  name: {
    fontSize: FontSizes.regular,
    fontWeight: '700',
    color: Colors.black,
  },

  description: {
    fontSize: FontSizes.small,
    color: Colors.black,
  },

  dateText: {
    color: '#697D95',
    fontSize: FontSizes.tiny,
  },

  contentNumber: {
    fontSize: FontSizes.medium,
    fontWeight: 'bold',
    marginRight: 10,
    color: Colors.black,
  },
  contentTitle: {
    fontSize: FontSizes.medium,
    fontWeight: '500',
    color: Colors.black,
  },
});
