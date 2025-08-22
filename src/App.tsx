import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import React, {useEffect} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {enableScreens} from 'react-native-screens';
import {ToastProvider} from 'react-native-toast-notifications';
import {Provider} from 'react-redux';
import {CustomToastProvider} from './components/Toast';
import {AuthProvider} from './context/authContext';
import RootNavigator from './navigators';
import store from './store';
import messaging from '@react-native-firebase/messaging';
import {Alert, PermissionsAndroid, Platform} from 'react-native';

enableScreens();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 0,
      staleTime: 60 * 1000,
      refetchOnMount: 'always',
      refetchOnWindowFocus: false,
    },
  },
});

async function requestUserPermission() {
  if (Platform.OS === 'ios') {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  } else if (Platform.OS === 'android') {
    // Dành cho Android 13 (API 33) trở lên
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('You can use the notifications');
      } else {
        console.log('Notification permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  }
}

export default function App() {
  useEffect(() => {
    // --- BƯỚC 1: YÊU CẦU QUYỀN ---
    requestUserPermission();

    // --- BƯỚC 2: LẤY FCM TOKEN ---
    messaging()
      .getToken()
      .then(token => {
        console.log('FCM Token:', token);
        // Gửi token này về server của bạn để lưu lại
        // sendTokenToServer(token);
      });

    // Lắng nghe sự kiện token được làm mới
    const unsubscribeTokenRefresh = messaging().onTokenRefresh(token => {
      console.log('New FCM Token:', token);
      // Gửi token mới về server
      // sendTokenToServer(token);
    });

    // --- BƯỚC 3: LẮNG NGHE THÔNG BÁO ---

    // 3.1. Xử lý khi app đang ở trạng thái tiền cảnh (foreground)
    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
      console.log(
        'A new FCM message arrived in foreground!',
        JSON.stringify(remoteMessage),
      );
      // Hiển thị thông báo ngay trong app (ví dụ: dùng Alert hoặc một component tùy chỉnh)
      Alert.alert(
        remoteMessage.notification?.title || 'No title',
        remoteMessage.notification?.body || 'No body',
      );
    });

    // 3.2. Xử lý khi người dùng nhấn vào thông báo (app đang ở nền hoặc đã thoát)
    // Khi app đang ở nền (background)
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage,
      );
      // Điều hướng đến màn hình cụ thể dựa trên dữ liệu của thông báo
      // e.g., navigation.navigate(remoteMessage.data.screen)
    });

    // Khi app đã bị thoát (quit/killed)
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage,
          );
        }
      });

    // Hàm dọn dẹp khi component unmount
    return () => {
      unsubscribeTokenRefresh();
      unsubscribeOnMessage();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <ToastProvider
            duration={2000}
            animationType="slide-in"
            placement="top"
            offset={30}>
            <CustomToastProvider>
              <AuthProvider>
                <RootNavigator />
              </AuthProvider>
            </CustomToastProvider>
          </ToastProvider>
        </Provider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
