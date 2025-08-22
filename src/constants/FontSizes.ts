import {getResponsiveFontSize} from '../utils/deviceUtils';

/**
 * Base font sizes (cho phone)
 */
const baseFontSizes = {
  // Text sizes
  tiny: 10,
  small: 12,
  regular: 14,
  medium: 16,
  large: 18,
  xlarge: 20,
  xxlarge: 24,
  huge: 28,

  // Specific use cases
  caption: 12,
  body: 14,
  subtitle: 16,
  title: 18,
  heading: 20,
  largeTitle: 24,
  display: 28,

  // Button text
  buttonSmall: 12,
  buttonMedium: 14,
  buttonLarge: 16,

  // Navigation
  tabBar: 10,
  navigationTitle: 16,
} as const;

/**
 * Responsive font sizes - tự động scale dựa trên device type
 */
export const FontSizes = {
  // Text sizes
  tiny: getResponsiveFontSize(baseFontSizes.tiny),
  small: getResponsiveFontSize(baseFontSizes.small),
  regular: getResponsiveFontSize(baseFontSizes.regular),
  medium: getResponsiveFontSize(baseFontSizes.medium),
  large: getResponsiveFontSize(baseFontSizes.large),
  xlarge: getResponsiveFontSize(baseFontSizes.xlarge),
  xxlarge: getResponsiveFontSize(baseFontSizes.xxlarge),
  huge: getResponsiveFontSize(baseFontSizes.huge),

  // Specific use cases
  caption: getResponsiveFontSize(baseFontSizes.caption),
  body: getResponsiveFontSize(baseFontSizes.body),
  subtitle: getResponsiveFontSize(baseFontSizes.subtitle),
  title: getResponsiveFontSize(baseFontSizes.title),
  heading: getResponsiveFontSize(baseFontSizes.heading),
  largeTitle: getResponsiveFontSize(baseFontSizes.largeTitle),
  display: getResponsiveFontSize(baseFontSizes.display),

  // Button text
  buttonSmall: getResponsiveFontSize(baseFontSizes.buttonSmall),
  buttonMedium: getResponsiveFontSize(baseFontSizes.buttonMedium),
  buttonLarge: getResponsiveFontSize(baseFontSizes.buttonLarge),

  // Navigation
  tabBar: getResponsiveFontSize(baseFontSizes.tabBar),
  navigationTitle: getResponsiveFontSize(baseFontSizes.navigationTitle),
} as const;

/**
 * Helper function để lấy responsive font size cho bất kỳ size nào
 * @param size - font size cơ bản
 * @returns responsive font size
 */
export const responsiveFont = (size: number): number => {
  return getResponsiveFontSize(size);
};

export default FontSizes;
