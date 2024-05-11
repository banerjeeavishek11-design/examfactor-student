// eslint-disable-next-line @typescript-eslint/require-await
export const userActivity = async (pageUrl) => {
  /* const storedStudentId = await AsyncStorage.getItem('studentId');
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
    }); */
  console.log('user activity', pageUrl);
};
