import { getUserActivity } from '../services/studentService';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const userActivity = async (pageUrl) => {
  const storedStudentId = await AsyncStorage.getItem('studentId');
  const accessToken = await AsyncStorage.getItem('accessToken');
  let activityInfo = {
    studentId: storedStudentId,
    pageUrl: pageUrl,
  };
  getUserActivity(accessToken, activityInfo)
    .then((res) => {
      // console.log("user activity", res);
    })
    .catch((error) => {
      console.log('user activity error', error);
    });
};
