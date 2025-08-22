import {Alert, PermissionsAndroid} from 'react-native';
import {useEffect} from 'react';
import messaging from '@react-native-firebase/messaging';

const requestNotificationPermission = async () => {
  const granted = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
  );
  if (granted === PermissionsAndroid.RESULTS.GRANTED) {
    console.log('Notification permission granted');
    requestToken();
  } else {
    Alert.alert('Notification permission denied');
    console.log('Notification permission denied');
  }
};

const requestToken = async () => {
  try {
    await messaging().registerDeviceForRemoteMessages();
    const token = await messaging().getToken();
    console.log('FCM Token', token);
  } catch (error) {
    console.log('Error getting token', error);
  }
};

export const useNotification = () => {
  useEffect(() => {
    requestNotificationPermission();
  }, []);
};
