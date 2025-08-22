import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
} from 'react-native';
import {responsiveFont} from '../../constants/FontSizes';

interface ResponsiveTextProps extends RNTextProps {
  fontSize?: number;
  variant?:
    | 'tiny'
    | 'small'
    | 'regular'
    | 'medium'
    | 'large'
    | 'xlarge'
    | 'xxlarge'
    | 'huge'
    | 'caption'
    | 'body'
    | 'subtitle'
    | 'title'
    | 'heading'
    | 'largeTitle'
    | 'display';
}

const ResponsiveText: React.FC<ResponsiveTextProps> = ({
  fontSize,
  variant,
  style,
  children,
  ...rest
}) => {
  const getTextStyle = () => {
    let computedFontSize = 14; // default

    if (fontSize) {
      computedFontSize = responsiveFont(fontSize);
    } else if (variant) {
      const FontSizes = require('../../constants/FontSizes').default;
      computedFontSize = FontSizes[variant] || 14;
    }

    return [styles.baseText, {fontSize: computedFontSize}, style];
  };

  return (
    <RNText style={getTextStyle()} {...rest}>
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  baseText: {
    // Base text styles có thể được thêm vào đây
  },
});

export default ResponsiveText;
