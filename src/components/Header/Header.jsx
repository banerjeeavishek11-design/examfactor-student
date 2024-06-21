import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
// import { getCoin } from '../../services/coinService';
// import { storeAllCoin } from '../../store/coinStore';
// import { useDispatch } from 'react-redux';
// import { notifyMessage } from '../../utils/error-toast-API';
// import {showloginAllDetails} from '../../store/loginAllDetails'
import { MMKV } from 'react-native-mmkv';
import { notifyMessage } from '../../utils/error-toast-API';
import { getHomeWork } from '../../services/homeWorkService';

const storage = new MMKV();
const Header = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  // const dispatch = useDispatch();
  // const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  const studentloginAlldetails = storage.getString('studentlogindetails');
  const studentAllDetails = studentloginAlldetails ? JSON.parse(studentloginAlldetails) : null;

  const [notiData, setNotiData] = useState([]);

  // const loginDetailss = useSelector((state) => state.loginAllDetails.loginalldetails);
  // const loginDetailss = useSelector((state) => state);

  // console.log('studentAllDetailssssssssssssssssssssssss',studentAllDetails);

  // useEffect(() => {
  //   if (refresh) {
  //     // getAllCoin();
  //   }
  // }, [refresh]);

  // const examName = selectedGoals[0].exams[0].exam;
  // const capitalizedExamName =
  //   examName?.charAt(0).toUpperCase() + examName?.slice(1).toLowerCase();

  // const getAllCoin = async () => {
  //   const accessToken = await AsyncStorage.getItem('accessToken');
  //   await getCoin(accessToken)
  //     .then((res) => {
  //       const currentBalance = res.data.currentBalance;
  //       console.log('coin balance', currentBalance);
  //       dispatch(storeAllCoin(currentBalance));
  //     })
  //     .catch(async (error) => {
  //       console.log('errorfromCoin', error);
  //       if (error?.response?.status === 401 || error.code === 'invalid_grant') {
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: 'Login' }],
  //         });
  //         await AsyncStorage.removeItem('accessToken');
  //         notifyMessage('Login required');
  //       } else {
  //         notifyMessage('Something went wrong while fetching prices');
  //       }
  //     });
  // };

  const handleOpenDrawer = () => {
    // navigation.dispatch(DrawerActions.openDrawer());
    navigation.navigate('SideBarAuthedScreen');
  };

  const goToNotificationScreen = () => {
    navigation.navigate('Notification');
  };

  useEffect(() => {
    getHomeWorkDetailsAll();
  }, []);

  //get homeWork for all
  const getHomeWorkDetailsAll = () => {
    const params = {
      // subjectId: subjectId,
      notification: true,
      status: 'INPROGRESS',
    };
    const accessToken = storage.getString('access_token');
    getHomeWork(accessToken, params)
      .then((res) => {
        setNotiData(res?.data[0]);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      });
  };

  return (
    <View style={[isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForFullScreen]}>
      <View
        style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display, { width: '100%' }]}
      >
        <View>
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightRegular,
              {
                color: Colors.white,
                maxWidth: 200,
                minWidth: 130,
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {/* CBSE Class IX */}
            {studentAllDetails?.gradeDesc}
            {studentAllDetails?.sectionTag}
          </Text>
        </View>
        <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
          <TouchableOpacity
            style={{ borderColor: 'transparent', borderWidth: 1, bottom: 3 }}
            onPress={goToNotificationScreen}
          >
            <View style={[styles.container]}>
              {/* notiData && Object.keys(notiData).length > 0 && <View style={styles.badge} /> */}
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      !notiData || Object.keys(notiData).length === 0 ? 'transparent' : '#F63434',
                  },
                ]}
              />
              <Image style={styles.icon} source={Images.header.notification} resizeMode="contain" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleOpenDrawer()}>
            <Image
              style={{ width: 22, height: 23 }}
              source={Images.header.user}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: '#22222F',
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    borderWidth: 1,
    borderColor: '#22222F',
  },
  activeButton: {
    borderColor: '#27D4FA',
  },
  buttonText: {
    color: '#94939B',
  },
  activeButtonText: {
    color: '#27D4FA',
  },
  container: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  icon: {
    width: 22,
    height: 23,

    marginRight: '4%',
  },
  badge: {
    backgroundColor: '#F63434',
    width: 8,
    height: 8,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    top: 10,
    left: 6,
    zIndex: 5,
    position: 'relative',
  },
  badgeText: {
    fontSize: 5,
    fontWeight: '600',
    color: 'white',
  },
});
