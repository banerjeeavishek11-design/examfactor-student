import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Divider } from 'react-native-paper';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useRoute } from '@react-navigation/native';
import { Reportcharts } from '../../components';
import { formatSecond2 } from '../../utils/date-time-utility';
import TopicWiseTable from './TopicWiseTable';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getViewReportByAssessmentSubmitId,
  getLeaderBoardDetails,
} from '../../services/studentService';
import { notifyMessage } from '../../utils/error-toast-API';
import { showViewReport } from '../../store/viewReportData';

const Report = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const { sessionId, assessmentId, totalTime } = route.params || {};
  const [isLoading, setIsLoading] = useState(true);
  const [reportDetailsData, setReportDetailsData] = useState();
  const [leaderBoardDetails, setLeaderBoardDetails] = useState([]);
  const [studentId, setStudentId] = useState(null);
  const [scoreFromProduct, setScoreFromProduct] = useState();
  const [studentIdIndex, setStudentIdIndex] = useState();
  const [specificStudentId, setSpecificStudentId] = useState();

  const getSubmittedData = useSelector(
    (state) => state.assessmentSubmitData.getAssessmentSubmitData
  );

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      await getReportDetails();
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const getReportDetails = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    let sumbmitId = sessionId || getSubmittedData?.id;
    getViewReportByAssessmentSubmitId(accessToken, sumbmitId)
      .then((res) => {
        console.log('res.data1', res.data);
        dispatch(showViewReport(res.data));
        setReportDetailsData(res.data);
        setScoreFromProduct(res.data?.score);
        getLeaderBoardDetailsByAssessmentId(res.data?.score);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        console.log('errorgetingfromReport', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while Featching ReportDetails');
        }
      });
  };

  const getLeaderBoardDetailsByAssessmentId = async (score) => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    const studentId = await AsyncStorage.getItem('studentId');
    const assessmentIdForLeaderBoard =
      assessmentId || getSubmittedData?.assessmentId;
    setStudentId(studentId);
    let topLimit = 5;
    getLeaderBoardDetails(
      accessToken,
      studentId,
      score,
      topLimit,
      assessmentIdForLeaderBoard
    )
      .then((res) => {
        const temp = [...res.data];
        const student = temp.find((ele) => ele.studentId === studentId);
        if (student) {
          setSpecificStudentId(student);
        }
        setLeaderBoardDetails(res.data);
        console.log('res.data', res.data);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        console.log('errorgetingfromLeaderboard', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage(
            'Something went wrong while fetching Leader Board Details'
          );
        }
      });
  };

  const displayedData = leaderBoardDetails.slice(0, 5);

  const goToSolutionScreen = () => {
    navigation.navigate('SolutionScreen');
  };

  const findTimePercent = (seconds) => {
    return Math.floor((seconds / (totalTime * 60)) * 100);
  };

  const handlePracticeChapterWise = () => {
    navigation.navigate('ChapterwiseReport', {
      assessmentName: reportDetailsData?.assessmentName,
      topicList: reportDetailsData?.weakChapterList,
    });
  };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size='large'
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View>
          <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { display: 'flex' },
                  ]}
                >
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
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: '2%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              Report: {reportDetailsData?.assessmentName || '-'}
            </Text>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              Layout.paddingForFullScreen,
              { paddingTop: '0%', paddingBottom: '30%' },
            ]}
          >
            <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '5%',
                },
              ]}
            >
              <Reportcharts />
              <Divider style={{ marginTop: '0%' }} />
              <View>
                <TouchableOpacity
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                  ]}
                  onPress={goToSolutionScreen}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.buttonTextColor,
                        paddingLeft: '3%',
                        marginTop: '3%',
                      },
                    ]}
                  >
                    VIEW SOLUTION
                  </Text>
                  <AntDesign
                    name='arrowright'
                    size={20}
                    style={{
                      paddingRight: '3%',
                      color: Colors.buttonBackgroundColor,
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '5%',
                },
              ]}
            >
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginRight: '5%',
                    opacity: Opacity.opacity,
                  }}
                  source={Images.report.score}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: '88%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Score
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {reportDetailsData?.score || '-'}/
                    {reportDetailsData?.fullMark || '-'}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: '5%' }} />

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: '5%' },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: '5%' }}
                  source={Images.report.accuracy}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: '88%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Accuracy
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {reportDetailsData?.accuracy.toFixed(2) || '-'}%
                  </Text>
                </View>
              </View>
              {/* <Divider style={{ marginTop: '5%' }} /> */}

              {/* <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: '5%' },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: '5%' }}
                  source={Images.report.rank}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: '88%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Rank
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {'-'}
                  </Text>
                </View>
              </View> */}
              <Divider style={{ marginTop: '5%' }} />

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: '5%' },
                ]}
              >
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginRight: '5%',
                    opacity: Opacity.opacity,
                  }}
                  source={Images.report.percentage}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: '88%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Percentage
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {Number(reportDetailsData?.percentage).toFixed(2) || '-'}%
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: '5%' }} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: '5%' },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: '5%' }}
                  source={Images.report.percentile}
                  resizeMode={'contain'}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: '88%' },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Percentile
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {reportDetailsData?.percentile || '-'}
                  </Text>
                </View>
              </View>
            </View>
            <>
              {/* {reportDetailsData?.weakChapterList?.length ? (
                <>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.white,
                        marginTop: "5%",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    CHAPTER-WISE REPORT
                  </Text>
                  <View
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      Layout.autoHeight,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        marginTop: "3%",
                      },
                    ]}
                  >
                    <View style={[Layout.row]}>
                      <AntDesign name="star" color={"#FFAB48"} size={19} />
                      <View style={{ width: "80%" }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.white, marginLeft: "4%" },
                          ]}
                        >
                          We have identified{" "}
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              { color: Colors.progresJourneyCardBorderColor },
                            ]}
                          >
                            {reportDetailsData?.weakChapterList?.length}{" "}
                            Chapters that you should definitely practice
                          </Text>
                        </Text>
                        <TouchableOpacity
                          style={{ marginLeft: "4%", marginTop: "3%" }}
                          onPress={handlePracticeChapterWise}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeRegular,
                              Fonts.fontWeightLarge,
                              { color: Colors.buttonTextColor },
                            ]}
                          >
                            PRACTISE CHAPTER WISE
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </>
              ) : null} */}
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  { marginTop: '5%' },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    Fonts.textUppercase,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  LEADERBOARD
                </Text>
                {/* <TouchableOpacity onPress={goToLeaderBoardScreen}>
                <View
                  style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
                >
                  <Text
                    style={[
                      Fonts.fontWeightTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonTextColor, marginRight: 5 },
                    ]}
                  >
                    SEE ALL
                  </Text>
                  <Image
                    style={{ width: 7, height: 11, top: -1 }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity> */}
              </View>
              <View style={styles.content}>
                {leaderBoardDetails && (
                  <View>
                    {specificStudentId ? (
                      <View style={styles.header}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          {specificStudentId?.studentName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          (your rank) {specificStudentId?.percentile}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                )}
                {displayedData?.map((item, index) => (
                  <View
                    key={item.studentId}
                    style={[
                      styles.row,
                      index % 2 === 0 ? styles.evenRow : styles.oddRow,
                      index === displayedData.length - 1 && styles.lastRow,
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.textGray, width: '75%' },
                      ]}
                    >
                      {item?.studentName
                        ? item.studentName.charAt(0).toUpperCase() +
                          item.studentName.slice(1)
                        : ''}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.textGray },
                      ]}
                    >
                      {item?.percentile}
                    </Text>
                  </View>
                ))}
              </View>
              {/* Score Comparison Section */}
              <View>
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      marginTop: '8%',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  THIS TIME VS LAST TIME
                </Text>
                <View
                  style={[
                    Layout.fullWidth,
                    Layout.paddingForCard,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 14,
                      marginTop: '3%',
                    },
                  ]}
                >
                  <View>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      Score
                    </Text>
                    <View
                      style={{
                        marginVertical: 5,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          width: '100%',
                        }}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              opacity: Opacity.opacity,
                              marginRight: 10,
                            },
                          ]}
                        >
                          This Time
                        </Text>
                        <View
                          style={{
                            width: '65%',
                            height: 6,
                            borderRadius: 6,
                            backgroundColor: Colors.white,
                          }}
                        >
                          <View
                            style={{
                              width:
                                reportDetailsData?.percentage < 0
                                  ? 0
                                  : reportDetailsData?.percentage + '%',
                              height: 6,
                              borderRadius: 6,
                              backgroundColor: Colors.correctAnswerColor,
                            }}
                          ></View>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              marginLeft: 5,
                            },
                          ]}
                        >
                          {reportDetailsData?.score}/
                          {reportDetailsData?.fullMark}
                        </Text>
                      </View>
                      {reportDetailsData?.previuosAttemptSummary?.score ? (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            width: '100%',
                            marginTop: 5,
                          }}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                opacity: Opacity.opacity,
                                marginRight: 10,
                              },
                            ]}
                          >
                            Last Time
                          </Text>
                          <View
                            style={{
                              width: '65%',
                              height: 6,
                              borderRadius: 6,
                              backgroundColor: Colors.white,
                            }}
                          >
                            <View
                              style={{
                                width:
                                  reportDetailsData?.previuosAttemptSummary
                                    ?.precentage < 0
                                    ? 0
                                    : reportDetailsData?.previuosAttemptSummary
                                        ?.precentage + '%',
                                height: 6,
                                borderRadius: 6,
                                backgroundColor: Colors.correctAnswerColor,
                              }}
                            ></View>
                          </View>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                marginLeft: 5,
                              },
                            ]}
                          >
                            {reportDetailsData?.previuosAttemptSummary?.score}/
                            {reportDetailsData?.fullMark}
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  </View>
                  <View>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginTop: 20 },
                      ]}
                    >
                      Percentage
                    </Text>
                    <View
                      style={{
                        marginVertical: 5,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          width: '100%',
                        }}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              opacity: Opacity.opacity,
                              marginRight: 10,
                            },
                          ]}
                        >
                          This Time
                        </Text>
                        <View
                          style={{
                            width: '65%',
                            height: 6,
                            borderRadius: 6,
                            backgroundColor: Colors.white,
                          }}
                        >
                          <View
                            style={{
                              width:
                                reportDetailsData?.percentage < 0
                                  ? 0
                                  : reportDetailsData?.percentage + '%',
                              height: 6,
                              borderRadius: 6,
                              backgroundColor: Colors.correctAnswerColor,
                            }}
                          ></View>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              marginLeft: 5,
                            },
                          ]}
                        >
                          {Number(reportDetailsData?.percentage).toFixed(2)}%
                        </Text>
                      </View>
                      {reportDetailsData?.previuosAttemptSummary?.precentage ? (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            width: '100%',
                            marginTop: 5,
                          }}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                opacity: Opacity.opacity,
                                marginRight: 10,
                              },
                            ]}
                          >
                            Last Time
                          </Text>
                          <View
                            style={{
                              width: '65%',
                              height: 6,
                              borderRadius: 6,
                              backgroundColor: Colors.white,
                            }}
                          >
                            <View
                              style={{
                                width:
                                  reportDetailsData?.previuosAttemptSummary
                                    ?.precentage < 0
                                    ? 0
                                    : reportDetailsData?.previuosAttemptSummary
                                        ?.precentage + '%',
                                height: 6,
                                borderRadius: 6,
                                backgroundColor:
                                  Colors.progresJourneyCardBorderColor,
                              }}
                            ></View>
                          </View>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                marginLeft: 5,
                              },
                            ]}
                          >
                            {Number(
                              reportDetailsData?.previuosAttemptSummary
                                ?.precentage
                            ).toFixed(2)}
                            %
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  </View>
                  <View>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginTop: 20 },
                      ]}
                    >
                      Time Spent
                    </Text>
                    <View
                      style={{
                        marginVertical: 5,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          width: '100%',
                        }}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              opacity: Opacity.opacity,
                              marginRight: 10,
                            },
                          ]}
                        >
                          This Time
                        </Text>
                        <View
                          style={{
                            width: '65%',
                            height: 6,
                            borderRadius: 6,
                            backgroundColor: Colors.white,
                            overflow: 'hidden',
                          }}
                        >
                          <View
                            style={{
                              width:
                                findTimePercent(reportDetailsData?.timeSpent) +
                                '%',
                              height: 6,
                              borderRadius: 6,
                              backgroundColor: Colors.correctAnswerColor,
                            }}
                          ></View>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              marginLeft: 5,
                            },
                          ]}
                        >
                          {formatSecond2(reportDetailsData?.timeSpent)}
                        </Text>
                      </View>
                      {reportDetailsData?.previuosAttemptSummary?.timeSpent ? (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            width: '100%',
                            marginTop: 5,
                          }}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                opacity: Opacity.opacity,
                                marginRight: 10,
                              },
                            ]}
                          >
                            Last Time
                          </Text>
                          <View
                            style={{
                              width: '65%',
                              height: 6,
                              borderRadius: 6,
                              backgroundColor: Colors.white,
                            }}
                          >
                            <View
                              style={{
                                width:
                                  findTimePercent(
                                    reportDetailsData?.previuosAttemptSummary
                                      ?.timeSpent
                                  ) + '%',
                                height: 6,
                                borderRadius: 6,
                                backgroundColor:
                                  Colors.progresJourneyCardBorderColor,
                              }}
                            ></View>
                          </View>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                marginLeft: 5,
                              },
                            ]}
                          >
                            {formatSecond2(
                              reportDetailsData?.previuosAttemptSummary
                                ?.timeSpent
                            )}
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  </View>
                </View>
              </View>
              {/* topic wise analysis  */}
              <TopicWiseTable
                assessmentStats={reportDetailsData?.assessmentTopicWiseReports}
              />
            </>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default Report;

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
    color: Colors.streakTextColor,
  },
  activeButtonText: {
    color: '#27D4FA',
  },
  content: {
    borderRadius: 14,
    marginTop: '5%',
  },
  header: {
    backgroundColor: '#2C2C39',
    height: 45,
    borderRadius: 14,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 45,
    paddingHorizontal: 16,
  },
  headerRow: {
    // backgroundColor: '#2C3E50',
    // color: '#FFFFFF',
  },
  evenRow: {
    backgroundColor: '#222230',
  },
  oddRow: {
    backgroundColor: '#2C2C39',
  },
  lastRow: {
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
