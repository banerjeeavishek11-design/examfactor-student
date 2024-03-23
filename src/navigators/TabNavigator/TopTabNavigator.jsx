import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CompletedTab, TodoTab } from '../../screens'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();

const TopTabNavigator = () => {
    return (
        // <View>
        //   <Text style={{color:'white'}}>TopTabNavigator</Text>
        //   <TodoTab/>
        //   <CompletedTab/>
        // </View>
        <Tab.Navigator screenOptions={{
            tabBarActiveTintColor: '#e91e63',
            tabBarLabelStyle: { fontSize: 12 },
            tabBarStyle: { backgroundColor: 'powderblue' },
        }}>
            <Tab.Screen name="TodoTab" component={TodoTab} />
            <Tab.Screen name="CompletedTab" component={CompletedTab} />
        </Tab.Navigator>
    )
}

export default TopTabNavigator

const styles = StyleSheet.create({})