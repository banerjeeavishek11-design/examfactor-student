/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet, Text, View, Image, ScrollView, Platform, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useRef } from 'react';
import { SubjectPreparednessCard } from '../../components';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import { CommonButton } from '../../theme';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { subjectInsightDetails } from '../../services/subjectPreparednessService';
import { bookMarkedQuestionsList } from '../../services/bookmarkService';
import Feather from 'react-native-vector-icons/Feather';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { ActivityIndicator } from 'react-native-paper';
import { formatSecond2 } from '../../utils/date-time-utility';
import ChapterInsightBarCard from '../../components/Card/ChapterInsightBarCard';
import {
  mySubjectInsightDetails,
  mySubjectInsightScores,
  mySubjectInsightTimeSpent,
} from '../../services/mySubjectInsightsService';
// import ChapterInsightCarousel from 'ef-mobile-b2b-student/src/components/Carousel/ChapterInsightCarousel';
// import { ChapterInsightCarousel } from '../../components';
import ChapterInsightCarousel from '../../components/Carousel/ChapterInsightCarousel';
import { moderateScale } from 'react-native-size-matters';
const storage = new MMKV();

const SubjectInsights = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const route = useRoute();
  const { subjectId: incomingSubjectId } = route.params;
  const [subjectData, setSubjectData] = React.useState([]);
  const [getSubjectDetailsAfterClick, setGetSubjectDetailsAfterClick] = useState();

  const [selectSubjectInsightDetails, setSelectSubjectInsightDetails] = useState();
  const [timeSpentData, setTimespentData] = useState();
  const [allBookmarkedQuestionsDetails, setAllBookmarkedQuestionsDetails] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [mySubjectInsight, setMySubjectInsight] = useState();
  /* const [subjectCodeForGetBookmarkData, setSubjectCodeForGetBookmarkData] = useState();
  const [mockSummaryData, setMockSummaryData] = useState([]); */
  const [studentIdDetails, setSudentIdDetails] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [getchaptersStatusInfo, setgetChaptersStatusInfo] = useState(null);
  const [chapterScoreMap, setChapterScoreMap] = useState({});

  // console.log("chapterScoreMap", chapterScoreMap);
  useFocusEffect(
    React.useCallback(() => {
      const showDetails = storage.getString('studentlogindetails');
      const studentIdDetails = showDetails ? JSON.parse(showDetails) : null;
      setSudentIdDetails(studentIdDetails);
      const subjectData = studentIdDetails.subjectList.sort((a, b) => a.displaySeq - b.displaySeq);
      setSubjectData(subjectData);
      const selectedSub = subjectData.find((sd) => sd.subjectId === incomingSubjectId);

      /* console.log('incomingSubjectId', subjectData, incomingSubjectId); */
      getSubjectInsightsDetails(selectedSub?.subjectId || subjectData[0].subjectId);
      getSubjectInsightsTimeSpent(selectedSub?.subjectId || subjectData[0].subjectId);
      getBookmarkQuestions(selectedSub?.subjectId || subjectData[0].subjectId);
      setSelectedSubject(selectedSub || subjectData[0]);
      mySubjectInsightScores(selectedSub?.subjectId || subjectData[0].subjectId)
        .then((res) => {
          const chapterScoreMap = res.data.reduce((ac, ch) => ({ ...ac, [ch.chapterId]: ch }), {});
          setChapterScoreMap(chapterScoreMap);
        })
        .catch(notifyMessage);
    }, [incomingSubjectId])
  );

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const handleButtonPress = (subject, index) => {
    // setGetSubjectDetailsAfterClick(subject);
    getSubjectInsightsDetails(subject?.subjectId);
    getSubjectInsightsTimeSpent(subject?.subjectId);
    getBookmarkQuestions(subject?.subjectId);
    setSelectedSubject(subject);
    // setSubjectCodeForGetBookmarkData(subject?.subjectId);
    // await getMySummaryMockReportDetails(subject?.subjectId);
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const getSubjectInsightsDetails = (subjectCode) => {
    if (subjectCode) {
      setIsLoading(true);
      const accessToken = storage.getString('access_token');
      subjectInsightDetails(accessToken, subjectCode)
        .then((res) => {
          setgetChaptersStatusInfo(res.data?.summary?.chaptersStatusInfo || null);
          setSelectSubjectInsightDetails(res.data);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsLoading(false);
          notifyMessage('Something went wrong', error);
        });
    }
  };

  const getSubjectInsightsTimeSpent = (subjectCode) => {
    if (subjectCode) {
      setIsLoading(true);
      mySubjectInsightTimeSpent(subjectCode)
        .then((res) => {
          setTimespentData(res.data || null);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsLoading(false);
          setTimespentData(null);
          notifyMessage('Something went wrong', error);
        });
    }
  };

  const formattedAccuracy = selectSubjectInsightDetails?.accuracyPercentage.toFixed(2);
  const formattedTestTaken = selectSubjectInsightDetails?.noOfTestsTaken.toFixed(0);
  const { noOfChapters, chapterCompletedCount, strongAreaCount, weakAreaCount } =
    selectSubjectInsightDetails?.summary || {};
  const formattedChapters = `${chapterCompletedCount ?? '-'}/${noOfChapters ?? '-'}`;
  const chaptersStatusInfo = selectSubjectInsightDetails?.summary?.chaptersStatusInfo || [];

  const barChartDataArray = [];
  const scoreArray = [];
  const timeSpentInMinutesArray = [];

  chaptersStatusInfo.forEach((cs) => {
    const score = chapterScoreMap[cs.chapterId]?.score || 0;
    const timespent = chapterScoreMap[cs.chapterId]?.timeSpent || 0;
    scoreArray.push(score);
    timeSpentInMinutesArray.push(timespent / 60);
  });

  barChartDataArray.push(scoreArray, timeSpentInMinutesArray);

  const goToAssessmentInsightsScreen = () => {
    // setIsLoading(true);
    const accessToken = storage.getString('access_token');
    mySubjectInsightDetails(accessToken, selectedSubject?.subjectId)
      .then((res) => {
        setMySubjectInsight(res.data);
        setIsLoading(false);
        navigation.navigate('TestInsights', {
          mySubjectInsight: res.data,
          selectedSubject: selectedSubject.name,
        });
      })
      .catch((error) => {
        setIsLoading(false);
        notifyMessage('Something went wrong while fetching Test Insight Details', error);
      });
  };

  const getBookmarkQuestions = (subjectCode) => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    bookMarkedQuestionsList(accessToken, subjectCode)
      .then((res) => {
        setAllBookmarkedQuestionsDetails(res?.data);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        notifyMessage('Something went wrong while fetching Bookmark Questions', error);
      });
  };

  const goToBookMarkQuestionscreen = () => {
    navigation.navigate('BookmarkedQuestions', {
      selectedSubject: selectedSubject,
    });
  };

  const goToNEOInsightsScreen = () => {
    navigation.navigate('NEOInsights', {
      getchaptersStatusInfo,
      selectedSubject,
    });
  };

  const findTimePercent = (seconds, _maxTime) => {
    if (!_maxTime || !seconds) return 0.1;
    return Math.floor((seconds / _maxTime) * 100);
  };
  // const formattedAccuracy = selectSubjectInsightDetails?.accuracyPercentage.toFixed(2);
  // const formattedTestTaken = selectSubjectInsightDetails?.noOfTestsTaken.toFixed(0);
  /* const { */
  // noOfChapters,
  // chapterCompletedCount,
  // strongAreaCount,
  // weakAreaCount,
  /* currentWeekTimeSpent: thisWeek,
    previousWeekTimeSpent: lastWeek,
    peersTimeSpent: peers,
  } = selectSubjectInsightDetails?.summary || {}; */
  const thisWeek = timeSpentData?.thisWeek?.timeSpent;
  const lastWeek = timeSpentData?.lastWeek?.timeSpent;
  const peers = timeSpentData?.peers?.timeSpent;
  // const formattedChapters = `${chapterCompletedCount}/${noOfChapters}`;
  // const chaptersStatusInfo = selectSubjectInsightDetails?.summary?.chaptersStatusInfo || [];
  const maxTime = Math.max(thisWeek || 0, lastWeek || 0, peers || 0);

  return (
    <View style={[Layout.container]}>
      <View
        style={[
          Layout.paddingForFullScreen,
          isTablet && {
            paddingTop: '2%',
          },
          { paddingBottom: '0%' },
        ]}
      >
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
                  { color: Colors.streakTextColor, marginLeft: '10%' },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%', paddingTop: '2%' }]}>
        <ScrollView ref={scrollViewRef} horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={[Layout.row]}>
            {/* {subjectData.length > 0 ? ( */}
            <>
              {subjectData &&
                subjectData.map((subject, _ind) => {
                  const isSelected =
                    selectedSubject && subject.subjectId === selectedSubject.subjectId;
                  return (
                    <TouchableOpacity
                      key={_ind}
                      style={[
                        styles.button,
                        {
                          borderColor: isSelected ? Colors.buttonBorderColor : null,
                        },
                      ]}
                      onPress={() => {
                        handleButtonPress(subject, _ind);
                      }}
                    >
                      <Text
                        style={[
                          styles.buttonText,
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          isSelected && { color: Colors.buttonBorderColor },
                        ]}
                      >
                        {subject.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
            </>
            {/* // ) : (
            //   <ActivityIndicator />
            // )} */}
          </View>
        </ScrollView>
      </View>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: '10%' }}>
          <View style={[Layout.paddingForFullScreen]}>
            <SubjectPreparednessCard item={selectSubjectInsightDetails?.summary} />
            <View style={{ marginVertical: '2%' }}>
              <ChapterInsightCarousel
                // data={[
                //   chaptersStatusInfo.map((cs) => {
                //     if (chapterScoreMap[cs.chapterId]) {
                //       return chapterScoreMap[cs.chapterId].score;
                //     }
                //     return 0;
                //   }),
                // ]}
                data={barChartDataArray}
                labels={chaptersStatusInfo.map((cs, idx) => `C${idx + 1}`)}
                colors={[['#7af4fc', '#27d4fa']]}
                width={
                  isTablet
                    ? Dimensions.get('window').width - 100
                    : Dimensions.get('window').width - 30
                }
                otherStyles={{ borderRadius: 6, marginTop: '4%', paddingTop: 30 }}
                barBorderRadius={3}
                height={220}
                xAxisTitle={'Chapters'}
                yAxisTitle={'Achievable Score %'}
              />
            </View>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? moderateScale(1) : 20 },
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
              <TouchableOpacity onPress={goToNEOInsightsScreen}>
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
            {isTablet ? (
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: 0 },
                ]}
              >
                <View
                  style={[
                    styles.assessmentInsightCard,
                    Layout.minhalfWidth,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      padding: '2%',
                      marginTop: moderateScale(4),
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      // { marginTop: '3%' },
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
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {formattedChapters}
                    </Text>
                  </View>
                  <View style={styles.horizontalLine} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {strongAreaCount}
                    </Text>
                  </View>
                  <View style={styles.horizontalLine} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {weakAreaCount}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.timeSpentCard,
                    Layout.minhalfWidth,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      padding: '2%',
                      marginTop: moderateScale(4),
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { width: '25%', color: Colors.white },
                      ]}
                    >
                      Time spent
                    </Text>

                    <View style={[Layout.display, Layout.row]}>
                      <Feather name="arrow-down" color={'#FFAB48'} size={18} />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.lastWeekProgressBarColor,
                            top: 2,
                            marginLeft: '1%',
                          },
                        ]}
                      >
                        44% down from previous week
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                        marginLeft: '4%',
                        width: '60%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={[
                          styles.timeLine1,
                          { width: `${findTimePercent(thisWeek, maxTime)}%` },
                        ]}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginLeft: '3%' },
                        ]}
                      >
                        {formatSecond2(thisWeek || 0)}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                        marginLeft: '4%',
                        width: '60%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={[
                          styles.timeLine2,
                          { width: `${findTimePercent(lastWeek, maxTime)}%` },
                        ]}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginLeft: '3%' },
                        ]}
                      >
                        {formatSecond2(lastWeek || 0)}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                        marginLeft: '13%',
                        width: '60%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={[styles.timeLine3, { width: `${findTimePercent(peers, maxTime)}%` }]}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: '3%',
                          },
                        ]}
                      >
                        {formatSecond2(peers || 0)}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ) : (
              <>
                <View
                  style={[
                    styles.assessmentInsightCard,
                    Layout.fullWidth,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      padding: '4%',
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {formattedChapters}
                    </Text>
                  </View>
                  <View style={styles.horizontalLine} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {strongAreaCount}
                    </Text>
                  </View>
                  <View style={styles.horizontalLine} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {weakAreaCount}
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
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    Time spent
                  </Text>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
                    ]}
                  >
                    <Feather name="arrow-down" color={'#FFAB48'} size={18} />
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        {
                          color: Colors.lastWeekProgressBarColor,
                          top: 2,
                          marginLeft: '1%',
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
                      { marginTop: '3%' },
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
                        marginLeft: '4%',
                        width: '60%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={[
                          styles.timeLine1,
                          { width: `${findTimePercent(thisWeek, maxTime)}%` },
                        ]}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginLeft: '3%' },
                        ]}
                      >
                        {formatSecond2(thisWeek || 0)}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                        marginLeft: '4%',
                        width: '60%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={[
                          styles.timeLine2,
                          { width: `${findTimePercent(lastWeek, maxTime)}%` },
                        ]}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginLeft: '3%' },
                        ]}
                      >
                        {formatSecond2(lastWeek || 0)}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: '3%' },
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
                        marginLeft: '13%',
                        width: '60%',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <View
                        style={[styles.timeLine3, { width: `${findTimePercent(peers, maxTime)}%` }]}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: '3%',
                          },
                        ]}
                      >
                        {formatSecond2(peers || 0)}
                      </Text>
                    </View>
                  </View>
                </View>
              </>
            )}

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? moderateScale(25) : 20 },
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
                  marginTop: moderateScale(4),
                  backgroundColor: Colors.CardBackgroundColor,
                  padding: isTablet ? moderateScale(10) : '4%',
                },
              ]}
            >
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: isTablet ? moderateScale(4) : '3%' },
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
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  {formattedTestTaken}
                </Text>
              </View>
              <View style={isTablet ? styles.horizontalLineTab : styles.horizontalLine} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: isTablet ? moderateScale(6) : '3%' },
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
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  {formattedAccuracy}
                </Text>
              </View>
              <View style={isTablet ? styles.horizontalLineTab : styles.horizontalLine} />
            </View>
            <CommonButton
              title={`See bookmarked questions (${
                allBookmarkedQuestionsDetails?.totalElements ?? 0
              })`}
              icon={<AntDesign name="arrowright" color={'#27D4FA'} size={20} />}
              titleColor={Colors.textGray}
              onPress={goToBookMarkQuestionscreen}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default SubjectInsights;

const styles = StyleSheet.create({
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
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
    alignItems: 'center',
    paddingBottom: '5%',
  },
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: '5%',
    marginTop: '3%',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.textGray,
    marginTop: '3%',
  },
  horizontalLineTab: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.textGray,
    marginTop: '1%',
  },
  timeSpentCard: {
    marginTop: '4%',
    borderRadius: 14,
    padding: '4%',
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
    marginTop: '4%',
    borderRadius: 14,
  },
});
