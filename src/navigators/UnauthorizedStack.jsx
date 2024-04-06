import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Login, SidebarUnAuthed, LogoScreen, LoginScreen, SplashScreen } from '../screens';
import { Dimensions } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const UnauthorizedStack = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerStyle: {
          width: Dimensions.get('window').width * 0.8,
          // width: Dimensions.get('window').width
        },
        swipeEnabled: false,
      }}
    >
      <Stack.Screen
        name="LogoScreen"
        component={LogoScreen}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{
          drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
    </Drawer.Navigator>
  );
};

export default UnauthorizedStack;

const styles = StyleSheet.create({});
