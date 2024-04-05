import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import {
  Concentrix,
  Progressbar,
  SubjectPreparednessCard,
  TestSubjectPreparednessCard,
  TestSubjectPreparednessCarousel,
} from "../../components";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import {
  useRoute,
  useNavigation,
  useFocusEffect,
} from "@react-navigation/native";
import { CommonButton } from "../../theme";
import AntDesign from "react-native-vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  subjectPreparednessList,
  subjectInsightDetails,
} from "../../services/subjectPreparednessService";
import { bookMarkedQuestionsList } from "../../services/bookmarkService";
import {
  mySubjectInsightDetails,
  mySumaryMockDetails,
} from "../../services/mySubjectInsightsService";
import Feather from "react-native-vector-icons/Feather";
import { formatSecond2 } from "../../utils/date-time-utility";
import { useSelector } from "react-redux";
import { userActivity } from "../../utils/userActivity";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";

const SubjectInsights = () => {
  const progressPercentage = 60;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const route = useRoute();
  const { subjectId } = route.params;
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  const [subjectData, setSubjectData] = React.useState([
    {
      id: 1,
      sub: 'Physics'
    },
    {
      id: 2,
      sub: 'Chemistry'
    },
    {
      id: 3,
      sub: 'Mathematics'
    },
  ]);
  const [getSubjectDetailsAfterClick, setGetSubjectDetailsAfterClick] =
    useState();
  const [selectedSubject, setSelectedSubject] = useState(
    // subjectData.find((sub) => sub.subjectId === subjectId)
  );
  const [selectSubjectInsightDetails, setSelectSubjectInsightDetails] =
    useState();
  const [allBookmarkedQuestionsDetails, setAllBookmarkedQuestionsDetails] =
    useState();
  const [isLoading, setIsLoading] = useState(false);
  const [mySubjectInsight, setMySubjectInsight] = useState();
  const [subjectCodeForGetBookmarkData, setSubjectCodeForGetBookmarkData] =
    useState();
  const [mockSummaryData, setMockSummaryData] = useState([]);
  const [maxTime, setMaxTime] = useState(1000);
  const [thisWeek, setThisWeek] = useState(564);
  const [lastWeek, setLastWeek] = useState(675);
  const [peers, setPeers] = useState(1000);

  useFocusEffect(
    React.useCallback(() => {
      // const subject = subjectData.find((sub) => sub.subjectId === subjectId);
      // getBookmarkQuestions(subject?.subjectId);
    }, [subjectId])
  );

  useEffect(() => {
    const tabPath = `/post-login/HomeTab/SubjectInsights`;
    userActivity(tabPath);
    setIsLoading(true);
    // const subject = subjectData.find((sub) => sub.subjectId === subjectId);
    // if (subject) {
    //   getSubjectInsightsDetails(subject.subjectId);
    //   getBookmarkQuestions(subject.subjectId);
    //   getMySummaryMockReportDetails(subject?.subjectId);
    //   setSelectedSubject(subject);
    // } else {
    //   getSubjectInsightsDetails(subjectData[0].subjectId);
    //   getBookmarkQuestions(subjectData[0].subjectId);
    //   getMySummaryMockReportDetails(subjectData[0].subjectId);
    //   setSelectedSubject(subjectData[0]);
    // }
  }, [subjectId]);

  useEffect(() => { }, [selectedSubject]);

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const handleButtonPress = (subject, index) => {
    setGetSubjectDetailsAfterClick(subject);
    setSelectedSubject(subject);
    getSubjectInsightsDetails(subject?.subjectId);
    getBookmarkQuestions(subject?.subjectId);
    setSubjectCodeForGetBookmarkData(subject?.subjectId);
    getMySummaryMockReportDetails(subject?.subjectId);
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const getSubjectInsightsDetails = async (subjectCode) => {
    if (subjectCode) {
      setIsLoading(true);
      const accessToken = await AsyncStorage.getItem("accessToken");
      await subjectInsightDetails(accessToken, subjectCode)
        .then((res) => {
          setSelectSubjectInsightDetails(res.data);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsLoading(false);
          console.log("SubjectInsightserror", error);
        });
    }
  };

  const formattedAccuracy =
    selectSubjectInsightDetails?.accuracyPercentage.toFixed(2);

  const goToAssessmentInsightsScreen = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    await mySubjectInsightDetails(accessToken, selectedSubject?.subjectId)
      .then((res) => {
        setMySubjectInsight(res.data);
        setIsLoading(false);
        navigation.navigate("TestInsights", {
          mySubjectInsight: res.data,
        });
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === "invalid_grant") {
          console.log("Test Error", error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage(
            "Something went wrong while fetching Test Insight Details"
          );
        }
        console.log("errorFromFetchDetails", error);
      });
  };

  const getBookmarkQuestions = async (subjectCode) => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    bookMarkedQuestionsList(accessToken, subjectCode)
      .then((res) => {
        setAllBookmarkedQuestionsDetails(res?.data);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === "invalid_grant") {
          console.log("Bookmark Questions Error", error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage(
            "Something went wrong while fetching Bookmark Questions"
          );
        }
        console.log("errorFromFetchDetails", error);
      });
  };

  const goToBookMarkQuestionscreen = () => {
    navigation.navigate("BookmarkedQuestions", {
      selectedSubject: selectedSubject,
    });
  };

  const getMySummaryMockReportDetails = async (subjectCode) => {
    console.log("subjectCode from mocksummary", subjectCode);
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      let summaryData = await mySumaryMockDetails(accessToken);
      let filterData = summaryData?.data.filter(
        (ele) => ele.subjectCode === subjectCode
      );
      setMockSummaryData(filterData);
      console.log("filterData", filterData);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      if (error.code === "invalid_grant") {
        console.log("Test Error", error, error.code);
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Login required");
      } else {
        notifyMessage(
          "Something went wrong while fetching Test Insight Details"
        );
      }
    }
  };

  const findTimePercent = (seconds) => {
    return Math.floor((seconds / maxTime) * 100);
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "0%" }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex" },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: "10%" },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={[
          Layout.paddingForFullScreen,
          { paddingBottom: "0%", paddingTop: "2%" },
        ]}
      >
        <ScrollView
          ref={scrollViewRef}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          <View style={[Layout.row]}>
            {
              subjectData.map((subject, i) => {
                // const isSelected =
                //   subject.subjectId === selectedSubject.subjectId;
                return (
                  <TouchableOpacity
                    // key={subject.subjectId}
                    key={subject.id}

                    style={[
                      styles.button,
                      {
                        borderColor: Colors.buttonBorderColor,

                      },
                    ]}
                  // onPress={() => {
                  //   handleButtonPress(subject, i);
                  // }}
                  >
                    <Text
                      style={[
                        styles.buttonText,
                        // isSelected && { color: Colors.buttonBorderColor },
                      ]}
                    >
                      {subject.sub}
                    </Text>
                  </TouchableOpacity>
                );
              })}
          </View>
        </ScrollView>
      </View>
      {/* {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : ( */}
      <ScrollView contentContainerStyle={{ paddingBottom: "10%" }}>
        <View style={[Layout.paddingForFullScreen]}>
          {/* <SubjectPreparednessCard
              item={selectSubjectInsightDetails?.summary}
            /> */}
          <TestSubjectPreparednessCard item={mockSummaryData[75]} />
          {/* <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: 20 },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                CHAPTER INSIGHTS
              </Text>
              <TouchableOpacity>
                <Text
                  style={[
                    Fonts.fontWeightTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  SEE DETAILS
                </Text>
              </TouchableOpacity>
            </View> */}

          {/* <View
              style={[
                styles.totalNoOfChaptersCard,
                Layout.fullWidth,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  padding: "4%",
                },
              ]}
            >
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  {},
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.tinyOpacity },
                  ]}
                >
                  Number of chapters covered
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  -
                </Text>
              </View>
              <View style={styles.horizontalLine} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: "3%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.tinyOpacity },
                  ]}
                >
                  Strong areas
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  -
                </Text>
              </View>
              <View style={styles.horizontalLine} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: "3%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.tinyOpacity },
                  ]}
                >
                  Weak areas
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  -
                </Text>
              </View>
            </View> */}

          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: 20 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              HOME WORK INSIGHTS
            </Text>
            <TouchableOpacity onPress={goToAssessmentInsightsScreen}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor },
                ]}
              >
                SEE DETAILS
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={[
              styles.assessmentInsightCard,
              Layout.fullWidth,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                padding: "4%",
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Number of chapters covered
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                8/3
              </Text>
            </View>
            <View style={styles.horizontalLine} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Strong areas
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                18
              </Text>
            </View>
            <View style={styles.horizontalLine} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Weak areas
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                06
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.timeSpentCard,
              Layout.fullWidth,
              Layout.autoHeight,
              { backgroundColor: Colors.CardBackgroundColor, height: 170 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              Time spent
            </Text>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Feather name="arrow-down" color={"#FFAB48"} size={18} />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.lastWeekProgressBarColor,
                    top: 2,
                    marginLeft: "1%",
                  },
                ]}
              >
                44% down from previous week
              </Text>
            </View>
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                This week
              </Text>
              <View
                style={{
                  marginLeft: "4%",
                  width: "60%",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={[
                    styles.timeLine1,
                    { width: `${findTimePercent(thisWeek)}%` },
                  ]}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, marginLeft: "3%" },
                  ]}
                >
                  {/* {formatSecond2(thisWeek)}  */}
                  teststtt
                </Text>
              </View>
            </View>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Last week
              </Text>
              <View
                style={{
                  marginLeft: "4%",
                  width: "60%",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={[
                    styles.timeLine2,
                    { width: `${findTimePercent(lastWeek)}%` },
                  ]}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, marginLeft: "3%" },
                  ]}
                >
                  {/* {formatSecond2(lastWeek)} */}
                  tezttt
                </Text>
              </View>
            </View>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Peers
              </Text>
              <View
                style={{
                  marginLeft: "13%",
                  width: "60%",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={[
                    styles.timeLine3,
                    { width: `${findTimePercent(peers)}%` },
                  ]}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginLeft: "3%",
                    },
                  ]}
                >
                  {formatSecond2(peers)}
                </Text>
              </View>
            </View>
          </View>

          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: 20 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              SCHOOL WORK INSIGHTS
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('TestInsights')}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor },
                ]}
              >
                SEE DETAILS
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={[
              styles.assessmentInsightCard,
              Layout.fullWidth,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                padding: "4%",
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Number of test taken
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                24
              </Text>
            </View>
            <View style={styles.horizontalLine} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Accuracy percentage
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                55%
              </Text>
            </View>
            <View style={styles.horizontalLine} />

          </View>
          <CommonButton
            title={`See bookmarked questions (${allBookmarkedQuestionsDetails?.totalElements ?? 0
              })`}
            // subTitle={ele.subTitle}
            icon={<AntDesign name="arrowright" color={"#27D4FA"} size={20} />}
            titleColor={Colors.textGray}
            onPress={goToBookMarkQuestionscreen}
          // subTitleColor={Colors.buttonTextColor}
          />
        </View>
      </ScrollView>
      {/* )} */}
    </View>
  );
};

export default SubjectInsights;

const styles = StyleSheet.create({
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
    marginTop: 0,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonTextColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
  },
  activeButtonText: {
    color: Colors.buttonTextColor,
  },
  subjectAchiveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    alignItems: "center",
    paddingBottom: "5%",
  },
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: "5%",
    marginTop: "3%",
  },
  horizontalLine: {
    width: "100%",
    height: 1,
    backgroundColor: Colors.textGray,
    marginTop: "3%",
  },
  timeSpentCard: {
    marginTop: "5%",
    borderRadius: 14,
    padding: "4%",
  },
  timeLine1: {
    height: 8,
    backgroundColor: Colors.thisWeekProgressbarColor,
    borderRadius: 6,
  },
  timeLine2: {
    height: 8,
    backgroundColor: Colors.lastWeekProgressBarColor,
    borderRadius: 6,
  },
  timeLine3: {
    height: 8,
    backgroundColor: Colors.purple,
    borderRadius: 6,
  },
  assessmentInsightCard: {
    marginTop: "4%",
    borderRadius: 14,
  },
});
