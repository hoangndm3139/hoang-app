import {Image, StyleSheet, View, Dimensions} from 'react-native';
import Swiper from 'react-native-swiper';
import banner_2 from '../../../../assets/banner/banner_2.jpg';
import banner_3 from '../../../../assets/banner/banner_3.jpg';
import banner_4 from '../../../../assets/banner/banner_4.jpg';
import banner_5 from '../../../../assets/banner/banner_5.jpg';
import banner_6 from '../../../../assets/banner/banner_6.jpg';
import banner_7 from '../../../../assets/banner/banner_7.jpg';
import banner_8 from '../../../../assets/banner/banner_8.jpg';

const {width} = Dimensions.get('window');

const bannerData: BannerDataTypes[] = [
  {
    bannerImageUrl: banner_2,
  },
  {
    bannerImageUrl: banner_3,
  },
  {
    bannerImageUrl: banner_4,
  },
  {
    bannerImageUrl: banner_5,
  },
  {
    bannerImageUrl: banner_6,
  },
  {
    bannerImageUrl: banner_7,
  },
  {
    bannerImageUrl: banner_8,
  },
];

export default function HomeBannerSlider() {
  return (
    <View style={styles.container}>
      <Swiper
        height={width * 0.5} // Chiều cao tương đối với chiều rộng màn hình
        showsPagination={false}
        autoplay={true}
        autoplayTimeout={5}>
        {bannerData.map((item: BannerDataTypes, index: number) => (
          <View key={index} style={styles.slide}>
            <Image
              source={item.bannerImageUrl!}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        ))}
      </Swiper>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 8,
  },
  slide: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden', // Đảm bảo borderRadius hoạt động với image
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
});
