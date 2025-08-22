import React from 'react';
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  Linking,
  ActivityIndicator,
} from 'react-native';
import Colors from '../../constants/Colors';
import WebView from 'react-native-webview';

const injectedJavaScript = `
// Chỉ cho phép scroll dọc, không cho phép scroll ngang
document.body.style.touchAction = 'pan-y';
document.body.style.overflowY = 'auto';
document.body.style.overflowX = 'hidden';
document.body.style.webkitOverflowScrolling = 'touch';
document.body.style.height = 'auto';
document.body.style.minHeight = '100vh';
document.body.style.width = '100%';
document.body.style.maxWidth = '100%';
// Vô hiệu hóa text selection
document.body.style.userSelect = 'none';
document.body.style.webkitUserSelect = 'none';
document.body.style.webkitTouchCallout = 'none';
document.body.style.webkitTapHighlightColor = 'transparent';

// Áp dụng cho tất cả elements để đảm bảo không có scroll ngang
document.documentElement.style.overflowX = 'hidden';
document.documentElement.style.maxWidth = '100%';

// Ngăn zoom và pan ngang
const meta = document.querySelector('meta[name="viewport"]');
if (meta) {
  meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
} else {
  const newMeta = document.createElement('meta');
  newMeta.name = 'viewport';
  newMeta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
  document.head.appendChild(newMeta);
}

true;
`;

const TermsAndConditions = () => {
  const webViewRef = React.useRef<WebView>(null);

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{uri: 'https://practice.edoosmart.com/terms-and-conditions/'}}
        style={styles.webview}
        startInLoadingState={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        scalesPageToFit={true}
        scrollEnabled={true}
        bounces={true}
        showsVerticalScrollIndicator={true}
        showsHorizontalScrollIndicator={false}
        onError={syntheticEvent => {
          const {nativeEvent} = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
        }}
        directionalLockEnabled={true}
        injectedJavaScript={injectedJavaScript}
        onMessage={event => {}}
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        )}
        // Chỉ cho phép scroll dọc
        nestedScrollEnabled={true}
        keyboardDisplayRequiresUserAction={false}
        contentInsetAdjustmentBehavior="automatic"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#588CC0',
  },
  subHeading: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '500',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#588CC0',
  },
  subheading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#588CC0',
  },
  text: {
    marginTop: 8,
    lineHeight: 20,
    color: Colors.black,
  },
  listItem: {
    marginLeft: 10,
    marginTop: 6,
    lineHeight: 20,
    color: Colors.black,
  },
  textBold: {
    fontWeight: 'bold',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
});

export default TermsAndConditions;
