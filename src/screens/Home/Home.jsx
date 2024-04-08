import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
  Animated,
  RefreshControl,
  Clipboard,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import {
  Header,
  SubjectDetailsCarousel,
  TestimonialsCarousel,
  Blogscarousel,
  NewStory,
  ReferandearnBottomsheet,
  ChangeYourCategoryBottomSheet,
  PrimaryGradient,
  SubjectPreparednessCarousel,
  TestSubjectPreparednessCarousel,
  CoinRedemptionBottomSheet,
  MakepaymentBottomSheet,
  CoinEarnModal,
  SelectOptionBeforeMakePaymentBottomSheet,
  AutoProfileBottomSheet,
  ScholarShipTestAllSubjectBottomSheet,
  SubjectPreparednessCard,
} from "../../components";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { getCouponDetails } from "../../services/couponService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from "react-native-linear-gradient";
import { getDayStreak } from "../../services/streakService";
import { useSelector } from "react-redux";
import { getProductsData } from "../../services/productService";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";
import { getAssessmentsData } from "../../services/assessmentService";
import {
  getSocialProofText,
  getScholarShipTestResult,
} from "../../services/studentService";
import WebEngage from "react-native-webengage";
import { userActivity } from "../../utils/userActivity";
import {
  getCoinDetails,
  getCoinDetailsMsgUpdate,
} from "../../services/coinService";
import { getMyProfile } from "../../services/myProfileService";
import moment from "moment";

var webengage = new WebEngage();

const Home = ({ route }) => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [rating, setRating] = useState(5);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);
  const [
    coinRedemptionBottomSheetVisible,
    setCoinRedemptionBottomSheetVisible,
  ] = useState(false);
  const [
    selectOptionBeforeMakePaymentBottomSheetVisible,
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible,
  ] = useState(false);
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);
  const [couponsDetails, setCouponsDetails] = useState([]);
  const [text, setText] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // const [dayStreak, setDayStreak] = useState();
  const dayStreak = [
    {
      id: 1,
      day: "M",
      select: true,
    },
    {
      id: 2,
      day: "T",
      select: true,
    },
    {
      id: 3,
      day: "W",
      select: true,
    },
    {
      id: 4,
      day: "T",
      select: true,
    },
    {
      id: 5,
      day: "F",
      select: false,
    },
    {
      id: 6,
      day: "S",
      select: false,
    },
    {
      id: 7,
      day: "S",
      select: false,
    },
  ];
  const [socialProofText, setSocialProofText] = useState();

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  const [refreshing, setRefreshing] = React.useState(false);
  const [planOptions, setPlansOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [assessmentId, setAssessmentId] = useState();
  const [isCodeCopied, setIsCodeCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedSubjectCode, setSelectedSubjectCode] = useState("");
  const [showFetchCoinDetails, setShowFetchCoinDetails] = useState({});
  const [showAutoProfileBottomSheet, setShowAutoProfileBottomSheet] =
    useState(false);
  const [
    openScholarShipTestAllSubjectBottomSheetVisible,
    setOpenScholarShipTestAllSubjectBottomSheetVisible,
  ] = useState(false);
  const [scholarShipResult, setScholarShipResult] = useState();
  const [isCouponValid, setIsCouponValid] = useState(false);
  const isInitialRender = useRef(true);
  const [profileData, setProfileData] = useState();

  useEffect(() => {
    // fetchMyProfileDetails();
    // showSocialProofText();
    // getCouponDetailsByToken();
    // getDayStreakDetailsByToken();
    // loadPlans();
    // getScholarShipTestResultDetailsByStudentId();
    // const tabPath = '/post-login/HomeTab';
    // userActivity(tabPath);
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
    //socialProofText is true
    if (true) {
      setText([
        `${socialProofText?.questionAttempted || ""
        } questions attempted in last 90 days`,
        `${socialProofText?.subscriptionPurchased || ""
        } subscription sold in last 90 days`,
        `${socialProofText?.testAttempted || ""
        } tests attempted by learners in last 90 days`,
      ]);
    }
  }, [socialProofText]);

  // useEffect(() => {
  //   if (refreshing) {
  //     getCouponDetailsByToken();
  //     getDayStreakDetailsByToken();
  //     loadPlans();
  //     getScholarShipTestResultDetailsByStudentId();
  //     fetchCoinDetails();
  //   }
  // }, [refreshing]);

  // useFocusEffect(
  //   React.useCallback(() => {
  //     getScholarShipTestResultDetailsByStudentId();
  //     fetchCoinDetails();
  //   }, [])
  // );

  // useEffect(() => {
  //   const getAssessments = async () => {
  //     let parameters = {
  //       page: 0,
  //       size: 1,
  //       summary: true,
  //       mode: 'ALL',
  //       assessmentType: 'SCHOLARSHIP_TEST',
  //       state: 'PUBLISHED',
  //     };
  //     const accessToken = await AsyncStorage.getItem('accessToken');
  //     await getAssessmentsData(accessToken, parameters)
  //       .then((res) => {
  //         // setAssessmentId(res.data.content[0]?.id);
  //       })
  //       .catch((error) => {
  //         if (error.code === 'invalid_grant') {
  //           console.log('assessmentsErr', error, error.code);
  //           navigation.reset({
  //             index: 0,
  //             routes: [{ name: 'Login' }],
  //           });
  //           AsyncStorage.removeItem('accessToken');
  //           notifyMessage('Login required');
  //         } else {
  //           notifyMessage('Something went wrong while fetching coupon details');
  //         }
  //       });
  //   };
  //   getAssessments();
  // }, [refreshing]);

  useEffect(() => {
    if (!isInitialRender.current) {
      onRefresh();
    } else {
      // Update the ref to false after the initial render
      isInitialRender.current = false;
    }
  }, [selectedGoals]);

  const showSocialProofText = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getSocialProofText(accessToken)
      .then((res) => {
        setSocialProofText(res.data);
      })
      .catch((error) => {
        console.log("errorFromSocialProof", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching coupon details");
        }
      });
  };

  const getCouponDetailsByToken = async () => {
    let params = {
      page: 0,
      size: 10,
      active: true,
      categoryId: selectedGoals[0].categoryName,
      examId: selectedGoals[0].exams[0].examId,
      couponType: "GENERAL_DISCOUNT",
    };
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getCouponDetails(accessToken, params)
      .then((res) => {
        console.log("res from coupon", res.data);
        // let filteredCoupon = res.data.content.filter(
        //   (ele) => ele.couponType === 'GENERAL_DISCOUNT'
        // );
        setCouponsDetails(res.data);
      })
      .catch((error) => {
        console.log("consolefromHomeForCoupons", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching coupon details");
        }
      });
  };

  const getDayStreakDetailsByToken = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getDayStreak(accessToken)
      .then((res) => {
        setDayStreak(res.data);
      })
      .catch((error) => {
        console.log("consolefromHomeForCoupons", error);
        if (error?.response?.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching day streak");
        }
      });
  };

  const loadPlans = async () => {
    setLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await getProductsData(accessToken, {
        active: true,
        catagoryCode: selectedGoals[0].categoryName,
        examId: selectedGoals[0].exams[0].examId,
        keyFeature: "PRACTICE",
        state: "PUBLISHED",
        sort: "rowCreatedDate dsc",
      });
      setPlansOptions(
        res.data.content.map((val) => {
          return {
            months: val.studentTenure,
            price: val.totalPriceAfterDiscount,
            summary: val.faqs,
            coupons: val.coupons.sort(
              (a, b) => a.displayOrder - b.displayOrder
            ),
          };
        })
      );
      setLoading(false);
    } catch (error) {
      console.log("product list error", error);
      setLoading(false);
      if (error?.response?.status === 401 || error.code === "invalid_grant") {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while fetching prices");
        setmakePaymentBottomSheetVisible(false);
      }
    }
  };

  const fetchMyProfileDetails = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    getMyProfile(accessToken)
      .then((res) => {
        const { fullName, dob, email } = res.data;
        if (!fullName || !dob || !email) {
          setProfileData({ fullName, dob, email });
          setShowAutoProfileBottomSheet(true);
        } else {
          fetchCoinDetails();
        }
      })
      .catch((error) => {
        console.log("errorFromFetchProfileDetails", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching Profile details");
        }
      });
  };

  const fetchCoinDetails = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const userName = await AsyncStorage.getItem("studentId");
    getCoinDetails(accessToken, userName)
      .then((res) => {
        setShowFetchCoinDetails(res.data);
        if (res.data?.status === "success") {
          setShowModal(true);
          const id = res.data.id;
          fetchCoinDetailsMsgUpdate(accessToken, id, userName);
        }
        setTimeout(() => {
          setShowModal(false);
        }, 5000);
      })
      .catch((error) => {
        console.log("errorFromFetchCoinDetails", error);
        if (error.code === "invalid_grant") {
          console.log("errorFromFetchCoinDetails", error);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching coupon details");
        }
      });
  };

  const fetchCoinDetailsMsgUpdate = async (accessToken, id, userName) => {
    getCoinDetailsMsgUpdate(accessToken, id, userName)
      .then((res) => { })
      .catch((error) => {
        console.log("errorFromFetchCoinDetails", error);
        if (error.code === "invalid_grant") {
          console.log("assessmentsErr", error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching coupon details");
        }
        console.log("errorFromFetchDetails", error);
      });
  };

  const getScholarShipTestResultDetailsByStudentId = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const studentId = await AsyncStorage.getItem("studentId");
    let queryParams = {
      studentId: studentId,
      result: "assigncoupon",
    };
    getScholarShipTestResult(accessToken, queryParams)
      .then((res) => {
        setScholarShipResult(res.data);
      })
      .catch((error) => {
        console.log("error from scholarship result", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        }
        console.log("error From scholarship result", error);
      });
  };

  // useEffect(() => {
  //   const couponValidityDate = new Date(
  //     scholarShipResult?.scholarshipCouponValidity
  //   );
  //   console.log('couponValidityDate', couponValidityDate);
  //   const currentDate = new Date();

  //   setIsCouponValid(currentDate < couponValidityDate);
  // }, [scholarShipResult?.scholarshipCouponValidity]);

  // const originalDate = scholarShipResult?.scholarshipCouponValidity;
  // const parsedDate = moment(originalDate);
  // const formattedDate = parsedDate.format('MMM D, YYYY');

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  const openCoinRedeptionModal = () => {
    // setCoinRedemptionBottomSheetVisible(true);
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(true);
  };

  const openMakePaymentBottomSheet = () => {
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(true);
    webengage.track("select_plan_button_clicked", {
      select_plan_button_clicked: "clicked",
    });
  };

  const handleCopyCode = (code) => {
    Clipboard.setString(code);
    setIsCodeCopied(true);
    setTimeout(() => {
      setIsCodeCopied(false);
    }, 3000);
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };
  const goToCouponsDetailsScreen = (couponCode) => {
    // navigation.navigate("CouponsDetails", { couponCode });
  };
  const goToSubjectInsightsScreen = async () => {
    navigation.navigate("SubjectInsights", { subjectId: selectedSubjectCode });
  };

  return (
    <View style={[Layout.container]}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={{ backgroundColor: "#0D0D1B" }}>
        <Header
          goToCoinScreen={goToCoinScreen}
          openCategoryBottomSheet={openCategoryBottomSheet}
          refresh={refreshing}
        />
      </View>
      {/* <CoinEarnModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        addCoinMsg={showFetchCoinDetails.addCoinMsg}
        addCoin={showFetchCoinDetails.addCoin}
        coinExpiryDate={showFetchCoinDetails.coinExpiryDate}
      /> */}
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View
          style={[
            Layout.paddingForFullScreen,
            {
              paddingBottom: "15%",
            },
          ]}
        >
          {text.length ? (
            <View
              style={[
                styles.memberTookTestCard,
                Layout.fullWidth,
                {
                  paddingHorizontal: "4%",
                },
              ]}
            >
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Image
                  style={{ width: 46, height: 25 }}
                  source={Images.homeScreen.group}
                  resizeMode={"contain"}
                />
                <View
                  style={{
                    minHeight: 40,
                    width: "90%",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                  }}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.memberTookTestTextColor,
                        paddingLeft: "2%",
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
              { marginTop: 15 },
            ]}
          >
            <View style={{ width: "70%" }}>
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
                  style={{ width: 7, height: 11, top: -1 }}
                  source={Images.assessment.seeAllArrow}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>

          <View>
            {/* <SubjectPreparednessCarousel
              refresh={refreshing}
              setSelectedSubjectCode={setSelectedSubjectCode}
            /> */}
            <SubjectPreparednessCard />
            <TestSubjectPreparednessCarousel
              refresh={false}
              setSelectedSubjectCode={setSelectedSubjectCode}
            />
          </View>

          {/* <View
            style={[
              styles.subjectAchiveScoreView,
              Layout.fullWidth,
              { height: 300 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeLarge,
                Fonts.fontSizeExtraSmall,
                { color: Colors.white, marginTop: "5%" },
              ]}
            >
              Physics
            </Text>
            <View style={{ marginTop: "3%" }}>
              <Concentrix scorePercentage={scorePercentage} />
            </View>
            <Progressbar percentage={progressPercentage} />
            {scorePercentage > 0 ? (
              <TouchableOpacity style={{ top: "-12%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  IMPROVE YOUR SCORE
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={{ top: "-12%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  CHECK YOUR SCORE
                </Text>
              </TouchableOpacity>
            )}
          </View> */}

          {/* TODO: discuss this data */}
          {/* <View
            style={[
              styles.progresJourneyView,
              Layout.justifyContentCenter,
              Layout.fullWidth,
              Layout.paddingForCard,
            ]}
          >
            <View style={styles.calloutArrow2} />
            <View style={styles.calloutArrow} />
            <View style={[Layout.row]}>
              <Image
                style={{ width: 40, height: 40 }}
                source={Images.homeScreen.smile}
                resizeMode={"contain"}
              />
              <View style={{ width: "80%", marginLeft: "4%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  It seems you have made progress. Now, let's embark on a
                  personalized journey to delve deeper
                </Text>
              </View>
            </View>
          </View> */}
          {/* 
          <View
            style={[
              styles.scholarshipTestcard,
              Layout.fullWidth,
              Layout.paddingForCard,
              { minHeight: 104 },
            ]}
          >
            <View style={styles.backgroundContainerBatch}>
              <ImageBackground
                source={Images.homeScreen.batch}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={styles.getRewardView}>
              {isCouponValid ? (
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    { color: Colors.white },
                  ]}
                >
                  COLLECT REWARD
                </Text>
              ) : (
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    { color: Colors.white },
                  ]}
                >
                  GET REWARDS
                </Text>
              )}
            </View>
            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
              <View style={[{ width: '65%' }]}>
                {isCouponValid ? (
                  <Text
                    style={[
                      Fonts.fontSizeLarge,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, marginTop: '3%', width: '80%' },
                    ]}
                  >
                    You have won{' '}
                    <Text style={{ color: Colors.earnAdisCountCOuponText }}>
                      {scholarShipResult?.coupon?.discountValue?.discountValue}%
                      scholarship
                    </Text>
                  </Text>
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeLarge,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, marginTop: '3%' },
                    ]}
                  >
                    Scholarship Test
                  </Text>
                )}
                {isCouponValid ? (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: 'rgba(255, 255, 255, 0.7)', marginTop: '2%' },
                    ]}
                  >
                    Expires on {formattedDate}
                  </Text>
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: 'rgba(255, 255, 255, 0.7)', marginTop: '2%' },
                    ]}
                  >
                    Take this 10 minute quiz and
                  </Text>
                )}
                {isCouponValid ? (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      {
                        color: '#49E1FB',
                        marginTop: '1%',
                        fontFamily: 'Poppins-Italic',
                      },
                    ]}
                  >
                    You can avail to buy any product
                  </Text>
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.earnAdisCountCOuponText,
                        marginTop: '1%',
                      },
                    ]}
                  >
                    earn a discount coupon
                  </Text>
                )}
              </View>
              {isCouponValid ? (
                <View style={[{ width: '32%' }]}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('ScholarShipTestResult', {
                        showScholarShipResult: true,
                        assessmentIdFromScholarshipResult:
                          scholarShipResult?.assessmentId,
                      })
                    }
                  >
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        Redeem
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={[{ width: '32%' }]}>
                  <TouchableOpacity
                    onPress={() =>
                      setOpenScholarShipTestAllSubjectBottomSheetVisible(true)
                    }
                  >
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        START
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View> */}

          {/* <View style={{ marginTop: '8%' }}>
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

          <View
            style={[
              styles.daystreakView,
              Layout.fullWidth,
              Layout.paddingForCard,
              { minHeight: 166, },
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
                  resizeMode={"contain"}
                />
              </View>
              <View style={{ marginLeft: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  {/* {dayStreak?.streakCount} */}5 day streak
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
                { marginTop: "3%", width: "90%" },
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
                          backgroundColor: ele?.select
                            ? "#3DD598"
                            : Colors.textGray,
                        },
                      ]}
                    >
                      {ele?.select &&
                        <View>
                          <Image
                            style={{ width: 10, height: 8 }}
                            source={Images.homeScreen.checkIcon}
                            resizeMode={"contain"}
                          />
                        </View>
                      }
                    </View>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        {
                          color:
                            ele?.select !== true ? Colors.textGray : "#3DD598",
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
                  marginTop: "6%",
                  opacity: Opacity.opacity,
                },
              ]}
            >
              Daily Goal: Practice for 10 mins or attempt 5 questions
            </Text>
            {/* <View style={[Layout.rowHCenter, { marginTop: "5%" }]}>
              <Image
                style={{ width: 20, height: 20, marginRight: "5%" }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Earn 50 coins on 7 day streak
              </Text>
            </View> */}
          </View>

          {/* <View
            style={[
              styles.planCard,
              Layout.fullWidth,
              Layout.paddingForCard,
              { backgroundColor: Colors.CardBackgroundColor },
            ]}
          >
            <View
              style={[
                styles.backgroundContainerStar,
                Layout.top0,
                Layout.right0,
              ]}
            >
              <ImageBackground
                source={Images.homeScreen.star}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={{ width: '100%' }}>
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                ]}
              >
                <View style={{ width: '60%' }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.earnAdisCountCOuponText },
                    ]}
                  >
                    Ace your CUET preparation with full length Mocks.
                  </Text>
                  <View
                    style={[
                      Layout.row,
                      Layout.alignItemsCenter,
                      { width: '32%', marginTop: '3%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      starting at{' '}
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
                <View style={{ width: '40%', marginTop: '5%' }}>
                  <TouchableOpacity onPress={openMakePaymentBottomSheet}>
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        BUY MOCKS
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View> */}
          {/* 
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: '10%',
                opacity: Opacity.opacity,
              },
            ]}
          >
            OFFERS
          </Text> */}
{/*           
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {couponsDetails?.map((item, i) => (
              <View style={styles.offersCard} key={i}>
                <View onPress={() => goToCouponsDetailsScreen(item.code)}>
                  <LinearGradient
                    start={{ x: 0.0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={['#FF575F', '#D63BB3', '#954BCF']}
                    style={{ borderRadius: 16, minHeight: 100 }}
                  >
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        { padding: '4%', marginTop: '3%' },
                      ]}
                    >
                      <Image
                        source={require('../../theme/assets/images/percentage.png')}
                        style={{ width: 20, height: 20, marginLeft: '2%' }}
                      />
                      <View style={{ width: '85%' }}>
                        <View
                          style={[
                            Layout.display,
                            Layout.rowHCenter,
                            Layout.justifyContentBetween,
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
                            ]}
                          >
                            {item?.code}
                          </Text>
                          <TouchableOpacity
                            onPress={() => handleCopyCode(item.code)}
                          >
                            <Image
                              source={require('../../theme/assets/images/copy.png')}
                              style={{
                                width: 20,
                                height: 20,
                                marginRight: '2%',
                              }}
                            />
                          </TouchableOpacity>
                          {isCodeCopied &&
                            notifyWarningMessage('Code Copied!!!')}
                        </View>
                        <View style={{ width: '85%', marginTop: '3%' }}>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.white },
                            ]}
                          >
                            Get {item.discountValue.discountValue}% on total
                            payable bill up to Rs.{' '}
                            {item.discountValue.minimumCartValue}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </LinearGradient>
                </View>
              </View>
            ))}
          </ScrollView> */}
{/* 
          <View
            style={[
              styles.reedemCard,
              Layout.fullWidth,
              Layout.paddingForCard,
              { backgroundColor: Colors.CardBackgroundColor },
            ]}
          >
            <View
              style={[
                styles.backgroundContainerCoin,
                Layout.top0,
                Layout.right0,
              ]}
            >
              <ImageBackground
                source={Images.homeScreen.backgroundCoin}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={{ width: '67%' }}>
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                ]}
              >
                <Image
                  style={{ width: 28, height: 28, marginRight: '6%' }}
                  source={Images.header.coin}
                  resizeMode={'contain'}
                />
                <View style={{ width: '88%' }}>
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
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Redeem your coins to buy tests!
                  </Text>
                </View>
                <View style={{ width: '42%' }}>
                  <TouchableOpacity onPress={openCoinRedeptionModal}>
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
            </View>
          </View> */}

          <View
            style={[
              Layout.display,
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              { marginTop: "6%", width: "100%" },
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
          {/* 
          <View style={{ marginTop: "2%" }}>
            <TestimonialsCarousel rating={20} refresh={refreshing} />

            {/* <Text style={{color:'white'}}>kkkkk</Text> */}
{/* 
          <View
            style={[
              Layout.fullWidth,
              {
                backgroundColor: Colors.CardBackgroundColor,
                height: 172,
                borderRadius: 12,
                padding: 20,
              },
            ]}
          >
            <View
              style={{
                height: 56,
                width: 56,
                borderRadius: 28,
                backgroundColor: Colors.textGray800,
                justifyContent: "center",
              }}
            >
              <Image
                source={Images.homeScreen.toDo}
                style={{
                  height: 30,
                  width: 30,
                  resizeMode: "contain",
                  alignSelf: "center",
                }}
              />
            </View>
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, marginTop: "2%" },
              ]}
            >
              See Details
            </Text>
            <Text
              style={[
                Fonts.fontSizeSmall,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              Know your details on one click and get all information
            </Text>
          </View> */}

          {/* </View> */}


          {/* <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: '-3%' },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              BLOGS
            </Text>
          </View>  */}

          <View style={{ marginTop: '2%', }}>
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
                marginTop: '3%'
              },
            ]}
          >
            Made with ❤️ in India
          </Text>

        </View>

      </ScrollView>
      {/* <ReferandearnBottomsheet
        setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
        referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
      /> */}
      {/* <ChangeYourCategoryBottomSheet
        setchangeYourCategoryBottomsheetVisible={
          setchangeYourCategoryBottomsheetVisible
        }
        changeYourCategoryBottomsheetVisible={
          changeYourCategoryBottomsheetVisible
        }
        text={'Change your goal'}
      /> */}
      {/* <CoinRedemptionBottomSheet
        setCoinRedemptionBottomSheetVisible={
          setCoinRedemptionBottomSheetVisible
        }
        coinRedemptionBottomSheetVisible={coinRedemptionBottomSheetVisible}
      /> */}
      {/* <MakepaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
        keyFeature={'PRACTICE'}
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
      {/* <AutoProfileBottomSheet
        setShowAutoProfileBottomSheet={setShowAutoProfileBottomSheet}
        showAutoProfileBottomSheet={showAutoProfileBottomSheet}
        fetchMyProfileDetails={fetchMyProfileDetails}
        fetchCoinDetails={fetchCoinDetails}
        profile={profileData}
      /> */}
      {/* <ScholarShipTestAllSubjectBottomSheet
        setOpenScholarShipTestAllSubjectBottomSheetVisible={
          setOpenScholarShipTestAllSubjectBottomSheetVisible
        }
        openScholarShipTestAllSubjectBottomSheetVisible={
          openScholarShipTestAllSubjectBottomSheetVisible
        }
      /> */}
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
    alignContent: "center",
    justifyContent: "center",
  },
  subjectAchiveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    marginTop: "3%",
    alignItems: "center",
    paddingBottom: "4%",
  },
  progresJourneyView: {
    marginTop: "8%",
    borderWidth: 2,
    borderColor: Colors.earnAdisCountCOuponText,
    borderRadius: 16,
    backgroundColor: "rgba(255, 171, 72, 0.2)",
    position: "relative",
  },
  calloutArrow: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderTopWidth: 0,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 10,
    borderTopColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#3E2906",
    borderLeftColor: "transparent",
    position: "absolute",
    top: -10,
    left: "55%",
    transform: [{ translateX: -5 }],
  },
  calloutArrow2: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderTopWidth: 0,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 10,
    borderTopColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: Colors.earnAdisCountCOuponText,
    borderLeftColor: "transparent",
    position: "absolute",
    top: -12,
    left: "55%",
    transform: [{ translateX: -5 }],
  },
  calloutText: {
    color: "white",
    fontSize: 16,
  },
  scholarshipTestcard: {
    backgroundColor: Colors.CardBackgroundColor,
    // marginTop: "12%",
    borderRadius: 14,
  },
  getRewardView: {
    width: "auto",
    height: 20,
    borderRadius: 3,
    justifyContent: "center",
    paddingLeft: "2%",
    paddingRight: "2%",
    paddingTop: "1%",
    paddingBottom: "0%",
    backgroundColor: Colors.getRewardCardBackgroundColor,
    position: "absolute",
    top: -10,
    left: 12,
  },
  button: {
    padding: 8,
    paddingRight: 14,
    paddingLeft: 14,
    paddingTop: 10,
    borderRadius: 9,
    display: "flex",
    alignItems: "center",
  },
  backgroundContainerBatch: {
    position: "absolute",
    top: 0,
    right: 5,
    width: 55,
    height: 92,
  },
  daystreakView: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: "8%",
  },
  backgroundContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 110,
    height: 166,
  },
  backgroundImage: {
    resizeMode: "cover",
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
    marginTop: "8%",
    elevation: 5,
    borderBottomWidth: 2,
    borderBottomColor: Colors.mocksSubTitleColor,
    borderLeftWidth: 2,
    borderLeftColor: Colors.mocksSubTitleColor,
  },
  backgroundContainerStar: {
    position: "absolute",
    width: 90,
    height: 88,
  },
  offersCard: {
    width: 270,
    height: "auto",
    borderRadius: 16,
    marginHorizontal: 15,
    marginLeft: 0,
    marginTop: 20,
  },
  offersSmallCard: {
    height: 20,
    borderRadius: 3,
    justifyContent: "center",
    padding: "2%",
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: Colors.offersSmallCardBackgroundColor,
    position: "absolute",
    top: -10,
    left: 15,
    zIndex: 5,
  },
  reedemCard: {
    height: 89,
    borderRadius: 14,
    marginTop: "8%",
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: "absolute",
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
    borderColor: "transparent",
  },
  notSelectedStoryContainer: {
    borderColor: "#FF575F",
  },
  storyImage: {
    width: 36,
    height: 36,
    borderRadius: 50,
    borderColor: "#fff",
    borderWidth: 1,
  },
});
