import React from 'react';
import {StyleSheet, View, ActivityIndicator} from 'react-native';
import WebView from 'react-native-webview';
import Colors from '../../constants/Colors';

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

export default function Feedback() {
  const webViewRef = React.useRef<WebView>(null);

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{uri: 'https://forms.gle/amnBwc2Z3Qpwrehk6'}}
        style={styles.webview}
        startInLoadingState={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        scalesPageToFit={true}
        scrollEnabled={true}
        bounces={false}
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
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  webview: {
    flex: 1,
    width: '100%',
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
