/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-floating-promises */
import { StyleSheet, Text, View, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { questionList, resumeQuestion, verifyAnswer } from '../../services/practiceService';
// import MathJax from "react-native-mathjax";
import { formatSeconds } from '../../utils/date-time-utility';
import { notifyMessage } from '../../utils/error-toast-API';
import RadioOptions from './RadioOptions';
import CheckBoxOptions from './CheckBoxOptions';
import { practiceOptions } from '../../data';
import Tripledot from 'react-native-vector-icons/Entypo';
import { MMKV } from 'react-native-mmkv';

let interval;

const storage = new MMKV();
const Practice = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  // const { subjectId, unitId, chapterId } = useRoute().params;
  // console.log(subjectId, unitId, chapterId, '0000');

  const sView = useRef();
  const [checkEdAnswer, setCheckedAnswer] = useState(false);
  const [question, setQuestion] = useState();
  const [options, setOptions] = useState();
  const [loading, setLoading] = useState(false);
  const [pauseTime, setPauseTime] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [btnLoader, setBtnLoader] = useState(false);
  const [nextQuestion, setNextQuestion] = useState();
  const [solution, setSolution] = useState('');
  const [status, setStatus] = useState('');
  const [pracId, setPracId] = useState(0);
  const [insight, setInsight] = useState([]);
  const [ansStats, setAnsStatus] = useState();
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);
  const [finishNEOJourneyBottomSheetVisible, setfinishNEOJourneyBottomSheetVisible] =
    useState(false);
  const [viewSolution, setViewSolution] = useState(false);
  const [chapterNameShow, setChapterName] = useState('');

  const {
    categoryId,
    examId,
    subjectId,
    unitId,
    chapterId,
    chapterName,
    practiceId,
    selectedTopics,
  } = useRoute().params;

  // const mmlOptions = {
  //   styles: {
  //     '#formula': {
  //       color: 'white',
  //       'font-family': 'Poppins-SemiBold',
  //     },
  //   },
  //   jax: ['input/MathML'],
  // };
  // const mathjaxStyles = {
  //   mathjaxContainer: {
  //     backgroundColor: 'transparent',
  //   },
  // };

  // useEffect(() => {
  //   if (question) {
  //     createOptionStructure(question);
  //   }
  //   console.log('question list from function',question[0]?.optionChoices)
  // }, [question]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getQuestionsList();
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    void fetchData();
  }, []);

  // useEffect(() => {
  //   getQuestionsList();
  // }, []);

  // useEffect(() => {
  //   if (viewSolution && sView.current) {
  //     console.log("solution", solution);
  //     setTimeout(() => {
  //       sView.current.scrollToEnd();
  //     }, 200);
  //   }
  // }, [viewSolution]);

  const getQuestionsList = async () => {
    setLoading(true);
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');
    try {
      let quizData;
      // console.log('practiceId:', practiceId);
      if (practiceId) {
        quizData = await resumeQuestion(accessToken, practiceId, selectedTopics, 'resume');
      } else {
        quizData = await questionList(
          accessToken,
          'CUET',
          subjectId,
          unitId,
          chapterId,
          selectedTopics
        );
      }

      // quizData = await questionList(accessToken, 'CUET', '', subjectId, unitId, chapterId, ['']);
      console.log('Practics API Success Data', quizData.data.question);
      if (quizData?.data) {
        // console.log('quiz data:', quizData.data);
        setChapterName(quizData?.data?.question?.topic);
        setQuestion(quizData.data.question);
        console.log('question ::::::::: ', question);
        createOptionStructure(quizData.data.question);
        setPracId(practiceId ? practiceId : '');
        setLoading(false);
        startTimer();
      }
    } catch (error) {
      console.log('question list error', error);
      setLoading(false);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        setLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const handleCheckAnswer = async (ansId) => {
    setBtnLoader(true);
    setPauseTime(true);
    stopTimer();
    const accessToken = storage.getString('access_token');
    const ansIds = options.filter((option) => option.isSelected).map((option) => option.ansId);
    try {
      const res = await verifyAnswer(accessToken, pracId, '', {
        answers: [...ansIds],
        duration: timeSpent,
      });
      console.log('verify answer', res.data);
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
      });
    } catch (error) {
      console.log('check answer error', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        setBtnLoader(false);
        notifyMessage('Login required');
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const handleReattempt = async () => {
    setLoading(true);
    handleClearResponse();
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      const res = await verifyAnswer(accessToken, pracId, 'reattempt', {
        duration: 0,
      });
      console.log('reattempt: ', res.data);
      setLoading(false);
      setTimeSpent(0);
    } catch (error) {
      console.log('reattempt error', error);
      setLoading(false);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const createOptionStructure = (question) => {
    // console.log('first', question);
    const id = question?.id;
    const answerChoices = question?.answerChoices;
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
  // console.log('options', options);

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
    if (status === 'COMPLETED') {
      setfinishNEOJourneyBottomSheetVisible(true);
    } else {
      startTimer();
      setQuestion({ ...nextQuestion });
      createOptionStructure(nextQuestion);
      setCheckedAnswer(false);
      isCheckAnswerEnabled();
    }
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
      // console.log(data);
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
                    width: '57%',
                    height: 'auto',
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    borderRadius: 16,
                    padding: 8,
                  },
                ]}
              >
                <TimeSpentTimer pauseTime={pauseTime} />
                <View>
                  <TouchableOpacity onPress={() => setfinishNEOJourneyBottomSheetVisible(true)}>
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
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
                    {/* <MathJax
                      mathJaxOptions={mmlOptions}
                      html={solution}
                      style={[mathjaxStyles.mathjaxContainer]}
                    /> */}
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
        </View>
      )}

      <BookmarkAndReportBottomSheet
        bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
        setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
      />
      <FinishNEOJourneyBottomSheet
        setfinishNEOJourneyBottomSheetVisible={setfinishNEOJourneyBottomSheetVisible}
        finishNEOJourneyBottomSheetVisible={finishNEOJourneyBottomSheetVisible}
        reAttempt={handleReattempt}
        practiceId={pracId}
        ansStats={ansStats}
        status={status}
        // subjectId={subjectId}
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
