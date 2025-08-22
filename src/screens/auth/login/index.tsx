import {useState} from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Button from '../../../components/Button';
import {useCommonToast} from '../../../components/Toast';
import Colors from '../../../constants/Colors';
import {useAuth} from '../../../context/authContext';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../type';
import FontSizes from '../../../constants/FontSizes';

export default function LoginScreen() {
  const {login, isLoading} = useAuth();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [userInfo, setUserInfo] = useState({
    email: '',
    password: '',
  });

  const toast = useCommonToast();

  const handlePasswordValidation = (value: string) => {
    setUserInfo({...userInfo, password: value});
  };

  const handleSignIn = async () => {
    if (!userInfo.email || !userInfo.password) {
      toast.error('Something went wrong');
      return;
    }
    await login(userInfo.email, userInfo.password);
  };

  return (
    <View style={{flex: 1, paddingTop: 10, backgroundColor: Colors.primary}}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <View>
              <Image
                source={require('../../../assets/images/logo.png')}
                style={styles.logo}
              />
              <Image
                style={styles.titleTextShape1}
                source={require('../../../assets/onboarding/shape_3.png')}
              />
              <Image
                style={styles.titleTextShape2}
                source={require('../../../assets/onboarding/shape_2.png')}
              />
              <Image
                style={styles.titleShape3}
                source={require('../../../assets/onboarding/shape_6.png')}
              />
            </View>

            <View
              style={{
                backgroundColor: Colors.white,
                paddingVertical: 18,
                borderRadius: 20,
                maxWidth: 500,
                alignSelf: 'center',
                width: '100%',
              }}>
              <Text style={styles.welcomeText}>Log In Now</Text>
              <Text style={styles.descText}>
                Login to your existing account of EdooSmart
              </Text>
              <View style={styles.inputContainer}>
                <View>
                  <TextInput
                    style={styles.input}
                    keyboardType="email-address"
                    value={userInfo.email}
                    placeholder="Username or email address"
                    placeholderTextColor="#BABABA"
                    autoCapitalize="none"
                    onChangeText={value =>
                      setUserInfo({...userInfo, email: value})
                    }
                  />
                  <Ionicons
                    style={{
                      position: 'absolute',
                      left: 26,
                      top: 17.8,
                      height: 20,
                      width: 20,
                    }}
                    name={'mail-outline'}
                    size={20}
                    color="#A1A1A1"
                  />

                  <View style={{marginTop: 15}}>
                    <TextInput
                      style={styles.input}
                      keyboardType="default"
                      secureTextEntry={!isPasswordVisible}
                      defaultValue=""
                      placeholder="********"
                      placeholderTextColor="#BABABA"
                      onChangeText={handlePasswordValidation}
                      autoCapitalize="none"
                    />
                    <TouchableOpacity
                      style={styles.visibleIcon}
                      onPress={() => setPasswordVisible(!isPasswordVisible)}>
                      {isPasswordVisible ? (
                        <Ionicons
                          name="eye-outline"
                          size={20}
                          color="#A1A1A1"
                        />
                      ) : (
                        <Ionicons
                          name="eye-off-outline"
                          size={20}
                          color="#A1A1A1"
                        />
                      )}
                    </TouchableOpacity>

                    <Ionicons
                      style={styles.icon2}
                      name="lock-closed-outline"
                      size={20}
                      color="#A1A1A1"
                    />
                  </View>

                  <View style={styles.button}>
                    <Button
                      onPress={handleSignIn}
                      isDisabled={isLoading}
                      buttonText="Sign In"
                    />
                  </View>

                  <View style={styles.signupRedirect}>
                    <Text style={styles.signupPromptText}>
                      Don't have an account?
                    </Text>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('WebView', {
                          url: 'https://practice.edoosmart.com/register/',
                          title: 'Sign Up',
                        })
                      }>
                      <Text style={styles.signupLinkText}>Sign Up</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.forgotSection}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('WebView', {
                          url: 'https://practice.edoosmart.com/wp-login.php?action=lostpassword',
                          title: 'Forgot Password',
                        })
                      }>
                      <Text style={styles.forgotPasswordText}>
                        Forgot password?
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 16,
  },
  logo: {
    width: 130,
    height: 130,
    borderRadius: 100,
    alignSelf: 'center',
  },
  welcomeText: {
    textAlign: 'center',
    fontSize: FontSizes.largeTitle,
    fontWeight: '500',
    color: Colors.primary,
  },
  descText: {
    textAlign: 'center',
    color: '#494949',
    marginTop: 5,
    fontSize: FontSizes.small,
  },
  inputContainer: {
    marginTop: 30,
    rowGap: 30,
    backgroundColor: Colors.white,
  },
  input: {
    height: 54,
    marginHorizontal: 16,
    borderRadius: 8,
    paddingLeft: 35,
    fontSize: FontSizes.medium,
    backgroundColor: 'white',
    color: Colors.gray,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
  },
  visibleIcon: {
    position: 'absolute',
    right: 30,
    top: 15,
  },
  icon2: {
    position: 'absolute',
    left: 24,
    top: 17.8,
    marginTop: -2,
    height: 20,
    width: 22,
  },
  button: {
    marginHorizontal: 16,
    margin: 20,
  },
  forgotSection: {
    marginTop: 10,
    alignSelf: 'center',
  },
  signupRedirect: {
    flexDirection: 'row',
    marginHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleTextShape1: {
    position: 'absolute',
    left: 75,
    top: 80,
  },
  titleTextShape2: {
    position: 'absolute',
    right: 100,
    top: 96,
  },
  titleShape3: {
    position: 'absolute',
    left: 120,
    top: 130,
  },

  signupPromptText: {
    fontSize: FontSizes.regular,
    color: Colors.gray,
  },

  signupLinkText: {
    fontSize: FontSizes.regular,
    color: Colors.primary,
    marginLeft: 5,
  },

  forgotPasswordText: {
    fontSize: FontSizes.regular,
    color: Colors.primary,
  },
});
