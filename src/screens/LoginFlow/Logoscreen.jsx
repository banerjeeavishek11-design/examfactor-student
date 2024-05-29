import { Text, View, Image } from 'react-native';
import React, { useEffect } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import _package from '../../../package.json';
import current from '../../../env.current.json';

const storage = new MMKV();

const Logoscreen = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     navigation.navigate("SplashScreen");
  //   }, 3000);
  //   return () => clearTimeout(timer);
  // }, [navigation]);

  // useEffect(() => {
  //   const checkFirstTime = async () => {
  //     try {
  //       const isFirstTime = await AsyncStorage.getItem('@firstTime');
  //       if (isFirstTime === null) {
  //         await AsyncStorage.setItem('@firstTime', 'false');
  //         navigation.navigate('SplashScreen');
  //       } else {
  //         // navigation.navigate("Login");
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: 'Login' }],
  //         });
  //       }
  //     } catch (error) {
  //       // console.error('Error reading AsyncStorage:', error);
  //     }
  //   };
  //   const timer = setTimeout(() => {
  //     checkFirstTime().catch(notifyMessage);
  //   }, 2000);
  //   return () => clearTimeout(timer);
  // }, [navigation]);

  useEffect(() => {
    const accessToken = storage.getString('access_token');

    const checkFirstTime = async () => {
      try {
        const isFirstTime = await AsyncStorage.getItem('@firstTime');
        if (isFirstTime === null) {
          await AsyncStorage.setItem('@firstTime', 'false');
          navigation.navigate('SplashScreen');
        } else if (accessToken) {
          navigation.reset({
            index: 0,
            routes: [{ name: 'AuthorizecStack' }],
          });
        } else {
          // navigation.navigate("Login");
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        }
      } catch (error) {
        // console.error('Error reading AsyncStorage:', error);
      }
    };

    const timer = setTimeout(() => {
      checkFirstTime().catch(notifyMessage);
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={[Layout.container]}>
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Image style={{ width: 110, height: 110 }} source={Images.logo} resizeMode={'contain'} />
        <Text
          style={[
            Fonts.fontSizeExtraLarge,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.white, marginTop: '5%' },
          ]}
        >
          ExamFactor
        </Text>
        <Text
          style={[
            Fonts.fontSizeLarge,
            Fonts.fontWeightRegular,
            Layout.textAlignCenter,
            { color: Colors.white, marginTop: '1%' },
          ]}
        >
          Learner
        </Text>
        <Text
          style={[
            Fonts.fontSizeSmall,
            Colors.buttonTextColor,
            Fonts.fontWeightRegular,
            Layout.textAlignCenter,
            { color: Colors.white, marginTop: '0.5%' },
          ]}
        >
          {_package.version} {current.current !== 'prod' ? ` (${current.current})` : ''}
        </Text>
      </View>
    </View>
  );
};

export default Logoscreen;

// const styles = StyleSheet.create({});
