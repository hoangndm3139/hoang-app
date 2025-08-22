import {Dimensions, Platform} from 'react-native';
import DeviceInfo from 'react-native-device-info';

const {width, height} = Dimensions.get('window');

/**
 * Phát hiện thiết bị iPad
 * @returns boolean - true nếu là iPad
 */
export const isIPad = (): boolean => {
  if (Platform.OS !== 'ios') return false;

  // Kiểm tra theo device type
  const deviceType = DeviceInfo.getDeviceType();
  if (deviceType === 'Tablet') return true;

  // Backup check theo screen size
  const aspectRatio = height / width;
  const isLargeScreen = Math.min(width, height) >= 768;
  const isTabletAspectRatio = aspectRatio > 1.2 && aspectRatio < 1.5;

  return isLargeScreen && isTabletAspectRatio;
};

/**
 * Phát hiện thiết bị tablet Android
 * @returns boolean - true nếu là Android tablet
 */
export const isAndroidTablet = (): boolean => {
  if (Platform.OS !== 'android') return false;

  const deviceType = DeviceInfo.getDeviceType();
  return deviceType === 'Tablet';
};

/**
 * Kiểm tra thiết bị có phải tablet không (iPad hoặc Android tablet)
 * @returns boolean
 */
export const isTablet = (): boolean => {
  return isIPad() || isAndroidTablet();
};

/**
 * Tính toán scale factor cho text dựa trên device type
 * @returns number - scale factor (1.0 cho phone, 1.3 cho tablet)
 */
export const getTextScaleFactor = (): number => {
  return isTablet() ? 1.3 : 1.0;
};

/**
 * Tính toán responsive font size
 * @param baseFontSize - font size cơ bản cho phone
 * @returns number - font size đã scale
 */
export const getResponsiveFontSize = (baseFontSize: number): number => {
  return Math.round(baseFontSize * getTextScaleFactor());
};

/**
 * Thông tin chi tiết về device
 */
export const getDeviceInfo = () => {
  return {
    isTablet: isTablet(),
    isIPad: isIPad(),
    isAndroidTablet: isAndroidTablet(),
    screenWidth: width,
    screenHeight: height,
    textScaleFactor: getTextScaleFactor(),
    deviceType: DeviceInfo.getDeviceType(),
  };
};
