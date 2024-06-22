/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  Dimensions,
  // TouchableOpacity,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useEffect, useRef, useState } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  BookmarkAndReportBottomSheet,
  PrimaryGradient,
  TimeSpentTimer,
  ContentParser,
  FinishDiadnosticsTestBottomSheet,
  DiagnosticChapterCompleteBottomSheet,
} from '../../components';
import Tripledot from 'react-native-vector-icons/Entypo';
import { ScrollView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  neoQuestionList,
  resumeNeoJourney,
  submitNeoJourney,
} from '../../services/neoJourneyService';
// import MathJax from "react-native-mathjax";
import { formatSeconds } from '../../utils/date-time-utility';
import { notifyMessage } from '../../utils/error-toast-API';
import RadioOptions from '../ChapterWiseJourney/RadioOptions';
import CheckBoxOptions from '../ChapterWiseJourney/CheckBoxOptions';
import { MMKV } from 'react-native-mmkv';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();
let interval;

const DiagnosTicsAssessment = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { subjectId, chapterId, sectionId, gradeId, unitId, resumeId, chapterName, subjectName } =
    route.params;
  const isTablet = Dimensions.get('window').width >= 600;
  const str = chapterId;
  const parts = str.split('-');
  const lastElement = parts[parts.length - 1];
  const sView = useRef();
  const [checkEdAnswer, setCheckedAnswer] = useState(false);
  const [question, setQuestion] = useState();
  const [options, setOptions] = useState();
  const [questionId, setquestionId] = useState();
  const [loading, setLoading] = useState(false);
  const [pauseTime, setPauseTime] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [btnLoader, setBtnLoader] = useState(false);
  const [nextQuestion, setNextQuestion] = useState();
  const [solution, setSolution] = useState([]);
  const [status, setStatus] = useState('');
  const [pracId, setPracId] = useState(0);
  const [insight, setInsight] = useState([]);
  const [ansStats, setAnsStatus] = useState();
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);
  const [finishDiagnosticsTestBottomSheet, setFinishDiagnosticsTestBottomSheet] = useState(false);
  const [viewSolution, setViewSolution] = useState(false);
  const [diagnosticChapterCompleteBottomSheet, setDiagnosticChapterCompleteBottomSheet] =
    useState(false);

  const studentloginAlldetails = storage.getString('studentlogindetails');
  const studentAllDetails = studentloginAlldetails ? JSON.parse(studentloginAlldetails) : {};

  useEffect(() => {
    getQuestionsList().catch(notifyMessage);
  }, []);

  useEffect(() => {
    if (question) {
      setquestionId(question.id);
    }
  }, [question]);

  const getQuestionsList = async () => {
    setLoading(true);
    const accessToken = storage.getString('access_token');
    const requiredBody = {
      subjectCode: subjectId,
      unitCode: unitId,
      chapterCode: chapterId,
      gradeCode: studentAllDetails.gradeId,
      categoryCode: studentAllDetails.categoryId,
    };

    try {
      let quizData;
      if (resumeId) {
        quizData = await resumeNeoJourney(accessToken, resumeId, 'resume');
      } else {
        quizData = await neoQuestionList(accessToken, requiredBody);
      }
      if (quizData?.data) {
        setQuestion(quizData.data.question);
        createOptionStructure(quizData.data.question);
        setPracId(resumeId ? resumeId : quizData.data.diagnosticId);
        setLoading(false);
        startTimer();
      }
    } catch (error) {
      notifyMessage('Cannot fetch question', error);
      navigation.goBack();
    }
  };

  const handleCheckAnswer = async () => {
    setBtnLoader(true);
    setPauseTime(true);
    stopTimer();
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');

    const ansIds = options.filter((option) => option.isSelected).map((option) => option.ansId);
    try {
      const res = await submitNeoJourney(accessToken, pracId, {
        answers: [...ansIds],
        timeSpent: timeSpent,
      });
      setNextQuestion(res.data.question);
      setSolution(res.data.lastQuestion.solution);
      setStatus(res.data.status);
      setBtnLoader(false);
      setPauseTime(false);
      setCheckedAnswer(true);
      setInsight(getInsights());
      setAnsStatus({
        answered: res.data.answered,
        correctCount: res.data.correctCount,
        incorrectCount: res.data.incorrectCount,
        reattemptedAllowed: res.data.reattemptedAllowed,
        skippedCount: res.data.skippedCount,
        chapters: res.data.chapters,
        timeSpent: res.data.timeSpent,
      });
      if (res.data?.selectedChapterStatus === 'COMPLETED') {
        setDiagnosticChapterCompleteBottomSheet(true);
      }
    } catch (error) {
      notifyMessage('Cannot finish NEO Journey', error);
      navigation.goBack();
    }
  };

  // eslint-disable-next-line @typescript-eslint/require-await
  const handleReattempt = async () => {
    setLoading(true);
    handleClearResponse();
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');

    try {
      // const res = await verifyAnswer(accessToken, pracId, 'reattempt', {
      //   duration: 0,
      // });
      // setLoading(false);
      // setTimeSpent(0);
    } catch (error) {
      notifyMessage('Cannot varify answer', error);
      navigation.goBack();
    }
  };

  const createOptionStructure = (question) => {
    const id = question.id;
    const answerChoices = question.answerChoices;
    const modified = answerChoices.map((ans) => {
      return {
        id: ans.id + id,
        ansId: ans.id,
        correct: ans.correct,
        borderColor: '#ffffff33',
        isSelected: false,
        // ansContent: getCompleteText(ans.answerChoiceContents),
        ansContent: [...ans.answerChoiceContents],
      };
    });
    setOptions(modified);
  };

  // to start the timer
  const startTimer = () => {
    interval = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);
  };

  // to stop the timer
  const stopTimer = () => {
    setTimeSpent(0);
    clearInterval(interval);
  };

  const handleClearResponse = () => {
    const temp = [...options];
    const mod = temp.map((option) => {
      option.isSelected = false;
      option.borderColor = '#ffffff33';
      return option;
    });
    setOptions(mod);
    setCheckedAnswer(false);
  };

  const isCheckAnswerEnabled = () => {
    if (options?.length) {
      const isSelected = options.find((option) => option.isSelected);
      return isSelected ? true : false;
    } else {
      return false;
    }
  };

  const handleNextQuestion = () => {
    setViewSolution(false);
    if (status === 'COMPLETED' || !nextQuestion) {
      stopTimer();
      setFinishDiagnosticsTestBottomSheet(true);
    } else {
      startTimer();
      setQuestion({ ...nextQuestion });
      createOptionStructure(nextQuestion);
      setCheckedAnswer(false);
      isCheckAnswerEnabled();
    }
  };

  const finishDiagnostics = () => {
    navigation.replace('FinishNEOTestSuccess', {
      sectionId,
      subjectId,
      chapterId,
      subjectName,
      gradeId,
    });
  };

  const handleViewSolution = () => {
    setViewSolution(true);
  };

  const getInsights = () => {
    return [
      {
        id: 1,
        title: 'Difficulty Level',
        value: question?.difficultyLevel ? question.difficultyLevel : 'Easy',
      },
      {
        id: 2,
        title: 'Total user attempts',
        value: 45,
      },
      { id: 3, title: 'Got it right', value: '67%' },
      { id: 4, title: 'Time spent', value: formatSeconds(timeSpent) },
    ];
  };

  const getCompleteText = (contentArr) => {
    if (contentArr?.length) {
      const data = contentArr.map((ques) => ques.data).join(' ');
      return data;
    }
    return '';
  };

  return (
    <View style={[Layout.container]}>
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View
          style={{
            height: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <ScrollView
            ref={sView}
            contentContainerStyle={[
              Layout.paddingForFullScreen,
              isTablet && {
                // alignItems: 'center',
                width: isTablet ? '80%' : '100%',
              },
              { paddingBottom: isTablet ? 0 : 20 },
            ]}
            overScrollMode="never"
          >
            <View
              style={[
                Layout.row,
                Layout.justifyContentEnd,
                Layout.alignItemsCenter,
                { paddingBottom: 0 },
              ]}
            >
              {/* <AntDesign
              name="close"
              color={"gray"}
              size={28}
              onPress={() => navigation.goBack()}
            /> */}
              <View
                style={[
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  Layout.row,
                  {
                    width: isTablet ? moderateScale(125) : '57%',
                    height: 'auto',
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    borderRadius: 16,
                    padding: 8,
                  },
                ]}
              >
                <TimeSpentTimer pauseTime={pauseTime} />
                <View>
                  <TouchableOpacity onPress={() => setFinishDiagnosticsTestBottomSheet(true)}>
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          isTablet ? Fonts.fontSizeExtraSmall : Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        FINISH
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <Text
              style={[
                isTablet ? Fonts.fontSizeExtraRegular : Fonts.fontSizeExtraSmall,
                {
                  color: Colors.white,
                  paddingLeft: isTablet ? moderateScale(0) : 5,
                  marginTop: isTablet ? moderateScale(1) : '6%',
                  opacity: 0.6,
                  fontWeight: '700',
                },
              ]}
            >
              Ch{lastElement}: {chapterName ?? ''}
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? moderateScale(0) : '2%', paddingTop: 0, paddingBottom: 0 },
              ]}
            >
              {question && (
                <View>
                  <Text
                    style={[
                      isTablet ? Fonts.fontSizeExtraSmall : Fonts.fontSizeTiny,
                      {
                        fontWeight: '600',
                        color: Colors.white,
                        paddingLeft: isTablet ? moderateScale(0) : 5,
                      },
                    ]}
                  >
                    Question {question.questionSerialNo}
                  </Text>
                </View>
              )}
              <TouchableOpacity onPress={() => setbookmarkAndReportBottomSheet(true)}>
                <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={20} />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {question && (
                <View pointerEvents="none">
                  <ContentParser content={question.questionContents} />
                </View>
              )}

              {options && question.answerRenderType === 'RDOBTN' && (
                <RadioOptions
                  options={options}
                  setOptions={setOptions}
                  isSubmitted={checkEdAnswer}
                />
              )}
              {options && question.answerRenderType === 'CHKBOX' && (
                <CheckBoxOptions
                  options={options}
                  setOptions={setOptions}
                  isSubmitted={checkEdAnswer}
                />
              )}
            </ScrollView>
            {isTablet === false && (
              <View
                style={[Layout.row, { margin: 12, marginLeft: 0, paddingTop: 0, paddingBottom: 0 }]}
              >
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    // {
                    //   opacity: checkEdAnswer ? 1 : 0.5,
                    // },
                  ]}
                  disabled={!checkEdAnswer}
                  onPress={handleViewSolution}
                >
                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.assessment.viewInstructions}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, marginLeft: '8%', opacity: checkEdAnswer ? 1 : 0.4 },
                    ]}
                  >
                    View Solution
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { marginLeft: '6%' },
                    // {
                    //   opacity: isCheckAnswerEnabled() && !checkEdAnswer ? 1 : 0.4,
                    // },
                  ]}
                  disabled={!(isCheckAnswerEnabled() && !checkEdAnswer)}
                  onPress={handleClearResponse}
                >
                  <Image
                    style={{
                      width: 17,
                      height: 15,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.assessment.clearResponse}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightTiny,
                      {
                        color: Colors.white,
                        marginLeft: '8%',
                        opacity: isCheckAnswerEnabled() && !checkEdAnswer ? 1 : 0.4,
                      },
                    ]}
                  >
                    Clear response
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            {viewSolution && (
              <View style={{ marginTop: 31 }}>
                <View>
                  <View style={{ marginBottom: 10 }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      SOLUTION
                    </Text>
                  </View>
                  <View style={[styles.cardContainer, styles.solutionContainer]}>
                    <ContentParser content={solution} />
                  </View>
                </View>
                <View style={{ marginBottom: 10, marginTop: 31 }}>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    INSIGHTS
                  </Text>
                </View>
                <View style={[styles.cardContainer, styles.insightContainer]}>
                  {insight.map((val, index) => (
                    <View
                      key={val.id}
                      style={[
                        styles.insightContent,
                        index !== insight.length - 1 && styles.borderBottom,
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        {val.title}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        {val.value}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>
          {isTablet ? (
            <View
              style={[
                Layout.paddingForFullScreen,
                styles.footerContainerTab,
                {
                  flexDirection: 'row',
                  borderTopWidth: 1,
                  borderColor: 'white',
                  paddingTop: '1%',
                  paddingBottom: '1%',
                },
              ]}
            >
              <View style={{ justifyContent: 'space-between', width: '80%' }}>
                <View style={[Layout.row, { justifyContent: 'flex-start' }]}>
                  <TouchableOpacity
                    style={[
                      // Layout.row,
                      Layout.alignItemsCenter,
                      {
                        backgroundColor: '#222230',
                        padding: '7%',
                        borderRadius: 10,
                        marginRight: moderateScale(12),
                      },
                    ]}
                    disabled={!checkEdAnswer}
                    onPress={handleViewSolution}
                  >
                    {/* <Image
                      style={{
                        width: 15,
                        height: 15,
                        top: -1,
                        tintColor: Colors.buttonTextColor,
                      }}
                      source={Images.assessment.viewInstructions}
                      resizeMode={'contain'}
                    /> */}
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        {
                          color: Colors.buttonTextColor,
                          // marginLeft: '4%',
                          opacity: checkEdAnswer ? 1 : 0.4,
                          textAlign: 'center',
                        },
                      ]}
                    >
                      View Solution
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      // Layout.row,
                      Layout.alignItemsCenter,
                      {
                        backgroundColor: '#222230',
                        padding: '6.5%',
                        borderRadius: 10,
                      },
                    ]}
                    disabled={!(isCheckAnswerEnabled() && !checkEdAnswer)}
                    onPress={handleClearResponse}
                  >
                    {/* <Image
                      style={{
                        width: 17,
                        height: 15,
                        top: -1,
                        tintColor: Colors.buttonTextColor,
                      }}
                      source={Images.assessment.clearResponse}
                      resizeMode={'contain'}
                    /> */}
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        {
                          color: Colors.buttonTextColor,
                          marginLeft: '4%',
                          opacity: isCheckAnswerEnabled() && !checkEdAnswer ? 1 : 0.4,
                        },
                      ]}
                    >
                      Clear response
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={{ justifyContent: 'space-between', width: '20%' }}>
                {checkEdAnswer ? (
                  <View style={{ width: '100%', right: 0 }}>
                    <TouchableOpacity
                      style={[
                        // Layout.row,
                        Layout.alignItemsCenter,
                        {
                          backgroundColor: '#222230',
                          padding: '7%',
                          borderRadius: 10,
                        },
                      ]}
                      onPress={() => handleNextQuestion()}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          { marginLeft: '6%', color: Colors.buttonBackgroundColor },
                        ]}
                      >
                        {status === 'COMPLETED' ? 'Finish Practice' : 'Next Question'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View
                    style={{ width: '100%', right: 0 }}
                    // style={[
                    //   Layout.row,
                    //   Layout.alignItemsCenter,
                    //   Layout.justifyContentBetween,
                    //   Layout.fullWidth,
                    // ]}
                  >
                    {/* <TouchableOpacity
                  style={[
                    styles.previousAndNextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    { backgroundColor: Colors.CardBackgroundColor },
                  ]}
                  onPress={() => saveAndNextQuestion()}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightRegular,
                      { marginLeft: "6%", color: Colors.buttonBackgroundColor },
                    ]}
                  >
                    Skip
                  </Text>
                </TouchableOpacity> */}
                    <TouchableOpacity
                      style={[
                        // Layout.row,
                        Layout.alignItemsCenter,
                        {
                          backgroundColor: '#222230',
                          padding: '7%',
                          borderRadius: 10,
                        },
                      ]}
                      disabled={!isCheckAnswerEnabled() || btnLoader}
                      onPress={() => {
                        handleCheckAnswer().catch(notifyMessage);
                      }}
                    >
                      {btnLoader ? (
                        <ActivityIndicator />
                      ) : (
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightRegular,
                            {
                              // marginLeft: '6%',
                              color: Colors.buttonBackgroundColor,
                              opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                            },
                          ]}
                        >
                          Check Answer
                        </Text>
                      )}
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          ) : (
            <View style={[Layout.paddingForFullScreen, styles.footerContainer]}>
              {checkEdAnswer ? (
                <View>
                  <TouchableOpacity
                    style={[
                      styles.nextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                      },
                    ]}
                    onPress={() => handleNextQuestion()}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightRegular,
                        { marginLeft: '6%', color: Colors.buttonBackgroundColor },
                      ]}
                    >
                      {status === 'COMPLETED' ? 'Finish Practice' : 'Next Question'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View
                // style={[
                //   Layout.row,
                //   Layout.alignItemsCenter,
                //   Layout.justifyContentBetween,
                //   Layout.fullWidth,
                // ]}
                >
                  {/* <TouchableOpacity
                  style={[
                    styles.previousAndNextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    { backgroundColor: Colors.CardBackgroundColor },
                  ]}
                  onPress={() => saveAndNextQuestion()}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightRegular,
                      { marginLeft: "6%", color: Colors.buttonBackgroundColor },
                    ]}
                  >
                    Skip
                  </Text>
                </TouchableOpacity> */}
                  <TouchableOpacity
                    style={[
                      styles.nextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.black,
                        // opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                      },
                    ]}
                    disabled={!isCheckAnswerEnabled() || btnLoader}
                    onPress={() => {
                      handleCheckAnswer().catch(notifyMessage);
                    }}
                  >
                    {btnLoader ? (
                      <ActivityIndicator />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          {
                            marginLeft: '6%',
                            color: Colors.buttonBackgroundColor,
                            opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                          },
                        ]}
                      >
                        Check Answer
                      </Text>
                    )}
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}
        </View>
      )}
      <BookmarkAndReportBottomSheet
        bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
        setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
        questionIdForReportQuestion={questionId}
        assessmentId={pracId}
        type={'DIAGNOSTIC'}
      />
      {/* <FinishNEOJourneyBottomSheet
        setfinishNEOJourneyBottomSheetVisible={
          setfinishNEOJourneyBottomSheetVisible
        }
        finishNEOJourneyBottomSheetVisible={finishNEOJourneyBottomSheetVisible}
        reAttempt={handleReattempt}
        practiceId={pracId}
        ansStats={ansStats}
        status={status}
        subjectId={subjectId}
      /> */}
      <FinishDiadnosticsTestBottomSheet
        setFinishDiagnosticsTestBottomSheet={setFinishDiagnosticsTestBottomSheet}
        finishDiagnosticsTestBottomSheet={finishDiagnosticsTestBottomSheet}
        finishDiagnostics={finishDiagnostics}
        diagnosticsId={pracId}
        chapterId={chapterId}
        subjectId={subjectId}
        subjectName={subjectName}
        sectionId={sectionId}
        gradeId={gradeId}
      />
      {ansStats?.chapters ? (
        <DiagnosticChapterCompleteBottomSheet
          setDiagnosticChapterCompleteBottomSheet={setDiagnosticChapterCompleteBottomSheet}
          diagnosticChapterCompleteBottomSheet={diagnosticChapterCompleteBottomSheet}
          finishDiagnostics={finishDiagnostics}
          ansStats={ansStats}
        />
      ) : null}
    </View>
  );
};

export default DiagnosTicsAssessment;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 5,
    paddingTop: 7,
    borderRadius: 9,
    paddingLeft: 25,
    paddingRight: 25,
    alignItems: 'center',
  },
  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    width: '100%',
    height: 'auto',
    minHeight: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingRight: '6%',
    overflow: 'hidden',
  },
  previousAndNextBtn: {
    width: '49%',
    height: 48,
    borderRadius: 9,
    marginTop: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtn: {
    width: '100%',
    height: 48,
    borderRadius: 9,
    marginTop: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnTab: {
    width: 100,
    height: 48,
    borderRadius: 9,
    marginTop: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerContainerTab: {
    // position: 'absolute',
    bottom: 0,
    width: '100%',
    // paddingBottom: 8,
    // backgroundColor: 'red',
  },
  footerContainer: {
    // position: 'absolute',
    bottom: 0,
    width: '100%',
    // paddingBottom: 8,
    // backgroundColor: 'red',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageStyle: {
    width: 25,
    height: 25,
  },
  cardContainer: {
    borderRadius: 14,
    backgroundColor: Colors.CardBackgroundColor,
  },
  insightContainer: {
    paddingHorizontal: 15,
  },
  insightContent: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  borderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.white,
  },
  solutionContainer: {
    padding: 15,
  },
});
