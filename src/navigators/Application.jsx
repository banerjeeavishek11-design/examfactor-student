import React, { useRef, useEffect } from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  DarkTheme,
  NavigationContainer,
  // useNavigationContainerRef,
} from '@react-navigation/native';
import { Colors } from '../theme/Variables';
import {
  AppGuideScreen,
  AssessmentInsights,
  BlogsScreen,
  BookmarkedQuestions,
  Category,
  ChapterWiseFinish,
  ChapterWiseJourneyInstructions,
  ChapterWisePreparation,
  ChapterwiseReport,
  Coins,
  CountdownScreen,
  CouponsDetails,
  CouponsScreen,
  CurrentChapters,
  Practice,
  FinishNEOTestSuccess,
  FinishTestSuccess,
  Forgot,
  Instructions,
  LeaderboardScreen,
  // Login,
  NEOInsights,
  NEOJourney,
  NEOJourneyInstructions,
  PayNowScreen,
  PaymentCompleted,
  PaynowAfterEnroll,
  ProductInfositeAfterEnroll,
  ProductInfositeBeforeEnroll,
  ProductPurchased,
  ProfileDetails,
  Recommended,
  ReportScreen,
  SolutionScreen,
  Startup,
  SubjectInsights,
  SupportScreen,
  Coinhistory,
  TestimonialScreen,
  ScholarShipTestInstruction,
  ScholarShipTestResult,
  BookmarkedQuestionSolution,
  SaptarshiLoginScreen,
  SideBarAuthedScreen,
  PaymentGateway,
  // NotificationTab
  // LoginScreen
} from '../screens';
import { useTheme } from '../hooks';
// import { useFlipper } from '@react-navigation/devtools';
import UnauthorizedStack from './UnauthorizedStack';
import AuthorizecStack from './AuthorizecStack';
import { Assessment, NewStory, SubjectDetailsCarousel } from '../components';
import DiagnosTicsAssessment from '../screens/NEOJourney/DiagnosTicsAssessment';
import PaymentFailure from '../screens/SaptarshiLoginFlow/PaymentFailure';
import Notification from '../screens/Notifications/Notification';
import { setNavigationReference } from '../services/axios.config';
import YourCurrentProgress from '../screens/Report/YourCurrentProgress';

const Stack = createStackNavigator();
// const Stack = createStackNavigator<ApplicationStackParamList>();

// @refresh reset
const ApplicationNavigator = () => {
  // console.log("props", props);
  const { Layout, darkMode } = useTheme();
  // const { colors } = NavigationTheme;

  const navigationRef = useRef();
  // const navigationRef = useNavigationContainerRef();

  useEffect(() => {
    setNavigationReference(navigationRef.current);
  }, []);

  // useFlipper(navigationRef);

  // const linking = {
  //   prefixes: ['examfactor://'],
  // };

  return (
    <SafeAreaView style={[Layout.fill, { backgroundColor: Colors.screenBackgroundColor }]}>
      <NavigationContainer ref={navigationRef} theme={DarkTheme}>
        <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Startup" component={Startup} />
          {/* <Stack.Screen name="Main" component={MainNavigator} /> */}
          <Stack.Screen name="UnauthorizedStack" component={UnauthorizedStack} />
          {/* <Stack.Screen name='Login' component={Login} /> */}
          <Stack.Screen name="Login" component={SaptarshiLoginScreen} />
          <Stack.Screen
            name="Forgot"
            component={Forgot}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen name="PaymentFailureScreen" component={PaymentFailure} />

          {/* <Stack.Screen
            name="Profile"
            component={SidebarUnAuthed}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          /> */}

          <Stack.Screen name="Category" component={Category} />
          <Stack.Screen name="AuthorizecStack" component={AuthorizecStack} />
          <Stack.Screen
            name="Coins"
            component={Coins}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="Coinhistory"
            component={Coinhistory}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="NewStory"
            component={NewStory}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="SubjectDetailsCarousel"
            component={SubjectDetailsCarousel}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
              cardStyle: { backgroundColor: 'white' },
            }}
          />
          <Stack.Screen
            name="CouponsDetails"
            component={CouponsDetails}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="SubjectInsights"
            component={SubjectInsights}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="BookmarkedQuestions"
            component={BookmarkedQuestions}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="BookmarkedQuestionSolution"
            component={BookmarkedQuestionSolution}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="BlogsScreen"
            component={BlogsScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="TestimonialScreen"
            component={TestimonialScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ScholarShipTestInstruction"
            component={ScholarShipTestInstruction}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ScholarShipTestResult"
            component={ScholarShipTestResult}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="NEOInsights"
            component={NEOInsights}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="TestInsights"
            component={AssessmentInsights}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ProductPurchased"
            component={ProductPurchased}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="Recommended"
            component={Recommended}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ProductInfositeBeforeEnroll"
            component={ProductInfositeBeforeEnroll}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ProductInfositeAfterEnroll"
            component={ProductInfositeAfterEnroll}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="PaynowAfterEnroll"
            component={PaynowAfterEnroll}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="CountdownScreen"
            component={CountdownScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="Instructions"
            component={Instructions}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="Assessment"
            component={Assessment}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="FinishTestSuccess"
            component={FinishTestSuccess}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="SolutionScreen"
            component={SolutionScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="NEOJourney"
            component={NEOJourney}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="NEOJourneyInstructions"
            component={NEOJourneyInstructions}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="SideBarAuthedScreen"
            component={SideBarAuthedScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="DiagnosTicsAssessment"
            component={DiagnosTicsAssessment}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="Practice"
            component={Practice}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="FinishNEOTestSuccess"
            component={FinishNEOTestSuccess}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ChapterWisePreparation"
            component={ChapterWisePreparation}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="CurrentChapters"
            component={CurrentChapters}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ChapterWiseJourneyInstructions"
            component={ChapterWiseJourneyInstructions}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ChapterWiseFinish"
            component={ChapterWiseFinish}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="PayNowScreen"
            component={PayNowScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="CouponsScreen"
            component={CouponsScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="PaymentGateway"
            component={PaymentGateway}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="PaymentCompleted"
            component={PaymentCompleted}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ReportScreen"
            component={ReportScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="YourCurrentProgress"
            component={YourCurrentProgress}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ChapterwiseReport"
            component={ChapterwiseReport}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="LeaderboardScreen"
            component={LeaderboardScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="ProfileDetails"
            component={ProfileDetails}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="SupportScreen"
            component={SupportScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />
          <Stack.Screen
            name="AppGuideScreen"
            component={AppGuideScreen}
            options={{
              drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
              drawerContentContainerStyle: { paddingVertical: 20 },
            }}
          />

          <Stack.Screen name="Notification" component={Notification} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

export default ApplicationNavigator;
