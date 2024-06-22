/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet, Text, View, Image, Platform } from 'react-native';
import { Linking } from 'react-native';
import React, { useState, useEffect } from 'react';
import { DrawerContentScrollView, useDrawerStatus } from '@react-navigation/drawer';
import { DrawerActions } from '@react-navigation/native';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import appVersion from '../../../package.json';
// import { current } from '../../../env.current.json';

// const appEnv = current === 'prod' ? '' : `-${current}`;
import { MMKV } from 'react-native-mmkv';

import {
  RateUsBotttomSheet,
  CoinRedemptionBottomSheet,
  TermsAndConditions,
  SelectOptionBeforeMakePaymentBottomSheet,
} from '../../components';
import { getMyProfile } from '../../services/myProfileService';
import { useSelector } from 'react-redux';
import { getProductsData, getPurchasedProductList } from '../../services/productService';
import { notifyMessage } from '../../utils/error-toast-API';
import { getMyPurchasedProducts } from '../../services/studentService';
// import { userLogOut } from '../../services/loginService';
import { host, studentService } from '../../environment/Environment';
import RNFetchBlob from 'rn-fetch-blob';
import { generateUniqueFilename } from '../../utils/utility-methods';
import Toast from 'react-native-toast-message';
import { Dimensions } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

// var webengage = new WebEngage();

const SidebarUnAuthed = (props) => {
  const { Fonts, Layout, Images } = useTheme();
  const navigation = useNavigation();
  const storage = new MMKV();
  const isTablet = Dimensions.get('window').width >= 600;
  // const userName = storage.getString('username');
  // const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] = React.useState(false);
  const [coinRedemptionBottomSheetVisible, setCoinRedemptionBottomSheetVisible] = useState(false);
  const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);
  const [profile, setprofile] = useState();
  // const [planOptions, setPlansOptions] = useState([]);
  // const [loading, setLoading] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  // const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] = useState(false);
  const [modalVisible, setModalVisible] = React.useState(false);

  const [productsPurchased, setProductsPurchased] = useState([]);
  // const [productList, setProductList] = React.useState([]);
  // const [
  //   selectOptionBeforeMakePaymentBottomSheetVisible,
  //   setselectOptionBeforeMakePaymentBottomSheetVisibleVisible,
  // ] = useState(false);
  const [studentId, setStudentId] = useState(null);

  // const getCoinFromRedux = useSelector((state) => state.coinStore.coinContainer);
  const [firstname, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobileNum, setMobileNum] = useState('');

  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  // const isDrawerOpen = useDrawerStatus() === 'open';

  useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const studentDetails = showDetails ? JSON.parse(showDetails) : null;
    setFirstName(studentDetails?.firstName);
    setLastName(studentDetails?.lastName);
    setMobileNum(studentDetails?.mobileNumber);
  }, []);

  // useEffect(() => {
  //   if (isDrawerOpen) {
  //     // getMyProfileDetails();
  //     // loadPlans();
  //     // getProductDetails();
  //   }
  // }, [isDrawerOpen]);

  const closeDrawer = () => {
    // navigation.dispatch(DrawerActions.closeDrawer());
    navigation.goBack();
  };

  const goToProfileDetailsScreen = () => {
    navigation.navigate('ProfileDetails', { profile });
  };

  // const getMyProfileDetails = async () => {
  //   const accessToken = await AsyncStorage.getItem('accessToken');
  //   getMyProfile(accessToken)
  //     .then((res) => {
  //       setprofile(res.data);
  //     })
  //     .catch(async (error) => {
  //       if (error.code === 'invalid_grant') {
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: 'Login' }],
  //         });
  //         await AsyncStorage.removeItem('accessToken');
  //         notifyMessage('Login required');
  //       } else {
  //         notifyMessage('Something went wrong while fetching profile details');
  //       }
  //     });
  // };

  const getProductDetails = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const purchasedProduct = await getMyPurchasedProducts(accessToken, true);
      const productIds = purchasedProduct.data.map((val) => val.productId);
      if (productIds?.length) {
        const purchasedProductDetails = await getPurchasedProductList(accessToken, productIds);
        // setProductList(purchasedProductDetails.data.content);
      } else {
        // setProductList([]);
      }
      setProductsPurchased(purchasedProduct.data);
    } catch (error) {
      console.log('product list error', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        // setLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching product');
      }
    }
  };

  const loadPlans = async () => {
    // setLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      const res = await getProductsData(accessToken, {
        active: true,
        catagoryCode: selectedGoals[0].categoryName,
        examId: selectedGoals[0].exams[0].examId,
        keyFeature: 'PRACTICE',
        state: 'PUBLISHED',
        sort: 'rowCreatedDate dsc',
      });
      const plan = res.data.content
        .map((val) => {
          return {
            price: val.totalPriceAfterDiscount,
            productVisibility: val.productVisibility,
          };
        })
        .filter((ele) => ele.productVisibility === 'YES');
      // setPlansOptions(plan);
      // setLoading(false);
    } catch (error) {
      console.log('product list error', error);
      // setLoading(false);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching prices');
        // setmakePaymentBottomSheetVisible(false);
      }
    }
  };

  const downloadInvoice = async (productId) => {
    const orderId = productsPurchased.find((val) => val.productId === productId)?.referenceOrderId;

    const accessToken = await AsyncStorage.getItem('accessToken');
    const { dirs } = RNFetchBlob.fs;
    const dirToSave = Platform.OS == 'ios' ? dirs.DocumentDir : dirs.DownloadDir;
    const filename = 'invoice.pdf';
    const uniqueFilename = generateUniqueFilename(filename);
    try {
      const pdfData = await RNFetchBlob.config({
        fileCache: true,
        ios: {
          fileCache: true,
          title: uniqueFilename,
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: 'pdf',
        },
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: uniqueFilename,
          mediaScannable: true,
          mime: 'application/pdf',
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: 'pdf',
        },
      }).fetch('GET', `${studentService}/v1/payment/invoice/${orderId}`, {
        'Content-Type': 'application/octet-stream',
        Authorization: `Bearer ${accessToken}`,
        Host: host,
      });
      const filePath = `${dirToSave}/${uniqueFilename}`;
      if (Platform.OS === 'ios') {
        await RNFetchBlob.fs.mv(pdfData.path(), filePath);
        await RNFetchBlob.fs.writeFile(filePath, pdfData.data, 'base64');
        RNFetchBlob.ios.previewDocument(filePath);
      }
      Toast.show({
        type: 'success',
        text1: 'Invoice downloaded',
        position: 'bottom',
      });
    } catch (error) {
      console.log('Error from download invoice', error);
      Toast.show({
        type: 'error',
        text1: 'Download Error',
        text2: 'There is some issue while downloading the invoice',
        position: 'bottom',
      });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const id = await AsyncStorage.getItem('studentId');
      setStudentId(id);
      console.log(studentId);
    };

    fetchData().catch(notifyMessage);
  }, []);

  // const openMakePaymentBottomSheet = () => {
  //   setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(true);
  // };

  const openTermsAndCondition = () => {
    Linking.openURL('https://www.examfactor.com/terms-and-conditions/').catch(notifyMessage);
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://www.examfactor.com/privacy-policy/').catch(notifyMessage);
  };

  // const logOut = async () => {
  //   try {
  //     const refreshToken = await AsyncStorage.getItem('refreshToken');
  //     const accessToken = await AsyncStorage.getItem('accessToken');
  //     const result = await userLogOut(accessToken, refreshToken);
  //     // const result = await logOut(config, {
  //     //   idToken: idToken,
  //     //   postLogoutRedirectUrl: "examfactor://home",
  //     // });
  //     webengage.user.logout();
  //     await AsyncStorage.removeItem('accessToken');
  //     await AsyncStorage.removeItem('refreshToken');
  //     await AsyncStorage.removeItem('selectedGoals');
  //     navigation.reset({
  //       index: 0,
  //       routes: [{ name: 'Login' }],
  //     });
  //   } catch (error) {
  //     console.log('logout error', error);
  //     if (error?.response?.status === 401 || error.code === 'invalid_grant') {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'Login' }],
  //       });
  //       await AsyncStorage.removeItem('accessToken');
  //       setLoading(false);
  //       // notifyMessage('Login required');
  //     } else {
  //       // notifyMessage('Something went wrong while logging out');
  //       navigation.goBack();
  //     }
  //   }
  // };

  const logOut = () => {
    storage.clearAll('username');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={[Layout.container]}>
      <View
        style={[
          Layout.row,
          Layout.justifyContentBetween,
          Layout.alignItemsCenter,
          Layout.paddingForFullScreen,
          { paddingBottom: '2%' },
        ]}
      >
        <TouchableOpacity onPress={closeDrawer}>
          <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
            <Image
              style={{ width: 7, height: 11, top: -1 }}
              source={Images.header.backArrow}
              resizeMode={'contain'}
            />
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.streakTextColor, marginLeft: '8%' },
              ]}
            >
              Profile
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          paddingLeft: '4%',
          paddingRight: '4%',
          paddingTop: isTablet ? moderateScale(3) : '4%',
          paddingBottom: '4%',
          height: '100%',
        }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            height: '100%',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <TouchableOpacity
              style={[
                Layout.fullWidth,
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  height: 75,
                },
                isTablet && { paddingVertical: moderateScale(9) },
              ]}
              onPress={goToProfileDetailsScreen}
            >
              <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                {profile?.fileUrl ? (
                  <View
                    style={{
                      height: 42,
                      width: 42,
                      borderRadius: 100,
                      // opacity:0.4,
                      backgroundColor: 'C0C0C0',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image
                      style={[{ width: 42, height: 42, borderRadius: 100 }]}
                      source={{ uri: profile?.fileUrl }}
                      resizeMode="cover"
                    />
                  </View>
                ) : (
                  <View
                    style={{
                      height: 42,
                      width: 42,
                      borderRadius: 100,
                      backgroundColor: '#3F3D3D',
                      // opacity:0.4,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image
                      style={{ width: 24, height: 22, top: -1 }}
                      source={Images.header.user}
                      resizeMode={'contain'}
                    />
                  </View>
                )}

                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                    { flex: 1 },
                  ]}
                >
                  <View style={{ marginLeft: isTablet ? moderateScale(15) : '6%', width: '70%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      {firstname} {lastName}
                    </Text>

                    <Text
                      numberOfLines={1}
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.streakTextColor },
                      ]}
                    >
                      {/* {isPhoneNumber(studentId) ? "+91" : ""} {studentId} */}
                      {/* {profile?.email} */}
                      {'+91'} {mobileNum}
                    </Text>
                  </View>
                  <AntDesign name="right" size={20} style={{ marginLeft: '2%', color: 'white' }} />
                </View>
              </View>
            </TouchableOpacity>

            {/* <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: '5%', opacity: Opacity.opacity },
          ]}
        >
          SUBSCRIPTIONS
        </Text> */}
            {/* <View
          style={[
            styles.planCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor },
          ]}
        >
          <View
            style={[styles.backgroundContainerStar, Layout.top0, Layout.right0]}
          >
            <ImageBackground
              source={Images.homeScreen.star}
              style={[styles.backgroundImage, Layout.fill]}
            ></ImageBackground>
          </View>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
            ]}
          >
            <View style={{ width: '50%' }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.earnAdisCountCOuponText },
                ]}
              >
                Get unlimited access to practice module
              </Text>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { width: '50%', marginTop: '3%' },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  starting{' '}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  {' '}
                  ₹{planOptions[0]?.price}
                </Text>
              </View>
            </View>
            <View style={{ width: 90, marginTop: '3%' }}>
              <TouchableOpacity onPress={openMakePaymentBottomSheet}>
                <PrimaryGradient styleProp={[styles.button]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.homeScreenSmallBtnText, top: 1 },
                    ]}
                  >
                    BUY NOW
                  </Text>
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View> */}
            {/* <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: '5%', opacity: Opacity.opacity },
          ]}
        >
          WALLET
        </Text> */}

            {/* <View
          style={[
            styles.reedemCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor },
          ]}
        >
          <View
            style={[styles.backgroundContainerCoin, Layout.top0, Layout.right0]}
          >
            <ImageBackground
              source={Images.homeScreen.backgroundCoin}
              style={[styles.backgroundImage, Layout.fill]}
            ></ImageBackground>
          </View>
          <View style={{ width: '64%' }}>
            <View
              style={[Layout.display, Layout.row, Layout.justifyContentBetween]}
            >
              <Image
                style={{ width: 28, height: 28, marginRight: '5%' }}
                source={Images.header.coin}
                resizeMode={'contain'}
              />
              <View style={{ width: '93%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  You have {getCoinFromRedux} coins
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor, marginTop: '2%' },
                  ]}
                >
                  Redeem your coins to buy tests!
                </Text>
              </View>
              <View
                style={{
                  width: 75,
                  marginTop: '3%',
                  marginLeft: 20,
                }}
              >
                <TouchableOpacity
                  onPress={() =>
                    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(
                      true
                    )
                  }
                >
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText, top: 1 },
                      ]}
                    >
                      REDEEM
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View> */}
            {/* {productList?.length ? (
          <>
            <Text
              style={[
                Fonts.fontWeightTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: '5%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              BILLING INFORMATION
            </Text>

            <View
              style={[
                styles.reedemCard,
                Layout.fullWidth,
                Layout.paddingForCard,
                { backgroundColor: Colors.CardBackgroundColor, height: 'auto' },
              ]}
            >
              {productList.map((ele, idx) => (
                <View key={ele.id}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        marginTop: '2%',
                      },
                    ]}
                  >
                    {ele.productName}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        marginTop: '3%',
                      },
                    ]}
                  >
                    Payment{' '}
                    {ele.totalPriceAfterDiscount.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                    })}{' '}
                    on {moment(ele.startDate).format('MMM Do, YYYY')}
                  </Text>
                  <View style={{ width: '60%', marginTop: '3%' }}>
                    <TouchableOpacity
                      style={[Layout.rowHCenter]}
                      onPress={() => downloadInvoice(ele.id)}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.buttonBackgroundColor },
                        ]}
                      >
                        Download Invoice
                      </Text>
                      <View style={{ left: '15%', bottom: '3%' }}>
                        <AntDesign name="download" color="#7AF4FC" size={22} />
                      </View>
                    </TouchableOpacity>
                  </View>
                  {idx + 1 === productList.length ? null : (
                    <View style={styles.horizontalLine} />
                  )}
                </View>
              ))}
            </View>
          </>
        ) : null} */}

            {/* <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: '5%' },
          ]}
        >
          Survey
        </Text> */}
            {/* 
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: '3%',
            },
          ]}
          onPress={() =>
            Linking.openURL(
              'https://exam-factors.surveysparrow.com/s/Survey-2---Bugs-and-Errors/tt-9r4VmeXTPTwiJvpnZL3JGh?'
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.bugsAnderror}
              resizeMode={'contain'}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: '6%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Bugs & Error
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: '2%', color: 'white' }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: '3%',
            },
          ]}
          onPress={() =>
            Linking.openURL(
              'https://exam-factors.surveysparrow.com/s/Survey-1---User-Testing/tt-vgsciFGwwnenj3fMdoLdNi?'
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.accessibility}
              resizeMode={'contain'}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: '6%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Usability & Accessibility
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: '2%', color: 'white' }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: '3%',
            },
          ]}
          onPress={() =>
            Linking.openURL(
              'https://exam-factors.surveysparrow.com/s/Open-Beta---Price-Testing/tt-ufaMBywmQXvtNzLxDL66Rk'
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.pricing}
              resizeMode={'contain'}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: '6%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Pricing
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: '2%', color: 'white' }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: '3%',
            },
          ]}
          onPress={() =>
            Linking.openURL(
              ' https://exam-factors.surveysparrow.com/s/NPS---Open-Beta/tt-8mX6gDYuyLNzMQiKDYFyBk'
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.nps}
              resizeMode={'contain'}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: '6%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Net Promoter Score (NPS)
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: '2%', color: 'white' }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <View style={{ marginTop: 30 }}>
          <TouchableOpacity
            onPress={() => setreferAndEarnBottomsheetVisible(true)}
          >
            <LinearGradient
              start={{ x: 0.0, y: 0.0 }}
              end={{ x: 1.0, y: 0.0 }}
              colors={['#F0C654', '#F3D678', '#D6BDA6']}
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 16,
                  height: 67,
                  paddingTop: '2%',
                },
              ]}
            >
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                ]}
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  Refer & Earn 100 coins
                </Text>
                <Image
                  style={{ width: 23, height: 12 }}
                  source={Images.homeScreen.referRightArrow}
                  resizeMode={'contain'}
                />
              </View>
              <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>
                Invite your friends today!
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View> */}

            <Text
              style={[
                Fonts.fontWeightTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: 27,
                  opacity: Opacity.opacity,
                },
              ]}
            >
              HELP & SUPPORT
            </Text>

            <TouchableOpacity
              style={[
                Layout.fullWidth,
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  height: 72,
                  marginTop: isTablet ? moderateScale(10) : '3%',
                },
                isTablet && { paddingVertical: moderateScale(9) },
              ]}
              onPress={() => setRateUsBottomsheet(true)}
            >
              <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 38, height: 38 }}
                  source={Images.profile.ratingUs}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                    { flex: 1 },
                  ]}
                >
                  <View style={{ marginLeft: isTablet ? moderateScale(15) : '6%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      Rate us
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.streakTextColor },
                      ]}
                    >
                      Help us with your feedback
                    </Text>
                  </View>
                  <AntDesign name="right" size={20} style={{ marginLeft: '2%', color: 'white' }} />
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                Layout.fullWidth,
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  height: 72,
                  marginTop: '3%',
                },
                isTablet && { paddingVertical: moderateScale(9) },
              ]}
              onPress={() => navigation.navigate('SupportScreen')}
            >
              <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 38, height: 38 }}
                  source={Images.profile.supportUs}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                    { flex: 1 },
                  ]}
                >
                  <View style={{ marginLeft: isTablet ? moderateScale(15) : '6%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      Support
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.streakTextColor },
                      ]}
                    >
                      FAQs and contact us
                    </Text>
                  </View>
                  <AntDesign name="right" size={20} style={{ marginLeft: '2%', color: 'white' }} />
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                Layout.fullWidth,
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  height: 72,
                  marginTop: '3%',
                },
                isTablet && { paddingVertical: moderateScale(9) },
              ]}
              onPress={() => navigation.navigate('AppGuideScreen')}
            >
              <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 38, height: 38 }}
                  source={Images.profile.appGuide}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                    { flex: 1 },
                  ]}
                >
                  <View style={{ marginLeft: isTablet ? moderateScale(15) : '6%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      App guide
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.streakTextColor },
                      ]}
                    >
                      Your guide through the app
                    </Text>
                  </View>
                  <AntDesign name="right" size={20} style={{ marginLeft: '2%', color: 'white' }} />
                </View>
              </View>
            </TouchableOpacity>
          </View>
          <View>
            <TouchableOpacity style={{ marginVertical: 40 }} onPress={() => logOut()}>
              <Text
                style={[
                  Fonts.fontSizeLarge,
                  Fonts.fontWeightRegular,
                  { color: Colors.buttonTextColor, textAlign: 'center' },
                ]}
              >
                LOGOUT
              </Text>
            </TouchableOpacity>
            <View style={[Layout.rowHCenter, Layout.alignItemsCenter, Layout.justifyContentCenter]}>
              <TouchableOpacity
                // onPress={() => setModalVisible(true)}
                onPress={openTermsAndCondition}
                style={[Layout.rowCenter, Layout.justifyContentCenter]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    {
                      color: Colors.buttonTextColor,
                      marginTop: '5%',
                      marginRight: '4%',
                    },
                  ]}
                >
                  Terms of use
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={openPrivacyPolicy}
                style={[Layout.rowCenter, Layout.justifyContentCenter]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    {
                      color: Colors.buttonTextColor,
                      marginTop: '5%',
                      marginLeft: '4%',
                    },
                  ]}
                >
                  Privacy policy
                </Text>
              </TouchableOpacity>
            </View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                Layout.textAlignCenter,
                { color: Colors.textGray, marginTop: '2%' },
              ]}
            >
              APP VERSION {appVersion.version}
            </Text>
          </View>
        </View>
        <CoinRedemptionBottomSheet
          setCoinRedemptionBottomSheetVisible={setCoinRedemptionBottomSheetVisible}
          coinRedemptionBottomSheetVisible={coinRedemptionBottomSheetVisible}
        />
        {/* <MakepaymentBottomSheet
          setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
          makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
          keyFeature={"PRACTICE"}
        /> */}
        {/* <SelectOptionBeforeMakePaymentBottomSheet
          setselectOptionBeforeMakePaymentBottomSheetVisibleVisible={
            setselectOptionBeforeMakePaymentBottomSheetVisibleVisible
          }
          selectOptionBeforeMakePaymentBottomSheetVisible={
            selectOptionBeforeMakePaymentBottomSheetVisible
          }
          keyFeature={'PRACTICE'}
        /> */}

        {/* <ReferandearnBottomsheet
          setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
          referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
        /> */}
        <RateUsBotttomSheet
          setRateUsBottomsheet={setRateUsBottomsheet}
          rateUsBottomSheet={rateUsBottomSheet}
          type={'PROFILE'}
        />
        <TermsAndConditions setModalVisible={setModalVisible} modalVisible={modalVisible} />
      </DrawerContentScrollView>
    </View>
  );
};
export default SidebarUnAuthed;

const styles = StyleSheet.create({
  loginBtn: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    alignItems: 'center',
    borderColor: '#31569A',
    height: 42,
  },
  loginButtonText: {
    color: '#31569A',
    lineHeight: 24,
  },
  planCard: {
    height: 110,
    borderRadius: 14,
    marginTop: '3%',
    elevation: 5,
  },
  backgroundContainerStar: {
    position: 'absolute',
    width: 95,
    height: 93,
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    justifyContent: 'center',
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
  },
  reedemCard: {
    height: 85,
    borderRadius: 14,
    marginTop: '3%',
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: 'absolute',
    width: 80,
    height: 77,
  },
  horizontalLine: {
    borderBottomColor: '#FFFFFF',
    opacity: Opacity.opacity,
    borderBottomWidth: 1,
    marginVertical: 10,
  },
});
