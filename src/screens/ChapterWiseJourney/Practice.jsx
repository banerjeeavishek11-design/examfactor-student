/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  BookmarkAndReportBottomSheet,
  PrimaryGradient,
  TimeSpentTimer,
  ContentParser,
} from '../../components';
import { ScrollView } from 'react-native-gesture-handler';
import { FinishNEOJourneyBottomSheet } from '../../components';
import { questionList, resumeQuestion, verifyAnswer } from '../../services/practiceService';
import { formatSeconds } from '../../utils/date-time-utility';
import { notifyMessage } from '../../utils/error-toast-API';
import RadioOptions from './RadioOptions';
import CheckBoxOptions from './CheckBoxOptions';
import Tripledot from 'react-native-vector-icons/Entypo';
import { MMKV } from 'react-native-mmkv';

let interval;

const storage = new MMKV();
let questionTimeSpent = 0;
const Practice = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  const sView = useRef();
  const [checkEdAnswer, setCheckedAnswer] = useState(false);
  const [question, setQuestion] = useState();
  const [options, setOptions] = useState();
  const [loading, setLoading] = useState(false);
  const [pauseGlobalTimer, setPauseGlobalTimer] = useState(false);

  // --------------------
  /* const [questionTimeSpent, setQuestionTimeSpent] = useState(0); */

  const setQuestionTimeSpent = (t) => {
    questionTimeSpent = t;
  };
  const getQuestionTimeSpent = () => questionTimeSpent;
  // --------------------

  const [btnLoader, setBtnLoader] = useState(false);
  const [nextQuestion, setNextQuestion] = useState();
  const [solution, setSolution] = useState('');
  const [status, setStatus] = useState('');
  const [practiceType, setPracticeType] = useState('');
  const [pracIdLocal, setPracId] = useState(0);
  const [insight, setInsight] = useState([]);
  const [ansStats, setAnsStatus] = useState();
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);
  const [finishNEOJourneyBottomSheetVisible, setfinishNEOJourneyBottomSheetVisible] =
    useState(false);
  const [viewSolution, setViewSolution] = useState(false);
  const [chapterNameShow, setChapterName] = useState('');
  const [movedToNextSubTopic, setmovedToNextSubTopic] = useState(false);
  const [reattemptedAllowed, setreattemptedAllowed] = useState(false);

  const isTablet = Dimensions.get('window').width >= 600;

  const {
    subjectId,
    unitId,
    chapterId,
    gradeId,
    practiceId: practiceIdFromParam,
    selectedTopics,
    categoryId,
    practiceState,
  } = useRoute().params;

  useEffect(() => {
    interval = setInterval(() => {
      setQuestionTimeSpent(questionTimeSpent + 1);
      console.log('----', questionTimeSpent, status, reattemptedAllowed, movedToNextSubTopic);
      // console.log(status)
    }, 1000);
    return () => {
      // questionTimeSpent = 0;
      clearInterval(interval);
    };
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getQuestionsList();
      } catch (error) {
        notifyMessage('Error fetching data:', error);
      }
    };
    fetchData().catch(notifyMessage);
  }, []);

  useEffect(() => {
    if (viewSolution && sView.current) {
      setTimeout(() => {
        if (sView?.current) {
          sView.current.scrollToEnd();
        }
      }, 200);
    }
  }, [viewSolution]);

  const getQuestionsList = async () => {
    setLoading(true);
    const accessToken = storage.getString('access_token');
    try {
      let quizData;
      if (practiceIdFromParam && practiceState !== 'COMPLETED') {
        quizData = await resumeQuestion(accessToken, practiceIdFromParam, selectedTopics, 'resume');
      } else if (practiceIdFromParam && practiceState === 'COMPLETED') {
        quizData = await resumeQuestion(accessToken, practiceIdFromParam, selectedTopics, 'resume');
      } else {
        quizData = await questionList(
          accessToken,
          categoryId,
          subjectId,
          unitId,
          chapterId,
          selectedTopics,
          gradeId
        );
      }

      if (quizData?.data) {
        setChapterName(quizData?.data?.question?.topic);
        setQuestion(quizData.data.question);
        createOptionStructure(quizData.data.question);
        setPracId(practiceIdFromParam ? practiceIdFromParam : quizData?.data?.practiceId || '');
        setLoading(false);
        setPracticeType(quizData.data.practiceType);
        setmovedToNextSubTopic(quizData.data?.movedToNextSubtopic || false);
        setQuestionTimeSpent(0);
      }
    } catch (error) {
      setLoading(false);
      notifyMessage(error.response.data.message);
      navigation.goBack();
    }
  };

  const handleCheckAnswer = async (ansId) => {
    setBtnLoader(true);
    setPauseGlobalTimer(true);
    const accessToken = storage.getString('access_token');
    const ansIds = options.filter((option) => option.isSelected).map((option) => option.ansId);
    try {
      const res = await verifyAnswer(accessToken, pracIdLocal, '', {
        answers: [...ansIds],
        duration: questionTimeSpent,
        timeSpent: questionTimeSpent,
      });

      setreattemptedAllowed(res.data?.reattemptedAllowed || false);
      setmovedToNextSubTopic(res.data?.movedToNextSubtopic || false);
      setNextQuestion(res.data?.question);
      setSolution(res.data.lastQuestion?.solution || {});
      setStatus(res.data.status);
      setPracticeType(res.data.practiceType);
      setBtnLoader(false);
      setPauseGlobalTimer(false);
      setCheckedAnswer(true);
      const { lastQuestionTimeSpent, totalAttemptCount, correctCount, difficultyLevel } =
        res.data || {};
      setInsight(getInsights(difficultyLevel, totalAttemptCount, correctCount));
      setAnsStatus({
        answered: res.data?.answered,
        correctCount: res.data?.correctCount,
        incorrectCount: res.data?.incorrectCount,
        reattemptedAllowed: res.data?.reattemptedAllowed,
        skippedCount: res.data?.skippedCount,
      });
    } catch (error) {
      notifyMessage(error?.response?.data?.message, error);
      navigation.goBack();
    }
  };

  const handleReattempt = async () => {
    setLoading(true);
    handleClearResponse();
    const accessToken = storage.getString('access_token');
    try {
      const quizData = await verifyAnswer(accessToken, pracIdLocal, 'reattempt', {
        duration: questionTimeSpent,
        timeSpent: questionTimeSpent,
      });
      if (quizData?.data) {
        setChapterName(quizData?.data?.question?.topic);
        setQuestion(quizData.data.question);
        createOptionStructure(quizData.data.question);
        setPracId(practiceIdFromParam ? practiceIdFromParam : quizData?.data?.practiceId || '');
        setLoading(false);
        setPracticeType(quizData.data.practiceType);
        setmovedToNextSubTopic(quizData.data?.movedToNextSubtopic || false);
        setQuestionTimeSpent(0);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      notifyMessage(error.response.data.message);
      navigation.goBack();
    }
  };

  const createOptionStructure = (question) => {
    const id = question?.id;
    const answerChoices = question?.answerChoices;
    if (!question?.answerChoices) {
      notifyMessage('Answer choices not received from server.');
      return;
    }
    const modified = answerChoices?.map((ans) => {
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
  /* const startQuestionTimer = () => {
    console.log('Timer stared ... ');
    questionTimeSpent = 0;
    interval = setInterval(() => {
      setQuestionTimeSpent(questionTimeSpent + 1);
      console.log('----', questionTimeSpent);
    }, 1000);
  }; */

  // to stop the timer
  /* const stopQuestionTimer = () => {
    clearInterval(interval);
  }; */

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

    if (status === 'COMPLETED' || !nextQuestion || (reattemptedAllowed && movedToNextSubTopic)) {
      setfinishNEOJourneyBottomSheetVisible(true);
    } else {
      setQuestionTimeSpent(0);
      setQuestion({ ...nextQuestion });
      createOptionStructure(nextQuestion);
      setCheckedAnswer(false);
      isCheckAnswerEnabled();
    }
  };

  const handleResumeNextQuestion = () => {
    setViewSolution(false);
    setQuestionTimeSpent(0);
    setQuestion({ ...nextQuestion });
    createOptionStructure(nextQuestion);
    setCheckedAnswer(false);
    isCheckAnswerEnabled();
  };

  const handleViewSolution = () => {
    setViewSolution(true);
  };

  const getInsights = (difficultyLevel, totalAttemptCount, correctCount) => {
    return [
      {
        id: 1,
        title: 'Difficulty Level',
        value: difficultyLevel ? difficultyLevel : 'Easy',
      },
      {
        id: 2,
        title: 'Total user attempts',
        value: totalAttemptCount,
      },
      { id: 3, title: 'Got it right', value: correctCount },
      { id: 4, title: 'Time spent', value: formatSeconds(questionTimeSpent) },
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
          }}
        >
          <ScrollView
            ref={sView}
            contentContainerStyle={[Layout.paddingForFullScreen]}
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
                    width: isTablet ? '17%' : '57%',
                    height: 'auto',
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    borderRadius: 16,
                    padding: 8,
                  },
                ]}
              >
                <TimeSpentTimer pauseTime={pauseGlobalTimer} />
                <View>
                  <PrimaryGradient styleProp={[styles.button]}>
                    <TouchableOpacity onPress={() => setfinishNEOJourneyBottomSheetVisible(true)}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        FINISH
                      </Text>
                    </TouchableOpacity>
                  </PrimaryGradient>
                </View>
              </View>
            </View>
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightLarge,
                { color: Colors.white, marginTop: '6%' },
              ]}
            >
              {/* {chapterName} */}
              {chapterNameShow}
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: '2%', paddingTop: 0, paddingBottom: 0 },
              ]}
            >
              {question && (
                <View>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white }]}
                  >
                    Question {/* question.questionSerialNo */}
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
                  {/* <MathJax
                    mathJaxOptions={mmlOptions}
                    html={getCompleteText(question.questionContents)}
                    style={[mathjaxStyles.mathjaxContainer]}
                  /> */}
                  <ContentParser content={question?.questionContents} />
                </View>
              )}

              {options && question?.answerRenderType === 'RDOBTN' && (
                <RadioOptions
                  options={options}
                  setOptions={setOptions}
                  isSubmitted={checkEdAnswer}
                />
              )}
              {options && question?.answerRenderType === 'CHKBOX' && (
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
                    {
                      opacity: checkEdAnswer ? 1 : 0.4,
                    },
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
                      { color: Colors.white, marginLeft: '8%' },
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
                    {
                      opacity: isCheckAnswerEnabled() && !checkEdAnswer ? 1 : 0.4,
                    },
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
                      { color: Colors.white, marginLeft: '8%' },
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
                  {insight.map((val, index) => {
                    if (!val.title || !val.value) {
                      return null; // Hide the item if title or value is not available
                    }
                    return (
                      <View
                        key={`insight-${index}`}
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
                    );
                  })}
                </View>
              </View>
            )}
          </ScrollView>

          {isTablet ? (
            <View
              style={[
                Layout.paddingForFullScreen,
                styles.footerContainer,
                {
                  borderTopWidth: 1,
                  borderColor: 'white',
                  paddingTop: 20,
                },
              ]}
            >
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
                        width: '25%',
                        alignSelf: 'flex-end',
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
                      {status === 'COMPLETED' || !question ? 'Finish Practice' : 'Next Question'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}
                  >
                    <View style={{ flexDirection: 'row' }}>
                      <TouchableOpacity
                        style={[
                          styles.nextBtn,
                          // Layout.alignItemsCenter,
                          // Layout.row,
                          Layout.justifyContentCenter,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                            width: '25%',
                            alignSelf: 'flex-end',
                            paddingHorizontal: '2%',
                          },
                        ]}
                        disabled={!checkEdAnswer}
                        onPress={handleViewSolution}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightRegular,
                            {
                              color: Colors.buttonBackgroundColor,
                            },
                          ]}
                        >
                          View Solution
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.nextBtn,
                          // Layout.alignItemsCenter,
                          // Layout.row,
                          Layout.justifyContentCenter,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                            width: '25%',
                            alignSelf: 'flex-end',
                            paddingHorizontal: '2%',
                            marginLeft: '2%',
                          },
                        ]}
                        disabled={!(isCheckAnswerEnabled() && !checkEdAnswer)}
                        onPress={handleClearResponse}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightRegular,
                            {
                              color: Colors.buttonBackgroundColor,
                            },
                          ]}
                        >
                          Clear Response{' '}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                      style={[
                        styles.nextBtn,
                        // Layout.alignItemsCenter,
                        // Layout.row,
                        Layout.justifyContentCenter,
                        {
                          backgroundColor: Colors.CardBackgroundColor,
                          opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                          width: '25%',
                          alignSelf: 'flex-end',
                          paddingHorizontal: '2%',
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
                              color: Colors.buttonBackgroundColor,
                            },
                          ]}
                        >
                          Check Answer
                        </Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              )}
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
                      {status === 'COMPLETED' || !question ? 'Finish Practice' : 'Next Question'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View>
                  <TouchableOpacity
                    style={[
                      styles.nextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        opacity: isCheckAnswerEnabled() ? 1 : 0.5,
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
        questionIdForReportQuestion={question?.id}
        type="PRACTICE"
        assessmentId={practiceIdFromParam || pracIdLocal}
        subjectCode={subjectId}
        gradeId={gradeId}
      />
      <FinishNEOJourneyBottomSheet
        setfinishNEOJourneyBottomSheetVisible={setfinishNEOJourneyBottomSheetVisible}
        finishNEOJourneyBottomSheetVisible={finishNEOJourneyBottomSheetVisible}
        reAttempt={handleReattempt}
        nextQuestion={handleResumeNextQuestion}
        practiceId={practiceIdFromParam || pracIdLocal}
        ansStats={ansStats}
        status={status}
        nextQuestionData={nextQuestion}
        subjectId={subjectId}
        gradeId={gradeId}
        reattemptedAllowed={reattemptedAllowed}
        movedToNextSubTopic={movedToNextSubTopic}
        /* duration={questionTimeSpent} */
        getDuration={getQuestionTimeSpent}
      />
      {/* <ViewSolutionBottomSheet
        visible={viewSolution}
        setVisible={setViewSolution}
        type={optionType}
        insights={insight}
        solution={solution}
        nextQuestion={handleNextQuestion}
        correct={correct}
        incorrect={incorrect}
        btnText={status === "COMPLETED" ? "Exit Journey" : "Next Question"}
      /> */}
    </View>
  );
};

export default Practice;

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
  footerContainer: {
    // position: "absolute",
    bottom: 0,
    width: '100%',
    // paddingBottom: 8,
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
