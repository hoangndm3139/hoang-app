import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../constants/Colors';
import FontSizes from '../constants/FontSizes';
import AccountScreen from '../screens/account';
import CourseScreen from '../screens/courses';
import HomeScreen from '../screens/home';
import IconCourse from '../assets/icons/ic_course.svg';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <View style={styles.container}>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: styles.tabBarStyle,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: '#D3D3D3',
          tabBarLabelStyle: styles.tabBarLabelStyle,
        }}>
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerShown: false,
            tabBarIcon: ({color, size}) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Course"
          component={CourseScreen}
          options={{
            title: 'Courses',
            headerStyle: {
              backgroundColor: Colors.primary,
            },
            headerTintColor: Colors.white,
            headerTitleStyle: styles.headerTitleStyle,
            tabBarIcon: ({color, size}) => (
              <IconCourse width={size} height={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Account"
          component={AccountScreen}
          options={{
            headerShown: false,
            tabBarIcon: ({color, size}) => (
              <Ionicons name="person-circle" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBarStyle: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBarLabelStyle: {
    fontSize: FontSizes.small,
    fontWeight: '500',
  },
  headerTitleStyle: {
    fontSize: FontSizes.navigationTitle,
    fontWeight: '600',
  },
});
