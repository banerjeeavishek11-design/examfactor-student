/* eslint-disable prettier/prettier */
import { StyleSheet, Text, View, Image, Pressable, ActivityIndicator, Linking } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { ScrollView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import {
  ReferandearnBottomsheet,
  GetVoucherBottomSheet,
  PrimaryGradient,
  CoinRedemptionBottomSheet,
  SelectOptionBeforeMakePaymentBottomSheet,
  ShareYourAchivementsBottomSheet,
} from '../../components';
import { useSelector } from 'react-redux';
import { coinGetLevelByUsername } from '../../services/coinService';
import moment from 'moment';
import { notifyMessage } from '../../utils/error-toast-API';

const Coins = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const getImage = Images.profile.adduserImage;
  const profileDetails = useSelector((state) => state.profileDetails.profileDetailsContainer);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] = React.useState(false);
  const [getVoucherBottomSheetVisible, setGetVoucherBottomSheetVisible] = useState(false);
  const [coinRedemptionBottomSheetVisible, setCoinRedemptionBottomSheetVisible] = useState(false);
  const [
    selectOptionBeforeMakePaymentBottomSheetVisible,
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible,
  ] = useState(false);
  const [shareYourAchivementsBottomSheetVisible, setShareYourAchivementsBottomSheetVisible] =
    useState(false);
  const [getCoinScreenDetails, setGetConScreenDetails] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    getCoinDetailsByUserName().catch(notifyMessage);
  }, []);

  useEffect(() => {
    const prog = (getCoinScreenDetails?.totalAddCoins / getCoinScreenDetails?.targetCoins) * 100;
    setProgress(prog);
  }, [getCoinScreenDetails]);

  const getCoinDetailsByUserName = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    const storedStudentId = await AsyncStorage.getItem('studentId');
    console.log('storedStudentIdFromcoin', storedStudentId);
    await coinGetLevelByUsername(accessToken, storedStudentId)
      .then((res) => {
        console.log('coin res', res.data);
        // res.data.totalAddCoins = 500;
        // console.log("API Response:", res.data);
        setGetConScreenDetails(res.data);
        setIsLoading(false);
      })
      .catch(async (error) => {
        console.log('errorFromCoinScreen', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        }
        setIsLoading(true);
      });
  };

  const originalDate = getCoinScreenDetails?.membershipDate;
  const formattedDate = moment(originalDate).format('Do MMM, YYYY');
  // console.log("Formatted Date:", formattedDate);

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const openTermsAndCondition = () => {
    Linking.openURL('https://www.examfactor.com/terms-and-conditions/').catch(notifyMessage);
  };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <ScrollView>
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { display: 'flex' },
              ]}
            >
              <TouchableOpacity onPress={backToHomeScreen}>
                <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                  <Image
                    style={{
                      width: 7,
                      height: 11,
                      tintColor: Colors.streakTextColor,
                      top: -1,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: '5%' },
                    ]}
                  >
                    Coins
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShareYourAchivementsBottomSheetVisible(true)}>
                <Text
                  style={[
                    Fonts.fontWeightTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  SHARE
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView>
            <View style={[Layout.paddingForFullScreen]}>
              <View style={[Layout.alignItemsCenter]}>
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontSizeTiny,
                    Layout.textAlignCenter,
                    { color: Colors.white },
                  ]}
                >
                  Welcome!
                </Text>
                <View
                  style={[
                    Layout.alignItemsCenter,
                    Layout.justifyContentCenter,
                    {
                      width: 61,
                      height: 61,
                      marginTop: '1%',
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 50,
                      // borderColor: Colors.buttonBorderColor,
                      // borderWidth: 1,
                    },
                  ]}
                >
                  {/* <Image
                    style={{ width: 61, height: 61 }}
                    source={Images.profile.adduserImage}
                    resizeMode={"contain"}
                  /> */}
                  <View>
                    {profileDetails?.fileUrl ? (
                      <Image
                        style={[{ width: 61, height: 61, borderRadius: 100 }]}
                        source={{ uri: profileDetails?.fileUrl }}
                        resizeMode="cover"
                      />
                    ) : (
                      <Image
                        style={[{ width: 61, height: 61, borderRadius: 100 }]}
                        source={getImage}
                        resizeMode="cover"
                      />
                    )}
                  </View>
                </View>
              </View>
              <View style={{ marginTop: '5%' }}>
                <Text
                  style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
                >
                  {`${getCoinScreenDetails?.currentLevel} Member`}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  {`Member Since ${formattedDate}`}
                </Text>
              </View>

              <View
                style={[
                  Layout.fullWidth,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.coinScreenCardColor,
                    marginTop: '5%',
                    borderRadius: 12,
                    padding: '4%',
                  },
                ]}
              >
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>
                  Earn{' '}
                  <Text style={{ color: Colors.buttonTextColor }}>
                    {getCoinScreenDetails?.targetCoins}
                  </Text>{' '}
                  Coins to Become a {getCoinScreenDetails?.targetLevel} Member
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor, marginTop: '2%' },
                  ]}
                >
                  And you can even use them along the way!!
                </Text>

                {/* <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    { marginTop: "12%" },
                  ]}
                >
                  <Image
                    style={{ width: 31, height: 31,left:'10%' }}
                    source={Images.homeScreen.beginnermember}
                    resizeMode={"contain"}
                  />
                  <View style={styles.progressBarContainer}>
                    <View style={styles.progressBarBackground}>
                      <View
                        style={[styles.progressBar, { width: `${progress}%` }]}
                      />
                    </View>
                  </View>

                  <View
                    style={[styles.calloutContainer, { left: `${progress}%` }]}
                  >
                    <View style={styles.calloutArrow} />
                    <View style={styles.calloutArrow2} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                      ]}
                    >
                      <Image
                        style={{ width: 18, height: 18 }}
                        source={Images.header.coin}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { marginLeft: "5%" },
                        ]}
                      >
                        {getCoinScreenDetails?.currentCoins}
                      </Text>
                    </View>
                  </View>

                  <Image
                    style={{
                      width: 31,
                      height: 31,
                      position: "absolute",
                      right: -10,
                    }}
                    source={Images.homeScreen.starmember}
                    resizeMode={"contain"}
                  />
                </View> */}

                <View
                  style={[
                    Layout.display,
                    Layout.rowCenter,
                    Layout.relative,
                    {
                      marginTop: '12%',
                    },
                  ]}
                >
                  <Image
                    style={{
                      width: 31,
                      height: 31,
                      left: -2,
                      position: 'absolute',
                      zIndex: 5,
                    }}
                    source={Images.homeScreen.beginnermember}
                    resizeMode={'contain'}
                  />
                  <View style={styles.progressBarContainer}>
                    <View style={styles.progressBarBackground}>
                      <PrimaryGradient
                        styleProp={[styles.progressBar, { width: `${progress}%` }]}
                      ></PrimaryGradient>
                    </View>
                  </View>
                  <View
                    style={{
                      width: '83%',
                      position: 'absolute',
                      zIndex: 10,
                      left: 29,
                      top: 0,
                    }}
                  >
                    <View style={[styles.calloutContainer, { left: `${progress - 8}%` }]}>
                      <View style={styles.calloutArrow} />
                      <View style={styles.calloutArrow2} />
                      <View style={[Layout.display, Layout.rowHCenter]}>
                        <Image
                          style={{ width: 15, height: 15 }}
                          source={Images.coin.coinIcon}
                          resizeMode={'contain'}
                        />
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightTiny,
                            { marginLeft: '5%', color: '#000000' },
                          ]}
                        >
                          {getCoinScreenDetails?.totalAddCoins}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Image
                    style={{
                      width: 31,
                      height: 31,
                      position: 'absolute',
                      right: -2,
                    }}
                    source={Images.homeScreen.starmember}
                    resizeMode={'contain'}
                  />
                </View>

                <View
                  style={[
                    Layout.display,
                    Layout.rowCenter,
                    Layout.justifyContentBetween,
                    { marginTop: '5%' },
                  ]}
                >
                  <Text
                    style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}
                  >
                    {getCoinScreenDetails?.currentLevel}
                  </Text>
                  <Text
                    style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}
                  >
                    {getCoinScreenDetails?.targetLevel}
                  </Text>
                </View>

                {getCoinScreenDetails?.totalAddCoins >= getCoinScreenDetails?.targetCoins ? (
                  <TouchableOpacity onPress={() => setGetVoucherBottomSheetVisible(true)}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        Layout.textAlignCenter,
                        { color: Colors.buttonBackgroundColor },
                      ]}
                    >
                      CLAIM REWARD
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>

              <View style={[Layout.display, Layout.row, { marginTop: '8%' }]}>
                <View style={[Layout.display, Layout.row]}>
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.becomeAMemberText },
                    ]}
                  >
                    {`Become a ${getCoinScreenDetails?.targetLevel} member`}
                  </Text>
                  <AntDesign
                    name="staro"
                    size={18}
                    style={{ color: Colors.smallStarColor, marginLeft: '5%' }}
                  />
                </View>
              </View>

              <View
                style={[
                  Layout.fullWidth,
                  // Layout.autoHeight,
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.coinScreenCardColor,
                    borderRadius: 12,
                    minHeight: 130,
                    marginTop: 10,
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightRegular,
                    Layout.textAlignCenter,
                    { color: Colors.white },
                  ]}
                >
                  What you will get?
                </Text>

                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentAround,
                    {
                      columnGap: 15,
                      paddingTop: 10,
                    },
                  ]}
                >
                  {getCoinScreenDetails?.targetPrize[0]?.iconData &&
                    getCoinScreenDetails?.targetPrize[0]?.prizeDesc && (
                    <View>
                      <View
                        style={{
                          alignItems: 'center',
                        }}
                      >
                        <Image
                          style={{
                            width: 49,
                            height: 49,
                            borderRadius: 50,
                            marginTop: '2%',
                          }}
                          source={{
                            uri: getCoinScreenDetails?.targetPrize[0]?.iconData,
                          }}
                          resizeMode={'contain'}
                        />
                      </View>
                      <View style={{ marginTop: 12 }}>
                        <Text
                          style={[
                            Fonts.fontSizeTooSmall,
                            Fonts.fontWeightTiny,
                            {
                              color: Colors.coinsScreenMembersText,
                              width: '96%',
                              textAlign: 'center',
                            },
                          ]}
                        >
                          {getCoinScreenDetails?.targetPrize[0]?.prizeDesc}
                        </Text>
                      </View>
                    </View>
                  )}
                  {getCoinScreenDetails?.targetPrize[0] && getCoinScreenDetails?.targetPrize[1] && (
                    <View style={styles.line} />
                  )}
                  {getCoinScreenDetails?.targetPrize[1]?.iconData &&
                    getCoinScreenDetails?.targetPrize[1]?.prizeDesc && (
                    <View>
                      <View
                        style={{
                          alignItems: 'center',
                        }}
                      >
                        <Image
                          style={{
                            width: 49,
                            height: 49,
                            borderRadius: 50,
                            marginTop: '2%',
                          }}
                          source={{
                            uri: getCoinScreenDetails?.targetPrize[1]?.iconData,
                          }}
                          resizeMode={'contain'}
                        />
                      </View>
                      <View style={{ marginTop: 12 }}>
                        <Text
                          style={[
                            Fonts.fontSizeTooSmall,
                            Fonts.fontWeightTiny,
                            {
                              color: Colors.coinsScreenMembersText,
                              width: '96%',
                              textAlign: 'center',
                            },
                          ]}
                        >
                          {getCoinScreenDetails?.targetPrize[1]?.prizeDesc}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>

              <View
                style={[
                  Layout.fullWidth,
                  Layout.autoHeight,
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.coinScreenCardColor,
                    marginTop: '5%',
                    borderRadius: 12,
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightRegular,
                    { color: Colors.white, marginTop: '3%' },
                  ]}
                >
                  What you can do to reach quickly to Star?
                </Text>
                {getCoinScreenDetails?.targetTerms.map((ele, i) => {
                  return (
                    <View
                      key={i}
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: '3%' },
                      ]}
                    >
                      <Image
                        style={{ width: 11, height: 10 }}
                        source={Images.homeScreen.quickStarTick}
                        resizeMode={'contain'}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: '3%',
                            opacity: Opacity.opacity,
                          },
                        ]}
                      >
                        {ele}
                      </Text>
                    </View>
                  );
                })}
                <View style={[Layout.rowHCenter, { width: '90%', marginTop: '2%' }]}>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    All coins are subject to
                  </Text>
                  <TouchableOpacity style={{ marginLeft: '2%' }} onPress={openTermsAndCondition}>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.buttonTextColor },
                      ]}
                    >
                      Terms & Conditions
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View
                style={[
                  Layout.fullWidth,
                  Layout.autoHeight,
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.coinScreenCardColor,
                    marginTop: '5%',
                    borderRadius: 14,
                  },
                ]}
              >
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                  ]}
                >
                  <View style={{ width: '60%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      Redeem your coins to buy tests!
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(true)}
                  >
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        REDEEM
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={[{ marginTop: '5%' }]}>
                <TouchableOpacity onPress={() => setreferAndEarnBottomsheetVisible(true)}>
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
                      style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween]}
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
              </View>
              <View
                style={[
                  Layout.fullWidth,
                  Layout.autoHeight,
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.coinScreenCardColor,
                    marginTop: '5%',
                    borderRadius: 14,
                  },
                ]}
              >
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                  ]}
                >
                  <View style={{ width: '60%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      Explore your coin history by clicking here.
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => navigation.navigate('Coinhistory')}>
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        Check History
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
          <ReferandearnBottomsheet
            setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
            referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
          />
          <GetVoucherBottomSheet
            setGetVoucherBottomSheetVisible={setGetVoucherBottomSheetVisible}
            getVoucherBottomSheetVisible={getVoucherBottomSheetVisible}
          />
          <CoinRedemptionBottomSheet
            setCoinRedemptionBottomSheetVisible={setCoinRedemptionBottomSheetVisible}
            coinRedemptionBottomSheetVisible={coinRedemptionBottomSheetVisible}
          />
          <SelectOptionBeforeMakePaymentBottomSheet
            setselectOptionBeforeMakePaymentBottomSheetVisibleVisible={
              setselectOptionBeforeMakePaymentBottomSheetVisibleVisible
            }
            selectOptionBeforeMakePaymentBottomSheetVisible={
              selectOptionBeforeMakePaymentBottomSheetVisible
            }
            keyFeature={'PRACTICE'}
          />
          <ShareYourAchivementsBottomSheet
            setShareYourAchivementsBottomSheetVisible={setShareYourAchivementsBottomSheetVisible}
            shareYourAchivementsBottomSheetVisible={shareYourAchivementsBottomSheetVisible}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default Coins;

const styles = StyleSheet.create({
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBarContainer: {
    width: '83%',
    height: 8,
    backgroundColor: 'white',
    borderRadius: 5,
    position: 'relative',
    left: 29,
  },
  progressBarBackground: {
    flex: 1,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.buttonBackgroundColor,
    borderRadius: 5,
  },

  calloutContainer: {
    position: 'absolute',
    top: -41,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginVertical: 8,
  },
  calloutArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    borderTopColor: 'red',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -10,
    left: 10,
    borderWidth: 2,
    borderColor: 'red',
  },
  calloutArrow2: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 15,
    borderRightWidth: 11,
    borderBottomWidth: 0,
    borderLeftWidth: 11,
    borderTopColor: '#fff',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -9,
    left: 10,
  },

  line: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    // marginVertical: '3%',
  },
  // button: {
  //   backgroundColor: Colors.buttonBackgroundColor,
  //   padding: 10,
  //   paddingTop: 11,
  //   borderRadius: 9,
  //   alignItems: "center",
  // },
  button: {
    padding: 6,
    paddingRight: 14,
    paddingLeft: 14,
    paddingTop: 9,
    borderRadius: 9,
    display: 'flex',
    alignItems: 'center',
  },
});
