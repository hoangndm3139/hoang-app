import {DefaultTheme, NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RootStackParamList} from '../../type';
import Colors from '../constants/Colors';
import FontSizes from '../constants/FontSizes';
import {useAuth} from '../context/authContext';
import AccountScreen from '../screens/account';
import LoginScreen from '../screens/auth/login';
import CourseDetailScreen from '../screens/courseDetail';
import LessonScreen from '../screens/lesson';
import QuizScreen from '../screens/quiz';
import QuizStatistics from '../screens/quizStatistics';
import QuizStatisticsDetail from '../screens/quizStatisticsDetail';
import {QuizProvider} from '../screens/quiz/context/provider';
import SplashScreen from '../screens/splash';
import TopicScreen from '../screens/topic';
import ListTopicsScreen from '../screens/lesson/Topics';
import ListQuizzesScreen from '../screens/lesson/Quizzes';
import BottomTabs from './BottomTabs';
import EnrolledCourseScreen from '../screens/enrolledCourses';
import TermsAndConditions from '../screens/termAndCondition';
import PrivacyPolicy from '../screens/privacyPolicy';
import Feedback from '../screens/feedback';
import {decode} from 'html-entities';
import WebViewScreen from '../components/WebViewScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.white,
    primary: Colors.primary,
    color: Colors.black,
  },
};

const QuizScreenWrapper = () => {
  return (
    <QuizProvider>
      <QuizScreen />
    </QuizProvider>
  );
};

const RootNavigator = () => {
  const {isSignedIn, isLoadApp} = useAuth();

  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator>
        {isLoadApp ? (
          <Stack.Screen
            name="Splash"
            component={SplashScreen}
            options={{headerShown: false}}
          />
        ) : !isSignedIn ? (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="WebView"
              component={WebViewScreen}
              options={({route}) => ({
                title: route.params.title || '',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Main"
              component={BottomTabs}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="EnrolledCourses"
              component={EnrolledCourseScreen}
              options={{
                title: 'My Courses',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              }}
            />
            <Stack.Screen
              name="CourseDetail"
              component={CourseDetailScreen}
              options={{
                title: 'Course Detail',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              }}
            />
            <Stack.Screen
              name="Lesson"
              component={LessonScreen}
              options={({route}) => ({
                title: decode(route.params.title),
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
            <Stack.Screen
              name="ListTopics"
              component={ListTopicsScreen}
              options={({route}) => ({
                title: 'Topics',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
            <Stack.Screen
              name="ListQuizzes"
              component={ListQuizzesScreen}
              options={({route}) => ({
                title: 'Quizzes',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
            <Stack.Screen
              name="Topic"
              component={TopicScreen}
              options={({route}) => ({
                title: route.params.title,
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
            <Stack.Screen
              name="Account"
              component={AccountScreen}
              options={{
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              }}
            />
            <Stack.Screen
              name="Quiz"
              component={QuizScreenWrapper}
              options={({route, navigation}) => ({
                title: route.params.title,
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
                headerRight: () => (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.setParams({showPopup: !route.params.showPopup})
                    }>
                    <Ionicons
                      name="ellipsis-vertical"
                      size={24}
                      color={Colors.white}
                    />
                  </TouchableOpacity>
                ),
              })}
            />
            <Stack.Screen
              name="TermsAndConditions"
              component={TermsAndConditions}
              options={{
                title: 'Terms And Conditions',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              }}
            />
            <Stack.Screen
              name="PrivacyPolicy"
              component={PrivacyPolicy}
              options={{
                title: 'Privacy Policy',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              }}
            />
            <Stack.Screen
              name="Feedback"
              component={Feedback}
              options={{
                title: 'Feedback',
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              }}
            />
            <Stack.Screen
              name="QuizStatistics"
              component={QuizStatistics}
              options={({route}) => ({
                title: route.params.title,
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
            <Stack.Screen
              name="QuizStatisticsDetail"
              component={QuizStatisticsDetail}
              options={({route}) => ({
                title: route.params.title,
                headerStyle: {
                  backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.white,
                headerBackButtonDisplayMode: 'minimal',
                headerTitleStyle: {
                  fontSize: FontSizes.navigationTitle,
                },
              })}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
