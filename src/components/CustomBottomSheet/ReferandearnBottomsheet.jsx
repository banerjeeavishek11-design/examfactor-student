/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-floating-promises */
import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Image, Dimensions } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getReferralDetails } from '../../services/studentService';
import { notifyMessage } from '../../utils/error-toast-API';
import Share from 'react-native-share';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

const ReferandearnBottomsheet = (props) => {
  const { setreferAndEarnBottomsheetVisible, referAndEarnBottomsheetVisible } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [setIsCodeCopied] = useState(false);
  const [referralDetails, setReferralDetails] = useState();
  const isTablet = Dimensions.get('window').width >= 600;
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);
  const examName = selectedGoals[0].exams[0].exam;

  useEffect(() => {
    getReferralDetailsData();
  }, [referAndEarnBottomsheetVisible]);

  const handleSlideDown = () => {
    setIsCodeCopied(false);
    setreferAndEarnBottomsheetVisible(false);
  };

  // const handleCopyCode = (code) => {
  //   Clipboard.setString(code);
  //   setIsCodeCopied(true);
  // };

  const getReferralDetailsData = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getReferralDetails(accessToken)
      .then((res) => {
        setReferralDetails(res.data);
        // console.log('resFromReferral', res.data);
      })
      .catch((error) => {
        // console.log('errorFromFetchCoinDetails', error);
        if (error.code === 'invalid_grant') {
          // console.log('errorFromFetchCoinDetails', error);
          useNavigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching coupon details');
        }
      });
  };

  // console.log('referralDetails',referralDetails.referralCode)

  const socialShare = async () => {
    try {
      const shareOptions = {
        title: 'Examfactor',
        message: `Let’s crack ${selectedGoals[0].categoryName} ${examName} with the most realistic Test series from ExamFactor. Sign up to get free 50 coins. Your referral code is: ${referralDetails.referralCode}`,
        url: 'https://www.examfactor.com/share/refer',
      };
      await Share.open(shareOptions);
    } catch (error) {
      //   console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      {/* <Modal
        visible={referAndEarnBottomsheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Get more out of your friends
              </Text>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Image
                  style={{ width: 28, height: 28, marginRight: "4%" }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "82%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    Coins earned
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    {referralDetails?.coinEarned || '-'}
                  </Text>
                </View>
              </View>
              <View style={styles.line} />
              <View style={[Layout.display, Layout.row, { marginTop: "10%" }]}>
                <Image
                  style={{ width: 24, height: 24, marginRight: "5%" }}
                  source={Images.homeScreen.referUnion}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "82%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    Referrals
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    {referralDetails?.referrals || "-"}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.coinScreenCardColor,
                  marginTop: "5%",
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
                  {},
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  {referralDetails?.referralCode}
                </Text>
                <TouchableOpacity
                  onPress={() => handleCopyCode(referralDetails?.referralCode)}
                >
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      {isCodeCopied ? "COPIED" : "COPY CODE"}
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal> */}
      <Modal visible={referAndEarnBottomsheetVisible} animationType="slide" transparent={true}>
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              isTablet && {
                height: 'auto',
                width: '50%',
                alignSelf: 'center',
                justifyContent: 'center',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
              },
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            {/* <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.rowHCenter,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  height: "auto",
                  borderTopRightRadius: 10,
                  borderTopLeftRadius: 10,
                },
              ]}
            >
              <Image
                style={{
                  width: 72,
                  height: 72,
                  top: -1,
                  width: "20%",
                }}
                source={Images.scholarShipTest.trophy}
                resizeMode={"contain"}
              />
              <View style={{ width: "70%", left: 20 }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  You are doing great & have earned{" "}
                  <Text style={{ color: "#FAB123" }}>1280</Text> coins.
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Share your achievement with friends and earn more coins.
                </Text>
              </View>
            </View> */}

            <View style={[Layout.paddingForCard]}>
              <Text
                style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
              >
                Learning is better with friends 🙂
              </Text>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.streakTextColor },
                ]}
              >
                Refer your friends & earn additional coins (1 coin = 1 Rs.) to buy Test series
              </Text>
            </View>

            <View style={[Layout.paddingForCard]}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightSmall,
                  { color: Colors.streakTextColor },
                ]}
              >
                How it works
              </Text>
              <View
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    height: 'auto',
                    borderRadius: 12,
                    marginTop: '3%',
                  },
                ]}
              >
                <View style={[Layout.rowHCenter]}>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      backgroundColor: '#3DD598',
                      borderRadius: 20,
                    }}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightRegular,
                        Layout.textAlignCenter,
                        { color: Colors.white },
                      ]}
                    >
                      1
                    </Text>
                  </View>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, left: 10 },
                    ]}
                  >
                    Share your achievement with your friends
                  </Text>
                </View>
                {/* <View style={styles.stepperBoxVerticalLine}></View> */}
                <Image
                  style={{
                    width: 72,
                    height: 82,
                    right: 26,
                  }}
                  source={Images.coin.verticalLine}
                  resizeMode={'contain'}
                />
                <View style={[Layout.rowHCenter, { width: '90%', bottom: '2%' }]}>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      backgroundColor: '#3DD598',
                      borderRadius: 20,
                    }}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightRegular,
                        Layout.textAlignCenter,
                        { color: Colors.white },
                      ]}
                    >
                      2
                    </Text>
                  </View>
                  <View>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, left: 10 },
                      ]}
                    >
                      If your friend signs up using your code then both you and your friend get
                      additional coins for free
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    Layout.alignItemsCenter,
                    Layout.justifyContentCenter,
                    Layout.rowHCenter,
                    {
                      width: 120,
                      height: 30,
                      backgroundColor: Colors.screenBackgroundColor,
                      borderRadius: 15,
                      left: 25,
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      Layout.rowHCenter,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    You get{' '}
                  </Text>
                  <Image
                    style={{
                      width: 16,
                      height: 16,
                      left: 2,
                    }}
                    source={Images.coin.coinShareStar}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      Layout.rowHCenter,
                      { color: Colors.streakTextColor, left: 8 },
                    ]}
                  >
                    50
                  </Text>
                </View>
              </View>
              <View style={{ justifyContent: 'flex-end' }}>
                <TouchableOpacity onPress={socialShare}>
                  <PrimaryGradient
                    styleProp={[
                      styles.smallBtn,
                      Layout.justifyContentCenter,
                      { height: 48, borderRadius: 12, marginTop: '4%' },
                    ]}
                  >
                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                      <Text
                        style={[
                          Fonts.fontSizeRegular,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        Share Link
                      </Text>
                    </View>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    minHeight: 350,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  line: {
    position: 'absolute',
    top: '65%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textGray,
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
  smallBtn: {
    height: 32,
    borderRadius: 9,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ReferandearnBottomsheet;
