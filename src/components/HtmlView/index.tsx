import {StyleSheet, Dimensions, View, Image} from 'react-native';
import HTMLView from 'react-native-htmlview';
import Colors from '../../constants/Colors';
import FontSizes from '../../constants/FontSizes';

function HtmlView({value, customStyle}: {value: string; customStyle?: any}) {
  const screenWidth = Dimensions.get('window').width;
  const containerPadding = 32; // 16 * 2 (padding left và right của container)
  const imageWidth = screenWidth - containerPadding;

  const cleanContent = (html: string) => {
    if (!html) return '';

    // Xử lý thẻ img và lấy width/height
    let cleanHtml = html.replace(
      /<img[^>]*src="([^"]*)"[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*>/g,
      (match, src, width, height) => {
        return `<img src="${src}" width="${width}" height="${height}" />`;
      },
    );

    // Xử lý các thẻ img không có width/height
    cleanHtml = cleanHtml.replace(
      /<img[^>]*src="([^"]*)"[^>]*>/g,
      (match, src) => {
        if (!match.includes('width=')) {
          return `<img src="${src}" width="800" height="600" />`; // Default size
        }
        return match;
      },
    );

    // Bước 1: Chuẩn hóa các thẻ ul và li
    cleanHtml = cleanHtml
      .replace(/(<\/?(?:ul|li|ol)[^>]*>)\s*/g, '$1')
      .replace(/\s*(<\/?(?:ul|li|ol)[^>]*>)/g, '$1')
      .replace(/(<\/li>)\s*(<li>)/g, '$1$2');

    // Bước 2: Xử lý các thẻ khác và khoảng trống
    cleanHtml = cleanHtml
      .replace(/<br\s*\/?>\s*<br\s*\/?>/gi, '<br/>')
      .replace(/(<br\s*\/?>\s*)+/gi, '<br/>')
      .replace(/>\s+</g, '><')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/\s{2,}/g, ' ')
      .trim();

    // Bước 3: Thêm xuống dòng cho ul và li
    cleanHtml = cleanHtml
      .replace(/(<\/li>)(<li>)/g, '$1\n$2')
      .replace(/(<ul[^>]*>)(<li>)/g, '$1\n$2')
      .replace(/(<\/li>)(<\/ul>)/g, '$1\n$2');

    return cleanHtml;
  };

  const mergedStyles = StyleSheet.create({
    p: {
      color: Colors.black,
      marginBottom: 8,
      lineHeight: FontSizes.regular * 1.4, // Dynamic line height
      fontSize: FontSizes.regular,
      ...customStyle?.p,
    },
    a: {
      color: Colors.primary,
      lineHeight: FontSizes.regular * 1.4,
      textDecorationLine: 'underline',
      fontSize: FontSizes.regular,
      ...customStyle?.a,
    },
    h2: {
      color: Colors.black,
      fontSize: FontSizes.xlarge,
      lineHeight: FontSizes.xlarge * 1.2,
      fontWeight: '500',
      marginVertical: 8,
      ...customStyle?.h2,
    },
    strong: {
      fontWeight: '500',
      color: Colors.black,
      lineHeight: FontSizes.regular * 1.4,
      fontSize: FontSizes.regular,
      ...customStyle?.strong,
    },
    ol: {
      color: Colors.black,
      marginLeft: 12,
      marginBottom: 8,
      lineHeight: FontSizes.regular * 1.4,
      fontSize: FontSizes.regular,
      ...customStyle?.ol,
    },
    ul: {
      color: Colors.black,
      marginLeft: 12,
      marginBottom: 8,
      lineHeight: FontSizes.regular * 1.4,
      fontSize: FontSizes.regular,
      ...customStyle?.ul,
    },
    li: {
      color: Colors.black,
      marginBottom: 4,
      marginLeft: 12,
      lineHeight: FontSizes.regular * 1.4,
      fontSize: FontSizes.regular,
      ...customStyle?.li,
    },
  });

  return (
    <HTMLView
      value={cleanContent(value)}
      stylesheet={mergedStyles}
      paragraphBreak={'\n'}
      lineBreak={'\n'}
      addLineBreaks={false}
      renderNode={(node, index, siblings, parent, defaultRenderer) => {
        if (node.name === 'img') {
          const width = parseInt(node.attribs.width) || 800;
          const height = parseInt(node.attribs.height) || 600;
          const aspectRatio = width / height;
          const imageHeight = imageWidth / aspectRatio;

          return (
            <View key={index}>
              <Image
                source={{uri: node.attribs.src}}
                style={{
                  width: imageWidth,
                  height: imageHeight,
                  resizeMode: 'contain',
                }}
              />
            </View>
          );
        }
      }}
    />
  );
}

export default HtmlView;
