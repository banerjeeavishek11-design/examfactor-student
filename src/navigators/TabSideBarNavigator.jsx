import { Text, View, Image } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import React from 'react';
import { useTheme } from '../hooks';
import { Home, LandingAssessment, LandingPractice } from '../screens';
import { moderateScale, ScaledSheet } from 'react-native-size-matters';
import { Colors } from '../theme/Variables';

const TabSideBarNavigator = () => {
  const { Images, Fonts } = useTheme();
  const Drawer = createDrawerNavigator();
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomSideBar {...props} />}
      screenOptions={{
        drawerType: 'permanent',
        drawerPosition: 'left',
        headerShown: false,
        drawerActiveBackgroundColor: '#191924',
        drawerActiveTintColor: Colors.buttonTextColor,
        drawerInactiveTintColor: 'rgba(255, 255, 255, 0.5)',
        drawerLabelStyle: [Fonts.fontSizeTiny, { marginLeft: moderateScale(-13) }],
        drawerStyle: {
          backgroundColor: Colors.memberTookTestCardBackgroundColor,
          width: moderateScale(160),
        },
        drawerItemStyle: {
          borderRadius: moderateScale(40),
          // height: moderateScale(44),
          width: moderateScale(140),
          overflow: 'hidden',
        },
      }}
    >
      <Drawer.Screen
        name="HomeTab"
        component={Home}
        options={{
          title: 'Home',
          drawerIcon: ({ focused }) => (
            <Image
              source={Images.tabBar.home}
              style={[
                styles.drawerIcons,
                {
                  tintColor: focused ? Colors.buttonTextColor : Colors.white,
                },
              ]}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="PracticeTab"
        component={LandingPractice}
        options={{
          title: 'Practice',
          drawerIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? Images.practiceJourney.practiceActive
                  : Images.practiceJourney.practiceInActive
              }
              style={styles.drawerIcons}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="AssessmentTab"
        component={LandingAssessment}
        options={{
          title: 'Class Work',
          drawerIcon: ({ focused }) => (
            <Image
              source={Images.tabBar.assessment}
              style={[
                styles.drawerIcons,
                {
                  tintColor: focused ? Colors.buttonTextColor : Colors.white,
                },
              ]}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

const CustomSideBar = (props) => {
  const { Images, Fonts } = useTheme();
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.sideBarLogoContainer}>
        <Image style={styles.sideBarLogo} source={Images.logo} />
        <Text style={[Fonts.fontSizeLarge, Fonts.fontSizeRegular, { color: 'white' }]}>
          ExamFactor
        </Text>
      </View>
      <DrawerContentScrollView style={{ marginTop: '5%' }} {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
    </View>
  );
};

export default TabSideBarNavigator;

const styles = ScaledSheet.create({
  sideBarLogo: {
    height: '24@vs',
    width: '21@s',
    marginRight: '5@s',
  },
  sideBarLogoContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    padding: '13@ms',
    paddingBottom: '12@ms',
  },
  drawerIcons: {
    marginLeft: '5@s',
    width: 25,
    height: 25,
  },
});
