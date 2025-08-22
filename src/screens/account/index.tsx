import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useMutation} from '@tanstack/react-query';
import React, {useState} from 'react';
import {
  Image,
  Linking,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Config from 'react-native-config';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import {RootStackParamList} from '../../../type';
import logo from '../../assets/images/logo.png';
import CommonModal from '../../components/Modal';
import Colors from '../../constants/Colors';
import {useAuth} from '../../context/authContext';
import authService from '../../services/authServices';
import {RootState} from '../../store';

type TermsAndConditionsNavigationProp = StackNavigationProp<
  RootStackParamList,
  'TermsAndConditions'
>;

const AccountScreen = () => {
  const navigation = useNavigation<TermsAndConditionsNavigationProp>();
  const {logout} = useAuth();
  const user = useSelector((state: RootState) => state.user);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const {mutate: deactiveUser, isPending: isLoading} = useMutation({
    mutationFn: authService.deactiveUser,
    onSuccess: res => {
      handleLogout();
    },
  });

  const handleLogout = async () => {
    logout();
  };

  const handleDeactive = async () => {
    deactiveUser();
  };

  const menuItems = [
    // {
    //   id: 1,
    //   label: 'Account information',
    //   icon: 'person-circle-outline',
    //   color: Colors.black,
    // },
    // { id: 2, label: 'Change password', icon: 'key-outline', color: Colors.black },
    {
      id: 3,
      label: 'Terms and conditions',
      icon: 'document-text-outline',
      color: Colors.black,
      onClick: () => navigation.navigate('TermsAndConditions'),
    },
    {
      id: 4,
      label: 'Privacy policy',
      icon: 'shield-checkmark-outline',
      color: Colors.black,
      onClick: () => navigation.navigate('PrivacyPolicy'),
    },
    {
      id: 5,
      label: 'Contact/ Support',
      icon: 'headset-outline',
      color: Colors.black,
      onClick: () => Linking.openURL('https://www.facebook.com/edoosmart/'),
    },
    {
      id: 6,
      label: 'Feedback',
      icon: 'chatbubble-ellipses-outline',
      color: Colors.black,
      onClick: () => navigation.navigate('Feedback'),
    },
    {
      id: 7,
      label: 'Delete account',
      icon: 'person-remove-outline',
      color: 'red',
      onClick: () => {
        setDeleteModalVisible(true);
      },
    },
    {
      id: 8,
      label: 'Logout',
      icon: 'log-out-outline',
      color: Colors.black,
      onClick: () => {
        setLogoutModalVisible(true);
      },
    },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView style={{flex: 1}}>
        {/* Header */}
        <View style={styles.header}>
          <Image source={logo} style={styles.avatar} />
          <Text style={styles.name}>{user.user_display_name}</Text>
          <Text style={styles.email}>{user.user_email}</Text>
        </View>

        {/* Menu */}
        <View
          style={{
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            backgroundColor: Colors.white,
            paddingHorizontal: 20,
            paddingVertical: 16,
            flex: 1,
            justifyContent: 'space-between',
          }}>
          <View>
            {menuItems.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.onClick}>
                <Ionicons name={item.icon} size={22} color={item.color} />
                <Text style={[styles.menuText, {color: item.color}]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.appVersion}>EdooSmart@{Config.APP_VERSION}</Text>
        </View>

        <CommonModal
          visible={logoutModalVisible}
          setVisible={setLogoutModalVisible}
          title={'Are you sure you want to logout?'}
          showDescription={false}
          buttonOkText="Logout"
          onOk={handleLogout}
        />
        <CommonModal
          visible={deleteModalVisible}
          setVisible={setDeleteModalVisible}
          title={
            <Text>
              Are you sure you want to{' '}
              <Text style={{color: 'red', fontWeight: '700', fontSize: 16}}>
                delete
              </Text>{' '}
              your account?
            </Text>
          }
          showDescription={false}
          buttonOkText="Delete"
          onOk={handleDeactive}
        />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    alignItems: 'center',
    paddingTop: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  editIcon: {
    position: 'absolute',
    bottom: 70,
    right: 130,
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 5,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFE425',
  },
  email: {
    fontSize: 16,
    color: Colors.ghostWhite,
    fontWeight: '600',
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuText: {
    marginLeft: 15,
    fontSize: 16,
  },
  appVersion: {
    alignSelf: 'center',
    color: Colors.gray,
  },
});

export default AccountScreen;
