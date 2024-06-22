import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
  RefreshControl,
  Dimensions,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { Header, Blogscarousel, SubjectPreparednessCarousel } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { moderateScale } from 'react-native-size-matters';
import { getDayStreak } from '../../services/streakService';
import { notifyMessage } from '../../utils/error-toast-API';
import { getSocialProofText } from '../../services/studentService';
const Home = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  const [text, setText] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dayStreak, setDayStreak] = useState([]);
  const isTablet = Dimensions.get('window').width >= 600;
  const [socialProofText /* , setSocialProofText */] = useState();

  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);
  const [refreshing, setRefreshing] = React.useState(false);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedSubjectCode, setSelectedSubjectCode] = useState('');

  const isInitialRender = useRef(true);
  // const isTablet = useSelector((state) => state.screenDimensions.isTablet);

  useEffect(() => {
    // fetchMyProfileDetails();
    // showSocialProofText();
    // getCouponDetailsByToken();
    // getDayStreakDetailsByToken();
    // loadPlans();
    // getScholarShipTestResultDetailsByStudentId();
    // const tabPath = '/post-login/HomeTab';
    // userActivity(tabPath);

    getDayStreak()
      .then((res) => {
        setDayStreak(
          res.data?.streaks.map((st) => {
            return { ...st, day: st.day.substring(0, 1) };
          })
        );
      })
      .catch(notifyMessage);

    getSocialProofText()
      .then(() => {
        // setSocialProofText(sp.data);
      })
      .catch(notifyMessage);
  }, []);

  useEffect(() => {
    let intervalId;
    if (text.length) {
      intervalId = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % text.length);
      }, 5000);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [text]);

  useEffect(() => {
    // if (socialProofText) {
    setText([
      `${socialProofText?.questionAttempted || '-'} questions attempted in last 90 days`,
      `${socialProofText?.subscriptionPurchased || '-'} subscription sold in last 90 days`,
      `${socialProofText?.testAttempted || '-'} tests attempted by learners in last 90 days`,
    ]);
    // }
  }, [socialProofText]);

  useEffect(() => {
    if (!isInitialRender.current) {
      onRefresh();
    } else {
      // Update the ref to false after the initial render
      isInitialRender.current = false;
    }
  }, [selectedGoals]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const goToSubjectInsightsScreen = () => {
    navigation.navigate('SubjectInsights', { subjectId: selectedSubjectCode });
  };

  return (
    <View style={[Layout.container]}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <Header refresh={refreshing} />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View
          style={[
            Layout.paddingForFullScreen,
            {
              paddingBottom: '15%',
            },
          ]}
        >
          {text.length ? (
            <View
              style={[
                styles.memberTookTestCard,
                Layout.fullWidth,
                {
                  paddingHorizontal: '4%',
                },
              ]}
            >
              <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 46, height: 25 }}
                  source={Images.homeScreen.group}
                  resizeMode={'contain'}
                />
                <View
                  style={{
                    minHeight: 40,
                    width: '90%',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                  }}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.memberTookTestTextColor,
                        paddingLeft: '2%',
                      },
                    ]}
                  >
                    {text[currentIndex]}
                  </Text>
                </View>
              </View>
            </View>
          ) : null}

          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: 32 },
            ]}
          >
            <View style={{ width: '70%' }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                SUBJECT LEVEL PREPAREDNESS
              </Text>
            </View>
            <TouchableOpacity onPress={goToSubjectInsightsScreen}>
              <View style={[Layout.display, Layout.rowHCenter]}>
                <Text
                  style={[
                    Fonts.fontWeightTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor, marginRight: 5 },
                  ]}
                >
                  SEE DETAILS
                </Text>
                <Image
                  style={{ width: 7, height: 11, top: -1.5 }}
                  source={Images.assessment.seeAllArrow}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>

          <View
            style={{
              marginTop: isTablet ? moderateScale(10) : 0,
            }}
          >
            <SubjectPreparednessCarousel
              refresh={refreshing}
              setSelectedSubjectCode={setSelectedSubjectCode}
            />
          </View>

          <View
            style={[
              styles.daystreakView,
              Layout.fullWidth,
              Layout.paddingForCard,
              {
                minHeight: 166,
                marginTop: isTablet ? moderateScale(1) : 32,
              },
            ]}
          >
            <View style={styles.backgroundContainer}>
              <ImageBackground
                source={Images.homeScreen.backgroundStreak}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={[Layout.row, Layout.alignItemsCenter]}>
              <View>
                <Image
                  style={{ width: 32, height: 40 }}
                  source={Images.homeScreen.streak}
                  resizeMode={'contain'}
                />
              </View>
              <View style={{ marginLeft: isTablet ? moderateScale(8) : '5%' }}>
                <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.white }]}>
                  {dayStreak.length} day streak
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Longest streak: 10 days
                </Text>
              </View>
            </View>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                { marginTop: '3%', width: isTablet ? moderateScale(270) : '90%' },
              ]}
            >
              {dayStreak?.map((ele, index) => (
                <View key={index}>
                  <View style={[Layout.alignItemsCenter]}>
                    <View
                      style={[
                        styles.circleIcon2,
                        Layout.justifyContentCenter,
                        Layout.alignItemsCenter,
                        {
                          backgroundColor: ele?.select ? '#3DD598' : Colors.textGray,
                        },
                      ]}
                    >
                      {ele?.select && (
                        <View>
                          <Image
                            style={{ width: 10, height: 8 }}
                            source={Images.homeScreen.checkIcon}
                            resizeMode={'contain'}
                          />
                        </View>
                      )}
                    </View>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        {
                          color: ele?.select !== true ? Colors.textGray : '#3DD598',
                          top: 5,
                        },
                      ]}
                    >
                      {/* {ele.day.charAt(0)} */}
                      {ele?.day}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  color: Colors.white,
                  marginTop: isTablet ? moderateScale(14) : '6%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              Daily Goal: Practice for 10 mins or attempt 5 questions
            </Text>
          </View>

          <View
            style={[
              Layout.display,
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              { marginTop: isTablet ? moderateScale(15) : '6%', width: '100%' },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              TESTIMONIALS
            </Text>
          </View>

          <View style={{ height: isTablet ? moderateScale(180) : 'auto', marginTop: '2%' }}>
            <Blogscarousel />
          </View>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              Layout.textAlignCenter,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                marginTop: isTablet ? moderateScale(0) : '3%',
              },
            ]}
          >
            Made with ❤️ in India
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  memberTookTestCard: {
    borderColor: Colors.memberTookTestCardBorderColor,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: Colors.memberTookTestCardBackgroundColor,
    height: 60,
    alignContent: 'center',
    justifyContent: 'center',
  },
  subjectAchiveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    marginTop: '3%',
    alignItems: 'center',
    paddingBottom: '4%',
  },
  progresJourneyView: {
    marginTop: '8%',
    borderWidth: 2,
    borderColor: Colors.earnAdisCountCOuponText,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 171, 72, 0.2)',
    position: 'relative',
  },
  calloutArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 10,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#3E2906',
    borderLeftColor: 'transparent',
    position: 'absolute',
    top: -10,
    left: '55%',
    transform: [{ translateX: -5 }],
  },
  calloutArrow2: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 10,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: Colors.earnAdisCountCOuponText,
    borderLeftColor: 'transparent',
    position: 'absolute',
    top: -12,
    left: '55%',
    transform: [{ translateX: -5 }],
  },
  calloutText: {
    color: 'white',
    fontSize: 16,
  },
  scholarshipTestcard: {
    backgroundColor: Colors.CardBackgroundColor,
    // marginTop: "12%",
    borderRadius: 14,
  },
  getRewardView: {
    width: 'auto',
    height: 20,
    borderRadius: 3,
    justifyContent: 'center',
    paddingLeft: '2%',
    paddingRight: '2%',
    paddingTop: '1%',
    paddingBottom: '0%',
    backgroundColor: Colors.getRewardCardBackgroundColor,
    position: 'absolute',
    top: -10,
    left: 12,
  },
  button: {
    padding: 8,
    paddingRight: 14,
    paddingLeft: 14,
    paddingTop: 10,
    borderRadius: 9,
    display: 'flex',
    alignItems: 'center',
  },
  backgroundContainerBatch: {
    position: 'absolute',
    top: 0,
    right: 5,
    width: 55,
    height: 92,
  },
  daystreakView: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 110,
    height: 166,
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  circleIcon1: {
    width: 24,
    height: 24,
    borderRadius: 15,
    backgroundColor: Colors.dayStreakBackgroundColor,
  },
  circleIcon2: {
    width: 24,
    height: 24,
    borderRadius: 15,
    backgroundColor: Colors.textGray,
  },
  planCard: {
    height: 103,
    borderRadius: 14,
    marginTop: '8%',
    elevation: 5,
    borderBottomWidth: 2,
    borderBottomColor: Colors.mocksSubTitleColor,
    borderLeftWidth: 2,
    borderLeftColor: Colors.mocksSubTitleColor,
  },
  backgroundContainerStar: {
    position: 'absolute',
    width: 90,
    height: 88,
  },
  offersCard: {
    width: 270,
    height: 'auto',
    borderRadius: 16,
    marginHorizontal: 15,
    marginLeft: 0,
    marginTop: 20,
  },
  offersSmallCard: {
    height: 20,
    borderRadius: 3,
    justifyContent: 'center',
    padding: '2%',
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: Colors.offersSmallCardBackgroundColor,
    position: 'absolute',
    top: -10,
    left: 15,
    zIndex: 5,
  },
  reedemCard: {
    height: 89,
    borderRadius: 14,
    marginTop: '8%',
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: 'absolute',
    width: 80,
    height: 77,
  },
  storyContainer: {
    width: 50,
    height: 50,
    padding: 5,
    borderRadius: 50,
    borderWidth: 2,
    marginLeft: 8,
  },
  selectedStoryContainer: {
    borderColor: 'transparent',
  },
  notSelectedStoryContainer: {
    borderColor: '#FF575F',
  },
  storyImage: {
    width: 36,
    height: 36,
    borderRadius: 50,
    borderColor: '#fff',
    borderWidth: 1,
  },
});
