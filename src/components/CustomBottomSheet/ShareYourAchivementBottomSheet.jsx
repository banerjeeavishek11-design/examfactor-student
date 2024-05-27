import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import Share from 'react-native-share';
import { useSelector } from 'react-redux';
import { getReferralDetails } from '../../services/studentService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';
import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ShareYourAchivementBottomSheet = (props) => {
  const { shareYourAchivementsBottomSheetVisible, setShareYourAchivementsBottomSheetVisible } =
    props;
  const { Layout, Images, Fonts } = useTheme();
  const [referralDetails, setReferralDetails] = useState();

  const coinVal = useSelector((state) => state.coinStore.coinContainer);
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);
  const examName = selectedGoals[0].exams[0].exam;
  const isTablet = Dimensions.get('window').width >= 600;
  useEffect(() => {
    getReferralDetailsData();
  }, [shareYourAchivementsBottomSheetVisible]);

  const handleSlideDown = () => {
    // setIsCodeCopied(false);
    setShareYourAchivementsBottomSheetVisible(false);
  };

  const getReferralDetailsData = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getReferralDetails(accessToken)
      .then((res) => {
        setReferralDetails(res.data);
      })
      .catch((error) => {
        if (error.code === 'invalid_grant') {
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

  const socialShare = async () => {
    try {
      const shareOptions = {
        title: 'Examfactor',
        message: `I am practicing with the most realistic ${selectedGoals[0].categoryName} ${examName} test series. Sign up and you will get 50 coins for free to buy this. Your referral code is: ${referralDetails.referralCode}`,
        url: 'https://www.examfactor.com/share/coins',
      };
      await Share.open(shareOptions);
    } catch (error) {
      //   console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={shareYourAchivementsBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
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
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.rowHCenter,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  height: 'auto',
                  borderTopRightRadius: 10,
                  borderTopLeftRadius: 10,
                },
              ]}
            >
              <Image
                style={{
                  width: 95,
                  height: 80,
                  top: -1,
                  // width: "20%",
                }}
                source={Images.scholarShipTest.trophy}
                resizeMode={'contain'}
              />
              <View style={{ width: '65%', left: 20 }}>
                <Text
                  style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
                >
                  You are doing great & have earned{' '}
                  <Text style={{ color: '#FAB123' }}>{coinVal}</Text> coins.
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
            </View>

            <View style={[Layout.paddingForCard]}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightSmall,
                  { color: Colors.streakTextColor, marginTop: '1%' },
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
                        Share Your Achievement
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
    backgroundColor: 'rgba(0, 0, 0, 1)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    // height: 500,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    // borderTopWidth: 2,
    // borderColor: Colors.textGray,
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
    top: '70%',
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
    marginTop: '5%',
  },
  smallBtn: {
    height: 32,
    borderRadius: 9,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBoxVerticalLine: {
    width: 1.5,
    height: 30,
    backgroundColor: '#3DD598',
    left: 9.5,
  },
});

export default ShareYourAchivementBottomSheet;
