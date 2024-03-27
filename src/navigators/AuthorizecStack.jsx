import { StyleSheet, Text, View, Dimensions } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabNavigator from './TabNavigator/BottomTabNavigator';
import {
  NotificationTab,
  AppGuideScreen,
  AssessmentInsights,
  BlogsScreen,
  BookmarkedQuestions,
  ChapterWiseJourneyInstructions,
  ChapterWisePreparation,
  ChapterwiseReport,
  Coins,
  CountdownScreen,
  CouponsDetails,
  CurrentChapters,
  Practice,
  FinishNEOTestSuccess,
  FinishTestSuccess,
  Home,
  Instructions,
  LandingAssessment,
  LandingPractice,
  LeaderboardScreen,
  NEOInsights,
  NEOJourney,
  NEOJourneyInstructions,
  PayNowScreen,
  PaynowAfterEnroll,
  ProductInfositeAfterEnroll,
  ProductInfositeBeforeEnroll,
  ProductPurchased,
  ProfileDetails,
  Recommended,
  ReportScreen,
  SideBarAuthedScreen,
  SolutionScreen,
  SubjectInsights,
  SupportScreen,
} from '../screens';
import { Assessment, NewStory } from '../components';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const AuthorizecStack = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerStyle: {
          // width: Dimensions.get('window').width * 0.9,
          width: Dimensions.get('window').width,
        },
        swipeEnabled: false,
      }}
      drawerContent={(props) => <SideBarAuthedScreen {...props} />}
    >
      {/* <Stack.Navigator  screenOptions={{ headerShown: false }}> */}
      <Stack.Screen
        name="BottomTabNavigator"
        component={BottomTabNavigator}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />

      <Stack.Screen
        name="Home"
        component={Home}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />

      {/* <Stack.Screen
        name="NotificationTab"
        component={NotificationTab}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      /> */}
      
      <Stack.Screen
        name="LandingAssessment"
        component={LandingAssessment}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="LandingPractice"
        component={LandingPractice}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
    </Drawer.Navigator>
  );
};

export default AuthorizecStack;

const styles = StyleSheet.create({});
