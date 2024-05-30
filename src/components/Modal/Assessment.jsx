/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  BackHandler,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import Tripledot from 'react-native-vector-icons/Entypo';
import { ScrollView } from 'react-native-gesture-handler';
import FinishAssessmentBottomSheet from '../CustomBottomSheet/FinishAssessmentBottomSheet';
import QuestionGridBottomSheet from '../CustomBottomSheet/QuestionGridBottomSheet';
import BookmarkAndReportBottomSheet from '../CustomBottomSheet/BookmarkAndReportBottomSheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { assessmentSubmit } from '../../services/studentService';
import { ExperienceBottomSheet, MaximumQuestionAttemptBottomSheet } from '../../components';
import { userActivity } from '../../utils/userActivity';
import { GoalChangeConfirmationBottomSheet, ContentParser } from '../../components';

import { PrimaryGradient, MathJax, Timer } from '../../components';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { storeAssessmentSubmitData } from '../../store/assessmentSubmitData';
import { useDispatch } from 'react-redux';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();

// let sectionId;
let sectionName;
let allSectionAnswers = [];
let answers = [];
let questionIdForReportQuestion;
const Assessment = () => {
  const { /* Images, */ Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const isTablet = Dimensions.get('window').width >= 600;
  const {
    assessmentDetails,
    assessmentId,
    // assessmentName,
    productId,
    scholarShipTestName,
    type,
    scholarShipTestSubjectId,
  } = route.params;

  const [selected, setSelected] = useState(null);
  // /* const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);
  const [sectionIndex] = useState(0);
  const [sectionQustions, setSectionQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] = useState(false);
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);

  const [questionAfterAddProperty, setQuestionAfterAddProperty] = useState([]);
  const [visible, setVisible] = React.useState(true);
  const [clickedButton, setClickedButton] = useState(null);
  /* const [scrollViewHeight , setScrollViewHeight] = useState(0); */
  const [submittedManually, setSubmittedManually] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [totalTime, setTotalTime] = useState(0);
  const [timeSpentForEachQuestion, setTimeSpentForEachQuestion] = useState(0);
  const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);
  const [questionContent, setQuestionContent] = useState([]);
  const [
    exitFromExamConfirmationBottomSheetVisible,
    SetExitFromExamConfirmationBottomSheetVisible,
  ] = useState(false);
  const [isTestSubmitted, setIsTestSubmitted] = useState(false);
  const [maximumQuestionAttemptBottomSheetVisible, setMaximumQuestionAttemptBottomSheetVisible] =
    useState(false);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const dispatch = useDispatch();

  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 24,
      },
    },
    jax: ['input/MathML'],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: 'transparent',
      fontFamily: 'Poppins-SemiBold',
    },
  };
  useEffect(() => {
    const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}/Instructions/${assessmentId}/test`;
    userActivity(tabPath).catch(notifyMessage);
  }, []);

  useEffect(() => {
    setIsLoading(true);
    if (route.params && route.params?.assessmentDetails?.assessment.assessmentSections) {
      setAssessmentInstruction(route.params.assessmentDetails?.assessment?.assessmentSections);
      setIsLoading(false);
    }
    setTotalTime(route.params.assessmentDetails?.assessment.totalTime);
  }, [route.params]);

  /// for setsection question index
  useEffect(() => {
    if (assessmentInstruction && assessmentInstruction.length) {
      for (let x = 0; x < assessmentInstruction.length; x++) {
        setSectionQuestions(assessmentInstruction[x]?.questions);
        sectionName = assessmentInstruction[x].sectionName;
        // sectionId = assessmentInstruction[x].sectionId;
      }
    }
  }, [assessmentInstruction]);

  useEffect(() => {
    if (
      sectionIndex < assessmentInstruction.length &&
      assessmentInstruction[sectionIndex]?.questions
    ) {
      setSectionQuestions(assessmentInstruction[sectionIndex]?.questions);
      let allSectionsQuestionsAfterAddProperty = assessmentInstruction[sectionIndex].questions.map(
        (ques) => {
          let obj = {
            questionId: ques.id,
            answers: [],
            visited: false,
            marked: false,
            timeSpent: 0,
          };
          return obj;
        }
      );
      let sectionQuestionsObj = {
        sectionId: sectionName,
        answers: [...allSectionsQuestionsAfterAddProperty],
      };
      setQuestionAfterAddProperty(sectionQuestionsObj);
    }
  }, [sectionIndex, assessmentInstruction]);

  useEffect(() => {
    let interval;
    if (assessmentInstruction[sectionIndex]?.timeDuration) {
      interval = setInterval(() => {
        setTimeSpentForEachQuestion((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => {
      clearInterval(interval);
    };
  }, [assessmentInstruction[sectionIndex]?.timeDuration]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
    return () => {
      backHandler.remove();
    };
  }, []);

  useEffect(() => {
    if (sectionQustions) {
      questionIdForReportQuestion = sectionQustions[currentQuestionIndex]?.id;
      const ta = sectionQustions.filter(
        (val) => val.status === 'SAVE_AND_NEXT' || val.status === 'SAVE_AND_MARK_FOR_REVIEW'
      );
      setTotalAnswered(ta.length);
    }
  }, [sectionQustions]);

  const handleBackPress = () => {
    SetExitFromExamConfirmationBottomSheetVisible(true);
    return true;
  };

  const resetTimer = () => {
    setTimeSpentForEachQuestion(0);
  };

  //OpenQuestionGridBottomsheet
  const openQuestionGridBottomSheet = () => {
    setQuestionGridBottomSheet(true);
  };
  //RenderQuestions
  const allQuestionsContent = () => {
    const qcs = sectionQustions ? sectionQustions[currentQuestionIndex]?.questionContents : null;
    if (!qcs) return [];

    let questionparts = [];
    let currentQc = { contentType: 'TEXT', data: '' };

    for (const qc of qcs) {
      if (qc.startPosition === 'NEW_LINE') {
        if (currentQc.data) {
          questionparts.push(currentQc);
        }
        currentQc = { contentType: 'TEXT', data: '' };
      }
      if (qc.contentType === 'TEXT' && qc.data) {
        currentQc.contentType = 'TEXT';
        currentQc.data += ` ${qc.data}`;
      } else if (qc.contentType === 'IMAGE' && qc.data) {
        currentQc.contentType = 'IMAGE';
        currentQc.data = qc.data;
      } else if (qc.contentType === 'TABLE' && qc.dataTableContent) {
        currentQc.contentType = 'TABLE';
        currentQc.data = qc.dataTableContent;
      }
    }
    if (currentQc.data) {
      questionparts.push(currentQc);
    }
    return questionparts;
  };

  useEffect(() => {
    if (sectionQustions) {
      setQuestionContent(allQuestionsContent());
    }
  }, [sectionQustions, currentQuestionIndex]);

  // OptionSelected
  const handleClick = (id) => {
    setSelected(id);
    const updatedSectionQuestions = [...sectionQustions];
    updatedSectionQuestions[currentQuestionIndex].selectedId = id;
    setSectionQuestions(updatedSectionQuestions);
  };

  const handleClearResponse = (currentQuestionIndex) => {
    setSelected(null);
    const updatedSectionQuestions = [...sectionQustions];
    updatedSectionQuestions[currentQuestionIndex].status = '';
    updatedSectionQuestions[currentQuestionIndex].selectedId = '';
    setSectionQuestions(updatedSectionQuestions);
  };

  //answerBottonBorderColor
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isRadioSelected = (value) => {
    return selected === value;
  };
  //enableDisable
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const isCheckAnswerEnabled = () => {
    return selected !== null;
  };

  //saveQuestionsButton
  const saveAndNextQuestion = (status, currentIndex) => {
    if (
      totalAnswered + 1 > assessmentInstruction[sectionIndex]?.maxQuestionToAttempt &&
      !(
        status === 'SAVE_AND_NEXT' &&
        sectionQustions[currentIndex].status === 'SAVE_AND_MARK_FOR_REVIEW'
      ) &&
      !(
        status === 'SAVE_AND_MARK_FOR_REVIEW' &&
        sectionQustions[currentIndex].status === 'SAVE_AND_NEXT'
      ) &&
      status !== 'MARK_FOR_REVIEW_AND_NEXT'
    ) {
      setMaximumQuestionAttemptBottomSheetVisible(true);
      return;
    }
    const updatedSectionQuestions = [...sectionQustions];
    updatedSectionQuestions[currentQuestionIndex].status = status;
    if (status === 'MARK_FOR_REVIEW_AND_NEXT') {
      questionAfterAddProperty.answers[currentQuestionIndex].answers = [];
      questionAfterAddProperty.answers[currentQuestionIndex].visited = true;
      questionAfterAddProperty.answers[currentQuestionIndex].marked = true;
      questionAfterAddProperty.answers[currentQuestionIndex].timeSpent = timeSpentForEachQuestion;
      setQuestionAfterAddProperty(questionAfterAddProperty);
    } else {
      updatedSectionQuestions[currentIndex].selectedId = selected;
      questionAfterAddProperty.answers[currentQuestionIndex].answers = [selected];
      questionAfterAddProperty.answers[currentQuestionIndex].visited = true;
      questionAfterAddProperty.answers[currentQuestionIndex].marked = false;
      questionAfterAddProperty.answers[currentQuestionIndex].timeSpent = timeSpentForEachQuestion;
      setQuestionAfterAddProperty(questionAfterAddProperty);
    }

    if (sectionQustions.length - 1 == currentIndex) {
      setFinishAssessmentBottomSheet(true);
    } else {
      setCurrentQuestionIndex(currentIndex + 1);
      setSectionQuestions(updatedSectionQuestions);
    }
    setClickedButton(status);
    resetTimer();
    setCurrentQuestionIndex(currentIndex + 1);
  };

  //notAnsweredPropertyAdded
  const getSectionIndex = (index) => {
    if (currentQuestionIndex != index && !sectionQustions[currentQuestionIndex].status) {
      const updatedSectionQuestionsForNotAnswered = [...sectionQustions];
      updatedSectionQuestionsForNotAnswered[currentQuestionIndex].status = 'NOt_Answered';
      setSectionQuestions(updatedSectionQuestionsForNotAnswered);
    }
    setSelected(null);
    questionAfterAddProperty.answers[index].answers.length != 0
      ? handleClick(questionAfterAddProperty.answers[index].answers[0])
      : null;
    setCurrentQuestionIndex(index);
    setQuestionGridBottomSheet(false);
  };

  const goToFinishTestSuccessScreen = async () => {
    const getIdFromInstruction = assessmentId;
    if (!submittedManually) {
      setIsLoading(true);
      // const accessToken = await AsyncStorage.getItem('accessToken');
      const accessToken = storage.getString('access_token');
      allSectionAnswers.push(questionAfterAddProperty);
      let submitBody = {
        sectionAnswers: allSectionAnswers,
      };
      try {
        const res = await assessmentSubmit(accessToken, getIdFromInstruction, submitBody);
        setSubmitting(false);
        dispatch(storeAssessmentSubmitData(res.data));
        // await AsyncStorage.setItem('assessmentSubmitData', JSON.stringify(res.data));
        setFinishAssessmentBottomSheet(false);
        setIsLoading(false);
        navigation.replace('FinishTestSuccess', {
          totalTime,
          timeSpentForEachQuestion,
          scholarShipTestName,
        });
        allSectionAnswers = [];
        setIsTestSubmitted(true);
      } catch (error) {
        setSubmitting(false);
        notifyMessage('Something went wrong while finishing', error);
        navigation.goBack();
        allSectionAnswers = [];
      }
    }
  };

  const openFinishBottomSheet = () => {
    setFinishAssessmentBottomSheet(true);
  };

  const renderOption = (optionContent) => {
    const content = optionContent?.map((val, index) => {
      if (val?.contentType === 'IMAGE') {
        return (
          <Image
            key={`image-${index}`}
            source={{
              uri: val.data,
            }}
            style={{
              width: '90%',
              height: 250,
              borderRadius: 12,
              backgroundColor: 'white',
              marginVertical: 10,
              resizeMode: 'contain',
            }}
          />
        );
      } else if (val?.contentType === 'TEXT') {
        return (
          <MathJax
            key={`text-${index}`}
            mathJaxOptions={mmlOptions}
            html={`<div>${val.data}</div>`}
            style={[mathjaxStyles.mathjaxContainer]}
          />
        );
      } else return null;
    });

    return content;
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View
          style={
            isTablet && {
              width: '80%',
              alignSelf: 'center',
            }
          }
        >
          <View
            style={[
              Layout.rowReverse,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              Layout.paddingForFullScreen,
              { paddingBottom: 0 },
              isTablet && {
                paddingTop: '2%',
              },
            ]}
          >
            {/* <Cross
              name="close"
              color={"gray"}
              size={28}
              onPress={goToInstructionsScreen}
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
                  padding: isTablet ? moderateScale(7) : 8,
                },
              ]}
            >
              {assessmentInstruction && assessmentInstruction.length ? (
                <Timer
                  totalDuration={assessmentInstruction[activeIndex]?.timeDuration}
                  goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
                  isTestSubmitted={isTestSubmitted}
                />
              ) : null}

              <TouchableOpacity onPress={() => openFinishBottomSheet()}>
                <PrimaryGradient
                  styleProp={[
                    styles.button,
                    isTablet && {
                      marginVertical: moderateScale(0),
                    },
                  ]}
                >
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

          <Text
            style={[
              isTablet ? Fonts.fontSizeExtraRegular : Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              isTablet ? Layout.paddingForCardTab : Layout.paddingForFullScreen,
              {
                color: Colors.white,
                marginTop: isTablet ? moderateScale(0) : '8%',
                paddingTop: 0,
                paddingBottom: 0,
                opacity: Opacity.opacity,
              },
            ]}
          >
            {assessmentDetails?.assessment?.assessmentName}
          </Text>

          {/* {assessmentInstruction?.map((ele, i) => ( */}
          <>
            {/* {i === 0 ? ( */}
            <View>
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  Layout.paddingForFullScreen,
                  {
                    marginTop: isTablet ? moderateScale(2) : '2%',
                    paddingTop: 0,
                    paddingBottom: 0,
                  },
                  isTablet && {
                    paddingTop: 0,
                  },
                ]}
              >
                <TouchableOpacity onPress={openQuestionGridBottomSheet}>
                  <View style={[Layout.row]}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}
                    >
                      {/* assessmentInstruction?.assessment?.assessmentSections[0]?.sectionName */}
                      {assessmentInstruction[0]?.sectionName} - Question {currentQuestionIndex + 1}/
                      {sectionQustions && sectionQustions.length}
                    </Text>
                    <Downarrow
                      name="angle-down"
                      color={'#27D4FA'}
                      size={20}
                      style={{ marginLeft: '3%', top: -3 }}
                    />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setbookmarkAndReportBottomSheet(true)}>
                  <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={20} />
                </TouchableOpacity>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.paddingForFullScreen,
                  {
                    margin: 12,
                    marginLeft: 0,
                    paddingTop: 0,
                    paddingBottom: 0,
                  },
                ]}
              >
                <View
                  style={[
                    Layout.alignItemsCenter,
                    {
                      width: isTablet ? moderateScale(60) : '25%',
                      height: 30,
                      backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                      borderRadius: 8,
                      padding: 5,
                      // paddingBottom:5
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        top: -1,
                      },
                    ]}
                  >
                    {`+${assessmentInstruction[0]?.positive} marks`}
                    {/* +5 marks */}
                  </Text>
                </View>
                <View
                  style={[
                    Layout.alignItemsCenter,
                    {
                      width: isTablet ? moderateScale(60) : '25%',
                      height: 30,
                      backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                      borderRadius: 8,
                      padding: 5,
                      marginLeft: isTablet ? moderateScale(6) : '2%',
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        top: -1,
                      },
                    ]}
                  >
                    {`-${assessmentInstruction[0]?.negative} marks`}
                    {/* -1 marks */}
                  </Text>
                </View>
              </View>
            </View>
          </>
          {/* ))} */}

          <ScrollView
            overScrollMode="never"
            style={{
              marginBottom: isTablet ? moderateScale(200) : 0,
            }}
          >
            <View
              style={[
                Layout.paddingForFullScreen,
                {
                  // height: scrollViewHeight,
                  paddingTop: 0,
                  paddingBottom: '50%',
                },
              ]}
            >
              {/* {sectionQustions && questionContent?.length
                ? questionContent.map((qcon, index) => {
                    const id =
                      sectionQustions[currentQuestionIndex].id + "" + index;

                    const renderMathMLQuestion = (qcon) => {
                      if (
                        qcon.contentType === "TEXT" &&
                        qcon.data.includes(
                          '<mfenced open="[" close="]" separators="|"'
                        ) &&
                        Platform.OS !== "ios"
                      ) {
                        const modifiedContent = qcon.data.replace(
                          '<mfenced open="[" close="]" separators="|"',
                          '<mfenced open="[" close="]" separators="|" style="border-left: 1px solid white;border-right: 1px solid white;"'
                        );
                        return (
                          <MathJax
                            mathJaxOptions={mmlOptions}
                            html={`<div>${modifiedContent}</div>`}
                            style={[mathjaxStyles.mathjaxContainer]}
                          />
                        );
                      } else if (qcon.contentType === "TEXT") {
                        return (
                          <MathJax
                            mathJaxOptions={mmlOptions}
                            html={`<div>${qcon.data}</div>`}
                            style={[mathjaxStyles.mathjaxContainer]}
                          />
                        );
                      }
                      return null;
                    };

                    return (
                      <View
                        key={id}
                        onLayout={(event) => handleContentLayout(event)}
                        pointerEvents="none"
                      >
                        {qcon.contentType === "IMAGE" && (
                          <Image
                            source={{ uri: qcon.data }}
                            style={{
                              width: "100%",
                              height: 215,
                              borderRadius: 12,
                              backgroundColor: "white",
                              padding: 3,
                              resizeMode: "contain",
                            }}
                          />
                        )}
                        {renderMathMLQuestion(qcon)}
                        {qcon.contentType === "TABLE" && (
                          <QuestionTable content={qcon.data} />
                        )}
                      </View>
                    );
                  })
                : null} */}

              {sectionQustions && (
                <View pointerEvents="none">
                  <ContentParser
                    content={sectionQustions[currentQuestionIndex]?.questionContents}
                  />
                </View>
              )}
              {isTablet ? (
                <View
                  style={[
                    // Layout.rowHCenter,
                    // Layout.justifyContentBetween,
                    // Layout.display,
                    styles.tabContainer,
                    {},
                  ]}
                >
                  {sectionQustions &&
                    sectionQustions.length > currentQuestionIndex &&
                    sectionQustions[currentQuestionIndex].optionChoices.map((item, index) => {
                      const id = item.id + sectionQustions[currentQuestionIndex].id;
                      return (
                        <TouchableOpacity
                          key={id}
                          onPress={() => handleClick(item.id)}
                          style={{
                            marginTop: isTablet ? moderateScale(5) : 0,
                            width: '48%',
                          }}
                        >
                          <View
                            style={[
                              styles.SectionStyle,
                              {
                                borderColor:
                                  item.id === sectionQustions[currentQuestionIndex]?.selectedId
                                    ? '#27D4FA'
                                    : 'rgba(255, 255, 255, 0.2)',
                              },
                            ]}
                            pointerEvents="none"
                          >
                            <View
                              style={[
                                styles.rowHCenter,
                                {
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  justifyContent: 'space-around',
                                },
                              ]}
                              pointerEvents="none"
                            >
                              <Text
                                style={[
                                  styles.fontSizeTiny,
                                  styles.fontWeightLarge,
                                  { color: 'white', flex: 1, marginLeft: '5%' },
                                ]}
                              >
                                {index === 0 ? 'A' : index === 1 ? 'B' : index === 2 ? 'C' : 'D'}
                              </Text>
                              <View
                                style={[
                                  styles.fontSizeTiny,
                                  styles.fontWeightSmall,
                                  { color: 'white', flex: 11 },
                                ]}
                              >
                                {renderOption(item.answerChoiceContents)}
                              </View>
                            </View>
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                </View>
              ) : (
                <View>
                  {sectionQustions &&
                    sectionQustions.length > currentQuestionIndex &&
                    sectionQustions[currentQuestionIndex].optionChoices.map((item, index) => {
                      const id = item.id + sectionQustions[currentQuestionIndex].id;
                      // const answerType =
                      //   sectionQustions[currentQuestionIndex].answerRenderType;
                      return (
                        <TouchableOpacity
                          key={id}
                          onPress={() => handleClick(item.id)}
                          style={{ marginTop: isTablet ? moderateScale(5) : '0%' }}
                        >
                          <View
                            style={[
                              styles.SectionStyle,
                              {
                                borderColor:
                                  item.id === sectionQustions[currentQuestionIndex]?.selectedId
                                    ? '#27D4FA'
                                    : '1px solid rgba(255, 255, 255, 0.2);',
                              },
                            ]}
                            pointerEvents="none"
                          >
                            <View style={[Layout.rowHCenter]} pointerEvents="none">
                              <Text
                                style={[
                                  Fonts.fontSizeTiny,
                                  Fonts.fontWeightLarge,
                                  {
                                    color: Colors.white,
                                    flex: 1,
                                    marginLeft: '5%',
                                  },
                                ]}
                              >
                                {index === 0 ? 'A' : index === 1 ? 'B' : index === 2 ? 'C' : 'D'}
                              </Text>
                              <View
                                style={[
                                  Fonts.fontSizeTiny,
                                  Fonts.fontWeightSmall,
                                  {
                                    color: Colors.white,
                                    flex: 11,
                                  },
                                ]}
                              >
                                {renderOption(item.answerChoiceContents)}
                              </View>
                            </View>
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      )}
      <View>
        <FinishAssessmentBottomSheet
          finishAssessmentBottomSheet={finishAssessmentBottomSheet}
          setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet}
          goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
          sectionQustions={sectionQustions}
          // sectionId={sectionId}
          sectionName={sectionName}
          answers={answers}
          assessmentId={assessmentId}
          productId={productId}
          setSubmittedManually={setSubmittedManually}
          setSubmitting={setSubmitting}
          submitting={submitting}
          scholarShipTestName={scholarShipTestName}
        />
        <ExperienceBottomSheet
          setRateUsBottomsheet={setRateUsBottomsheet}
          rateUsBottomSheet={rateUsBottomSheet}
          assessmentId={assessmentId}
          type={'ASSESSMENT'}
          totalTime={totalTime}
          timeSpentForEachQuestion={timeSpentForEachQuestion}
        />
        <QuestionGridBottomSheet
          questionGridBottomSheet={questionGridBottomSheet}
          setQuestionGridBottomSheet={setQuestionGridBottomSheet}
          sectionQustions={sectionQustions}
          currentQuestionIndex={currentQuestionIndex}
          getSectionIndex={getSectionIndex}
          openFrom={'assessment'}
          assessmentInstruction={assessmentInstruction}
          scholarShipTestName={scholarShipTestName}
        />
        <BookmarkAndReportBottomSheet
          bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
          setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
          visible={visible}
          setVisible={setVisible}
          questionIdForReportQuestion={questionIdForReportQuestion}
          type={'ASSESSMENT'}
          assessmentId={assessmentId}
          scholarShipTestName={scholarShipTestName}
          scholarShipTestSubjectId={scholarShipTestSubjectId}
        />
        <GoalChangeConfirmationBottomSheet
          SetExitFromExamConfirmationBottomSheetVisible={
            SetExitFromExamConfirmationBottomSheetVisible
          }
          exitFromExamConfirmationBottomSheetVisible={exitFromExamConfirmationBottomSheetVisible}
          productId={productId}
        />
        <MaximumQuestionAttemptBottomSheet
          setMaximumQuestionAttemptBottomSheetVisible={setMaximumQuestionAttemptBottomSheetVisible}
          maximumQuestionAttemptBottomSheetVisible={maximumQuestionAttemptBottomSheetVisible}
          QuestionsLength={sectionQustions?.length}
          MaximumQuestionAtemptLength={assessmentInstruction[sectionIndex]?.maxQuestionToAttempt}
        />
      </View>
      {isTablet ? (
        <View
          style={[
            Layout.paddingForFullScreen,
            styles.footerContainer,
            {
              flexDirection: 'row',
              borderTopWidth: 1,
              borderColor: 'white',
              paddingTop: '1%',
              paddingBottom: '1%',
            },
          ]}
        >
          <View style={{ justifyContent: 'space-between', width: '50%' }}>
            <View style={[Layout.row, { justifyContent: 'flex-start' }]}>
              <TouchableOpacity
                style={[
                  // Layout.row,
                  Layout.alignItemsCenter,
                  {
                    backgroundColor: '#27D4FA',
                    padding: '3%',
                    paddingHorizontal: '5%',
                    borderRadius: 10,
                    marginRight: moderateScale(12),
                    opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.4,
                  },
                ]}
                disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                onPress={() => saveAndNextQuestion('SAVE_AND_NEXT', currentQuestionIndex)}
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
                    Fonts.fontWeightLarge,
                    {
                      marginLeft: '6%',
                      color: Colors.screenBackgroundColor,
                      opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.4,
                    },
                  ]}
                >
                  Save & Next
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  // Layout.row,
                  Layout.alignItemsCenter,
                  {
                    backgroundColor: '#222230',
                    padding: '3%',
                    paddingHorizontal: '5%',
                    borderRadius: 10,
                  },
                ]}
                disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                // onPress={() => handleClick("clearResponse")}
                onPress={() => handleClearResponse(currentQuestionIndex)}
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
                      opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.4,
                    },
                  ]}
                >
                  Clear response
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ justifyContent: 'space-between', width: '50%' }}>
            <View style={[Layout.row, { justifyContent: 'flex-end' }]}>
              <TouchableOpacity
                style={[
                  // Layout.row,
                  Layout.alignItemsCenter,
                  {
                    backgroundColor: '#222230',
                    padding: '3%',
                    paddingHorizontal: '5%',
                    borderRadius: 10,
                    marginRight: moderateScale(12),
                  },
                  clickedButton === 'SaveAndMarkForReview' && styles.clickedButton,
                ]}
                disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                onPress={() =>
                  saveAndNextQuestion('SAVE_AND_MARK_FOR_REVIEW', currentQuestionIndex)
                }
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
                    Fonts.fontWeightLarge,
                    {
                      marginLeft: '6%',
                      color: Colors.buttonTextColor,
                      opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.4,
                    },
                  ]}
                >
                  Save & mark for review
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  // Layout.row,
                  Layout.alignItemsCenter,
                  {
                    backgroundColor: '#222230',
                    padding: '3%',
                    paddingHorizontal: '5%',
                    borderRadius: 10,
                  },
                ]}
                disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                onPress={() =>
                  saveAndNextQuestion('MARK_FOR_REVIEW_AND_NEXT', currentQuestionIndex)
                }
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
                      opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.4,
                    },
                  ]}
                >
                  Mark for review & next
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <View>
            <View
              style={{
                backgroundColor: '#100C17',
                paddingTop: '0%',
                paddingLeft: '2%',
                paddingRight: '2%',
                paddingBottom: '2%',
                height: 'auto',
              }}
            >
              {scholarShipTestName ? null : (
                <View style={[Layout.row, Layout.justifyContentBetween]}>
                  <TouchableOpacity
                    style={[
                      styles.previousAndNextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.5,
                        borderColor: Colors.white,
                        // borderWidth: 1,
                      },
                      clickedButton === 'SaveAndMarkForReview' && styles.clickedButton,
                    ]}
                    disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                    onPress={() =>
                      saveAndNextQuestion('SAVE_AND_MARK_FOR_REVIEW', currentQuestionIndex)
                    }
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginLeft: '6%' },
                      ]}
                    >
                      Save & mark for review
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.previousAndNextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.5,
                        borderColor: Colors.white,
                        // borderWidth: 1,
                      },
                    ]}
                    disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                    onPress={() =>
                      saveAndNextQuestion('MARK_FOR_REVIEW_AND_NEXT', currentQuestionIndex)
                    }
                  >
                    <Text
                      style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      Mark for review & next
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={[Layout.row, Layout.justifyContentBetween]}>
                <TouchableOpacity
                  style={[
                    styles.previousAndNextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.5,
                      borderColor: Colors.white,
                      // borderWidth: 1,
                    },
                  ]}
                  disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                  // onPress={() => handleClick("clearResponse")}
                  onPress={() => handleClearResponse(currentQuestionIndex)}
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightLarge,
                      { marginLeft: '6%', color: Colors.white },
                    ]}
                  >
                    Clear Response
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={!sectionQustions[currentQuestionIndex]?.selectedId}
                  onPress={() => saveAndNextQuestion('SAVE_AND_NEXT', currentQuestionIndex)}
                  style={{ width: '98%', marginLeft: '2.5%' }}
                >
                  <PrimaryGradient
                    styleProp={[
                      styles.previousAndNextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.buttonTextColor,
                        opacity: sectionQustions[currentQuestionIndex]?.selectedId ? 1 : 0.5,
                        borderColor: Colors.white,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightLarge,
                        { marginLeft: '6%', color: Colors.black },
                      ]}
                    >
                      Save & Next
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};
export default Assessment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    height: 50,
    backgroundColor: 'lightblue',
    justifyContent: 'center',
    alignItems: 'center',
  },

  contentText: {
    fontSize: 16,
  },
  tabContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  SectionStyleTab: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    width: '100%',
    height: 'auto',
    minHeight: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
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
  },
  ImageStyle: {
    padding: 10,
    margin: 5,
    height: 25,
    width: 25,
    resizeMode: 'contain',
    alignItems: 'center',
  },
  touchablebutton: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 5,
    paddingTop: 7,
    borderRadius: 9,
    paddingLeft: 25,
    paddingRight: 25,
    alignItems: 'center',
  },
  previousAndNextBtn: {
    width: '49%',
    height: 48,
    borderRadius: 9,
    marginTop: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clickedButton: {
    backgroundColor: 'red', // Change the background color for clicked button
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    // paddingBottom: 8,
    // backgroundColor: 'red',
  },
});
