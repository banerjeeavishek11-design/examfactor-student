import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  LandingAssessment,
  Home,
  LandingPractice,
  LandingReport,
} from '../../screens';
import { Bellshape } from '../../components';
import { useTheme } from '../../hooks';
import { BackHandler, Alert } from 'react-native';
import WebEngage from 'react-native-webengage';

var webengage = new WebEngage();
const Tab = createBottomTabNavigator();
const S = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 55,
    backgroundColor: '#1C1827',
    alignItems: 'center',
    // borderTopColor:'red',
    // borderWidth:1
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1C1827',
    height: 50,
  },
  activeIcon: { tintColor: 'blue' },
  activeLabel: { color: 'red' },
});

const TabBar = (props) => {
  const { Layout, Images, Fonts } = useTheme();
  // console.log('props',props.state.routeNames)
  return (
    <View style={S.container}>
      <TouchableOpacity
        style={[
          Layout.justifyContentCenter,
          Layout.alignItemsCenter,
          { width: '30%' },
        ]}
        onPress={() => {
          props.navigation.jumpTo('HomeTab');
          webengage.track('home_button_clicked', {
            home_button_clicked: 'clicked',
          });
        }}
      >
        <Image
          style={[
            {
              width: 24,
              height: 24,
              tintColor: props.state.index === 0 ? '#27D4FA' : 'gray',
            },
          ]}
          source={Images.tabBar.home}
          resizeMode={'contain'}
        />
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: props.state.index === 0 ? '#fff' : '#77747D' },
          ]}
        >
          Home
        </Text>
      </TouchableOpacity>
      <View style={S.tabButton}>
        <View style={{ width: '40%' }}>
          <View style={{ top: -14, alignItems: 'center' }}>
            <Bellshape
              width={200}
              height={55}
              fillColor={'#1C1827'}
              borderColor={'red'}
              borderWidth={2}
            />
          </View>
          <View style={[Layout.alignItemsCenter, {}]}>
            <TouchableOpacity
              onPress={() => {
                props.navigation.jumpTo('PracticeTab');
                webengage.track('practice_button_clicked', {
                  practice_button_clicked: 'clicked',
                });
              }}
              style={{ top: -45 }}
            >
              {props.state.index === 2 ? (
                <Image
                  style={{ width: 55, height: 55 }}
                  source={require('../../theme/assets/images/practiceactive.png')}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  style={{ width: 55, height: 55 }}
                  source={require('../../theme/assets/images/practiceinactive.png')}
                  resizeMode="contain"
                />
              )}
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: props.state.index === 2 ? '#fff' : '#77747D' },
                ]}
              >
                Practice
              </Text>
            </TouchableOpacity>
            {/* <TouchableOpacity
              onPress={() => {
                props.navigation.jumpTo("AssessmentTab");
                webengage.track("practice_button_clicked", {
                  practice_button_clicked: "clicked",
                });
              }}
              style={{ top: -45 }}
            >
              {props.state.index === 2 ? (
                <Image
                  style={{ width: 55, height: 55 }}
                  source={require("../../theme/assets/images/practiceactive.png")}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  style={{ width: 55, height: 55 }}
                  source={require("../../theme/assets/images/practiceinactive.png")}
                  resizeMode="contain"
                />
              )}
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: props.state.index === 2 ? "#fff" : "#77747D" },
                ]}
              >
                Test
              </Text>
            </TouchableOpacity> */}
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={[
          Layout.justifyContentCenter,
          Layout.alignItemsCenter,
          ,
          { width: '30%' },
        ]}
        // onPress={() => {
        //   webengage.track('test_button_clicked', {
        //     test_button_clicked: 'clicked',
        //   });
        //   props.navigation.jumpTo('AssessmentTab');
        // }}
      >
        <Image
          style={{
            width: 24,
            height: 24,
            tintColor: props.state.index === 1 ? '#27D4FA' : 'gray',
          }}
          source={require('../../theme/assets/images/assessmenttick.png')}
          resizeMode="contain"
        />
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: props.state.index === 1 ? '#fff' : '#77747D' },
          ]}
        >
          Class Work
        </Text>
      </TouchableOpacity>
      {/* <TouchableOpacity
        style={[
          Layout.justifyContentCenter,
          Layout.alignItemsCenter,
          ,
          { width: '30%' },
        ]}
        onPress={() => {
          webengage.track('test_button_clicked', {
            test_button_clicked: 'clicked',
          });
          props.navigation.jumpTo('ReportTab');
        }}
      >
        <Image
          style={{
            width: 24,
            height: 24,
            tintColor: props.state.index === 1 ? '#27D4FA' : 'gray',
          }}
          source={require('../../theme/assets/images/assessmenttick.png')}
          resizeMode="contain"
        />
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: props.state.index === 1 ? '#fff' : '#77747D' },
          ]}
        >
          Report
        </Text>
      </TouchableOpacity> */}
    </View>
  );
};

const BottomTabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
    }}
    tabBar={(props) => <TabBar {...props} />}
  >
    <Tab.Screen name="HomeTab" component={Home} />
    <Tab.Screen name="ReportTab" component={LandingReport} />
    <Tab.Screen name="AssessmentTab" component={LandingAssessment} />
    <Tab.Screen name="PracticeTab" component={LandingPractice} />
  </Tab.Navigator>
);

export default BottomTabNavigator;
