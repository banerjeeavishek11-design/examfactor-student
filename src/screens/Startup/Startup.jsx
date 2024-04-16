import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '../../hooks';
import { Brand } from '../../components';
import { setDefaultTheme } from '../../store/theme';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { showStudentSelectedGoalData } from '../../store/studentSelectedGoalData';
import { notifyMessage } from '../../utils/error-toast-API';

const Startup = () => {
  const { Layout, Gutters } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const init = async () => {
    await new Promise((resolve) =>
      setTimeout(() => {
        resolve(true);
      }, 5000)
    );
    setDefaultTheme({ theme: 'default', darkMode: null });
  };

  useEffect(() => {
    const checkTokenValidity = async () => {
      try {
        const accessToken = await AsyncStorage.getItem('accessToken');
        const selectedGoalsData = await AsyncStorage.getItem('selectedGoals');
        let parsedSelectedGoals = [];
        if (selectedGoalsData !== null) {
          parsedSelectedGoals = JSON.parse(selectedGoalsData);
          dispatch(showStudentSelectedGoalData(parsedSelectedGoals));
        }
        if (accessToken && parsedSelectedGoals.length && parsedSelectedGoals[0].categoryId) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'AuthorizecStack' }],
          });
        } else if (accessToken) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Category' }],
          });
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'UnauthorizedStack' }],
          });
        }
      } catch (error) {
        // console.log('Error checking token validity:', error);
      }
    };

    init().catch(notifyMessage);
    checkTokenValidity().catch(notifyMessage);
  }, [navigation, dispatch]);

  return (
    <View style={[Layout.fill, Layout.colCenter]}>
      <Brand />
      <ActivityIndicator size={'large'} style={[Gutters.largeVMargin]} />
    </View>
  );
};

export default Startup;
