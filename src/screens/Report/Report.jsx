/*eslint-disable indent */
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { Divider } from 'react-native-paper';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useRoute } from '@react-navigation/native';
import { Reportcharts } from '../../components';
import { formatSecond2 } from '../../utils/date-time-utility';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { getViewReportByStudentClassWorkId } from '../../services/reportQuestionService';
import { showViewReport } from '../../store/viewReportData';
import { getLeaderBoardDetails } from '../../services/studentService';
import { moderateScale } from 'react-native-size-matters';
const storage = new MMKV();

const Report = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const studentloginAlldetails = storage.getString('studentlogindetails');
  const studentAllDetails = studentloginAlldetails ? JSON.parse(studentloginAlldetails) : '';
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const { /* sessionId, assessmentId, */ totalTime, studentClassWorkId } = route.params || {};
  const [isLoading, setIsLoading] = useState(true);
  const [reportDetailsData, setReportDetailsData] = useState([]);
  const [leaderBoardDetails, setLeaderBoardDetails] = useState([]);
  // const [studentId, setStudentId] = useState(null);
  // const [scoreFromProduct, setScoreFromProduct] = useState();
  // const [studentIdIndex, setStudentIdIndex] = useState();
  const [specificStudentId, setSpecificStudentId] = useState();

  // const getSubmittedData = useSelector(
  //   (state) => state.assessmentSubmitData.getAssessmentSubmitData
  // );

  useEffect(() => {
    getReportDetails();
  }, [studentClassWorkId]);

  const getReportDetails = () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    getViewReportByStudentClassWorkId(accessToken, studentClassWorkId)
      .then((res) => {
        dispatch(showViewReport(res.data));
        setReportDetailsData(res.data);
        getLeaderBoardDetailsByAssessmentId(
          res?.data?.score,
          res?.data?.fullMark,
          res?.data?.assessmentId
        ).catch(notifyMessage);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while Featching ReportDetails');
        }
      });
  };
  const getLeaderBoardDetailsByAssessmentId = async (studentscore, fullMarks, assessmentId) => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    const studentId = studentAllDetails?.id;
    const score = studentscore;
    const topLimit = fullMarks;
    const assessmentIdForLeaderBoard = assessmentId;
    await getLeaderBoardDetails(accessToken, studentId, score, topLimit, assessmentIdForLeaderBoard)
      .then((res) => {
        const temp = [...res.data];
        const student = temp.find((ele) => ele.studentId === studentId);
        if (student) {
          setSpecificStudentId(student);
        }
        setLeaderBoardDetails(res.data);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching Leader Board Details');
        }
      });
  };

  const displayedData = leaderBoardDetails.slice(0, 5);

  const goToLeaderboardScreen = () => {
    navigation.navigate('LeaderboardScreen', {
      specificStudentId,
      displayedData,
    });
  };
  const findTimePercent = (seconds) => {
    return Math.floor((seconds / (totalTime * 60)) * 100);
  };

  // const handlePracticeChapterWise = () => {
  //   navigation.navigate('ChapterwiseReport', {
  //     assessmentName: reportDetailsData?.assessmentName,
  //     topicList: reportDetailsData?.weakChapterList,
  //   });
  // };

  return (
    <View style={[Layout.container]}>
      <View>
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
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
            ]}
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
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

          {!isLoading && (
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
              Report: {reportDetailsData?.assessmentName || ''}
            </Text>
          )}
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            Layout.paddingForFullScreen,
            { paddingTop: '0%', paddingBottom: '30%' },
          ]}
        >
          {isLoading ? (
            <ActivityIndicator
              size="large"
              style={styles.loader}
              color={Colors.buttonBackgroundColor}
            />
          ) : (
            <View>
              {isTablet ? (
                <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                  <View
                    style={[
                      Layout.minhalfWidth,
                      Layout.autoHeight,
                      // Layout.paddingForCard,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        marginTop: '2%',
                        padding: '1%',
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
                        onPress={() => navigation.navigate('SolutionScreen')}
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
                          name="arrowright"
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
                      Layout.minhalfWidth,
                      // Layout.paddingForCard,
                      Layout.autoHeight,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        marginTop: '2%',
                        padding: '2%',
                      },
                    ]}
                  >
                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{
                          width: 20,
                          height: 20,
                          marginRight: '4%',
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
                          {`${Math.max(reportDetailsData?.score || 0, 0)}/${reportDetailsData?.fullMark || ''}`}
                        </Text>
                      </View>
                    </View>
                    <Divider style={{ marginTop: '3%' }} />

                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: '4%' },
                      ]}
                    >
                      <Image
                        style={{ width: 20, height: 20, marginRight: '4%' }}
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
                          {reportDetailsData?.accuracy || '0'}%
                        </Text>
                      </View>
                    </View>

                    <Divider style={{ marginTop: '3%' }} />

                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: '4%' },
                      ]}
                    >
                      <Image
                        style={{
                          width: 20,
                          height: 20,
                          marginRight: '4%',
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
                          {`${Math.max(reportDetailsData?.percentage || 0, 0).toFixed(2)}%`}
                        </Text>
                      </View>
                    </View>
                    {/* <Divider style={{ marginTop: '3%' }} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: '4%' },
                      ]}
                    >
                      <Image
                        style={{ width: 20, height: 20, marginRight: '4%' }}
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
                    </View> */}
                  </View>
                </View>
              ) : (
                <View>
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
                        onPress={() => navigation.navigate('SolutionScreen')}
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
                          name="arrowright"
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
                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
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
                          {`${Math.max(reportDetailsData?.score || 0, 0)}/${reportDetailsData?.fullMark || ''}`}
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
                          {reportDetailsData?.accuracy || '0'}%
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
                          {`${Math.max(reportDetailsData?.percentage || 0, 0).toFixed(2)}%`}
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
                    </View> */}
                  </View>
                </View>
              )}
              <>
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { marginTop: isTablet ? moderateScale(20) : '5%' },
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
                  <TouchableOpacity
                    onPress={goToLeaderboardScreen}
                    style={{ flexDirection: 'row' }}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.buttonTextColor, top: 1.5 },
                      ]}
                    >
                      SEE ALL
                    </Text>
                    <Image
                      style={{ width: 10, height: 10, alignSelf: 'center' }}
                      source={Images.assessment.seeAllArrow}
                      resizeMode={'contain'}
                    />
                  </TouchableOpacity>
                </View>
                <View
                  style={[
                    styles.content,
                    {
                      marginTop: isTablet ? moderateScale(8) : '5%',
                    },
                  ]}
                >
                  <View>
                    <View style={styles.header}>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                      >
                        {specificStudentId?.studentName || '-'}
                      </Text>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                      >
                        (Your rank) {specificStudentId?.percentile || '-'}
                      </Text>
                    </View>
                  </View>

                  {displayedData &&
                    displayedData?.map((item, index) => (
                      <View
                        key={index}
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
                          {item?.studentName || '-'}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.textGray },
                          ]}
                        >
                          {item?.percentile || '-'}
                        </Text>
                      </View>
                    ))}
                </View>

                <View>
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.white,
                        marginTop: isTablet ? moderateScale(20) : '8%',
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    THIS TIME VS LAST TIME
                  </Text>

                  {isTablet ? (
                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                      <View
                        style={[
                          Layout.quarterWidth,
                          Layout.autoHeight,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: moderateScale(8),
                            padding: '2%',
                          },
                        ]}
                      >
                        <View style={{ width: '100%' }}>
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
                              marginVertical: moderateScale(5),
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
                                      Math.max(
                                        (reportDetailsData?.score / reportDetailsData?.fullMark) *
                                          100,
                                        0
                                      ) + '%',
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
                                {`${Math.max(reportDetailsData.score, 0)}/${reportDetailsData?.fullMark}`}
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
                                        Math.max(
                                          (reportDetailsData?.previuosAttemptSummary?.score /
                                            reportDetailsData?.previuosAttemptSummary?.fullMark) *
                                            100,
                                          0
                                        ) + '%',

                                      height: 6,
                                      borderRadius: 6,
                                      backgroundColor: Colors.progresJourneyCardBorderColor,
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
                                  {Math.max(reportDetailsData?.previuosAttemptSummary?.score, 0)}/
                                  {reportDetailsData?.previuosAttemptSummary?.fullMark}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                        </View>
                      </View>
                      <View
                        style={[
                          Layout.quarterWidth,
                          Layout.autoHeight,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: moderateScale(8),
                            padding: '2%',
                          },
                        ]}
                      >
                        <View style={{ width: '100%' }}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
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
                                    width: `${reportDetailsData?.percentage != null ? Math.max(reportDetailsData.percentage, 0) : 0}%`,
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
                                {reportDetailsData?.percentage != null &&
                                reportDetailsData.percentage >= 0
                                  ? Number(reportDetailsData.percentage).toFixed(2)
                                  : '0.00'}
                                %
                              </Text>
                            </View>
                            {reportDetailsData?.previuosAttemptSummary?.percentage ? (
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
                                        reportDetailsData?.previuosAttemptSummary?.percentage < 0
                                          ? 0
                                          : reportDetailsData?.previuosAttemptSummary?.percentage +
                                            '%',
                                      height: 6,
                                      borderRadius: 6,
                                      backgroundColor: Colors.progresJourneyCardBorderColor,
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
                                  {reportDetailsData?.previuosAttemptSummary?.percentage != null &&
                                  reportDetailsData.previuosAttemptSummary.percentage >= 0
                                    ? Number(
                                        reportDetailsData.previuosAttemptSummary.percentage
                                      ).toFixed(2)
                                    : '0.00'}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                        </View>
                      </View>
                      <View
                        style={[
                          Layout.quarterWidth,
                          Layout.autoHeight,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: moderateScale(8),
                            padding: '2%',
                          },
                        ]}
                      >
                        <View style={{ width: '100%' }}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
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
                                    width: findTimePercent(reportDetailsData?.timeSpent) + '%',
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
                                          reportDetailsData?.previuosAttemptSummary?.timeSpent
                                        ) + '%',
                                      height: 6,
                                      borderRadius: 6,
                                      backgroundColor: Colors.progresJourneyCardBorderColor,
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
                                    reportDetailsData?.previuosAttemptSummary?.timeSpent
                                  )}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                        </View>
                      </View>
                    </View>
                  ) : (
                    <View
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.autoHeight,
                        {
                          backgroundColor: Colors.CardBackgroundColor,
                          borderRadius: 14,
                          marginTop: isTablet ? moderateScale(8) : '3%',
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
                                    Math.max(
                                      (reportDetailsData?.score / reportDetailsData?.fullMark) *
                                        100,
                                      0
                                    ) + '%',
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
                              {`${Math.max(reportDetailsData.score, 0)}/${reportDetailsData?.fullMark}`}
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
                                      Math.max(
                                        (reportDetailsData?.previuosAttemptSummary?.score /
                                          reportDetailsData?.previuosAttemptSummary?.fullMark) *
                                          100,
                                        0
                                      ) + '%',

                                    height: 6,
                                    borderRadius: 6,
                                    backgroundColor: Colors.progresJourneyCardBorderColor,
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
                                {Math.max(reportDetailsData?.previuosAttemptSummary?.score, 0)}/
                                {reportDetailsData?.previuosAttemptSummary?.fullMark}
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
                                  width: `${reportDetailsData?.percentage != null ? Math.max(reportDetailsData.percentage, 0) : 0}%`,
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
                              {reportDetailsData?.percentage != null &&
                              reportDetailsData.percentage >= 0
                                ? Number(reportDetailsData.percentage).toFixed(2)
                                : '0.00'}
                              %
                            </Text>
                          </View>
                          {reportDetailsData?.previuosAttemptSummary?.percentage ? (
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
                                      reportDetailsData?.previuosAttemptSummary?.percentage < 0
                                        ? 0
                                        : reportDetailsData?.previuosAttemptSummary?.percentage +
                                          '%',
                                    height: 6,
                                    borderRadius: 6,
                                    backgroundColor: Colors.progresJourneyCardBorderColor,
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
                                {reportDetailsData?.previuosAttemptSummary?.percentage != null &&
                                reportDetailsData.previuosAttemptSummary.percentage >= 0
                                  ? Number(
                                      reportDetailsData.previuosAttemptSummary.percentage
                                    ).toFixed(2)
                                  : '0.00'}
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
                                  width: findTimePercent(reportDetailsData?.timeSpent) + '%',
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
                                        reportDetailsData?.previuosAttemptSummary?.timeSpent
                                      ) + '%',
                                    height: 6,
                                    borderRadius: 6,
                                    backgroundColor: Colors.progresJourneyCardBorderColor,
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
                                  reportDetailsData?.previuosAttemptSummary?.timeSpent
                                )}
                              </Text>
                            </View>
                          ) : null}
                        </View>
                      </View>
                    </View>
                  )}
                </View>
                {/* <TopicWiseTable
              assessmentStats={reportDetailsData?.assessmentTopicWiseReports}
            /> */}
              </>
            </View>
          )}
        </ScrollView>
      </View>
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
