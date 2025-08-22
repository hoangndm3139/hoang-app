import React from 'react';
import {StyleSheet, View, ActivityIndicator} from 'react-native';
import WebView from 'react-native-webview';
import Colors from '../../constants/Colors';
import {RouteProp, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../../../type';

type WebViewRouteProp = RouteProp<RootStackParamList, 'WebView'>;

export default function WebViewScreen() {
  const route = useRoute<WebViewRouteProp>();
  const {url} = route.params;

  return (
    <View style={styles.container}>
      <WebView
        source={{uri: url}}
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
