/* eslint-disable indent */
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
// import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Divider } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { QuestionGridBottomSheet, BookmarkAndReportBottomSheet } from '../../components';
// import { testAllQuestionSolution } from '../../services/testViewSolutionService';
import { MathJax, ContentParser } from '../../components';
import { moderateScale } from 'react-native-size-matters';
// import { FontAwesome } from '@expo/vector-icons';

const Solution = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);
  const [currentQuestionIndexFromSolution, setCurrentQuestionIndexFromSolution] = useState(0);
  /* const [sectionQustions, setSectionQuestions] = useState(); */
  const [sectionIndex /*, setSectionIndex */] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [questionSolution, setQuestionsolution] = useState([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [questionContent, setQuestionContent] = useState([]);
  const scrollViewRef = useRef(null);
  const viewReportDetails = useSelector((state) => state.viewReportData.viewReportContainer);

  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 24,
        textAlign: 'center',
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
    const loaderTimeout = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(loaderTimeout);
  }, []);

  useEffect(() => {
    if (viewReportDetails.sections[sectionIndex].questions) {
      setQuestionContent(allQuestionsContent());
    }
  }, [viewReportDetails.sections[sectionIndex].questions, currentQuestionIndexFromSolution]);

  useEffect(() => {
    if (viewReportDetails?.sections[sectionIndex].answers) {
      setQuestionsolution(viewReportDetails?.sections[sectionIndex].answers);
    }
  }, []);

  const getCurrentQuestionIndex = (i) => {
    setCurrentQuestionIndexFromSolution(i);
    setQuestionGridBottomSheet(false);
  };

  const allQuestionsContent = () => {
    const qcs = viewReportDetails.sections[sectionIndex].questions
      ? viewReportDetails.sections[sectionIndex].questions[currentQuestionIndexFromSolution]
          ?.questionContents
      : null;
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

  const isCorrect = (item) => {
    const correctAnswer =
      viewReportDetails.sections[sectionIndex].answers[currentQuestionIndexFromSolution].answers[0];

    if (
      item.id === correctAnswer &&
      viewReportDetails.sections[sectionIndex].answers[currentQuestionIndexFromSolution].correct ===
        false
    ) {
      return {
        color: '#FF575F',
        text: 'Your Answer Is Incorrect',
        icon: 'times',
      };
    }

    if (
      item.id === correctAnswer &&
      viewReportDetails.sections[sectionIndex].answers[currentQuestionIndexFromSolution].correct ===
        true
    ) {
      return {
        color: '#3DD598',
        text: 'Your Answer Is Correct',
        icon: 'check',
      };
    }

    if (item.id && item.correct) {
      return { color: '#3DD598', icon: 'check' };
    }

    return { color: 'rgba(255, 255, 255, 0.2)' };
  };

  const allQuestionsSolutions = () => {
    const qcs = viewReportDetails.sections[sectionIndex].questions[currentQuestionIndexFromSolution]
      .solution
      ? viewReportDetails.sections[sectionIndex].questions[currentQuestionIndexFromSolution]
          .solution
      : null;
    if (!qcs) return [];

    let questionparts = [];
    let currentQc = '';

    for (const qc of qcs) {
      if (qc.startPosition === 'NEW_LINE') {
        if (currentQc.trim()) {
          questionparts.push(currentQc.trim());
        }
        currentQc = '';
      }

      if (qc.contentType === 'TEXT') {
        currentQc += ` ${qc.data}`;
      } else if (qc.contentType === 'IMAGE') {
        currentQc = qc.data;
      }
    }
    if (currentQc.trim()) {
      questionparts.push(currentQc.trim());
    }
    return questionparts;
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

  const handleNext = () => {
    const index = currentQuestionIndexFromSolution;
    if (index < questionSolution.length - 1) {
      setCurrentQuestionIndexFromSolution((prev) => prev + 1);
    }
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  };

  const handlePrev = () => {
    const index = currentQuestionIndexFromSolution;
    if (index > 0) {
      setCurrentQuestionIndexFromSolution((prev) => prev - 1);
    }
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  };

  const questionsSolutions = allQuestionsSolutions();

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <ScrollView ref={scrollViewRef} overScrollMode="never">
          <View style={[Layout.paddingForFullScreen]}>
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
                      { color: Colors.streakTextColor, marginLeft: '5%' },
                    ]}
                  >
                    Solutions
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? moderateScale(8) : '5%' },
              ]}
            >
              <TouchableOpacity onPress={() => setQuestionGridBottomSheet(true)}>
                <View style={[Layout.row]}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>
                    Section {viewReportDetails?.sections[sectionIndex].sectionId} - Question{' '}
                    {currentQuestionIndexFromSolution + 1}/
                    {viewReportDetails?.sections[sectionIndex].questions.length}
                  </Text>
                  <FontAwesome
                    name="angle-down"
                    color={'#27D4FA'}
                    size={20}
                    style={{ marginLeft: '3%', top: '-1%' }}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setbookmarkAndReportBottomSheet(true)}>
                <Entypo name="dots-three-vertical" color={'#FFFFFF'} size={20} />
              </TouchableOpacity>
            </View>
            <View style={[Layout.row, { margin: 12, marginLeft: 0 }]}>
              <View
                style={[
                  Layout.alignItemsCenter,
                  {
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '22%',
                    height: isTablet ? moderateScale(25) : 25,
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    borderRadius: 8,
                    padding: 5,
                  },
                ]}
              >
                <Text
                  style={[isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall, { color: 'white' }]}
                >
                  +{viewReportDetails?.sections[0]?.correctMark} Mark
                </Text>
              </View>
              <View
                style={[
                  Layout.alignItemsCenter,
                  {
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '22%',
                    height: isTablet ? moderateScale(25) : 25,
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    borderRadius: 8,
                    padding: 3,
                    marginLeft: '2%',
                  },
                ]}
              >
                <Text
                  style={[isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall, { color: 'white' }]}
                >
                  -{viewReportDetails?.sections[0]?.incorrectMark} Mark
                </Text>
              </View>
            </View>

            {viewReportDetails.sections[sectionIndex].questions && (
              <View pointerEvents="none">
                <ContentParser
                  content={
                    viewReportDetails.sections[sectionIndex].questions[
                      currentQuestionIndexFromSolution
                    ]?.questionContents
                  }
                />
              </View>
            )}

            {viewReportDetails.sections[sectionIndex].questions &&
              viewReportDetails.sections[sectionIndex].questions.length >
                currentQuestionIndexFromSolution &&
              viewReportDetails.sections[sectionIndex].questions[
                currentQuestionIndexFromSolution
              ].answerChoices.map((item, index) => {
                const id =
                  item.id +
                  viewReportDetails.sections[sectionIndex].questions[
                    currentQuestionIndexFromSolution
                  ].id;
                return (
                  <View key={id}>
                    <View>
                      <View
                        style={[
                          isTablet
                            ? [styles.SectionStyleTab, { width: moderateScale(320) }]
                            : styles.SectionStyle,
                          {
                            borderColor: isCorrect(item)?.color,
                          },
                        ]}
                      >
                        <View style={[Layout.rowHCenter]}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.white,
                                // flex: 1,
                                marginLeft: '5%',
                                marginRight: 3,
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
                                flex: 1,
                                justifyContent: 'center',
                              },
                            ]}
                          >
                            {renderOption(item.answerChoiceContents)}
                          </View>
                          <View
                            style={{
                              marginRight: '5%',
                            }}
                          >
                            {isCorrect(item)?.icon && (
                              <View
                                style={{
                                  borderColor: isCorrect(item)?.color,
                                  borderWidth: 2,
                                  borderRadius: 100,
                                  width: 20,
                                  height: 22,
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}
                              >
                                <FontAwesome
                                  name={isCorrect(item).icon}
                                  size={10}
                                  color={isCorrect(item)?.color}
                                />
                              </View>
                            )}
                          </View>
                        </View>
                      </View>
                    </View>
                    <Text style={{ color: isCorrect(item)?.color }}>{isCorrect(item)?.text}</Text>
                  </View>
                );
              })}

            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: isTablet ? moderateScale(10) : '5%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              SOLUTION
            </Text>
            {/* <View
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
           
          </View> */}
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
              pointerEvents="none"
            >
              {viewReportDetails.sections[sectionIndex].questions[currentQuestionIndexFromSolution]
                .solution &&
                questionsSolutions &&
                questionsSolutions.map((qcon, index) => (
                  <View key={`${index}-${qcon}`}>
                    {qcon.startsWith('https:') ? (
                      <Image
                        key={`image-${index}-${qcon}`}
                        source={{ uri: qcon }}
                        style={{
                          width: '100%',
                          height: 215,
                          borderRadius: 12,
                          backgroundColor: 'white',
                          padding: 3,
                          resizeMode: 'contain',
                        }}
                      />
                    ) : (
                      <MathJax
                        key={`mathjax-${index}-${qcon}`}
                        mathJaxOptions={mmlOptions}
                        html={`<div>${qcon}</div>`}
                        style={[mathjaxStyles.mathjaxContainer]}
                      />
                    )}
                  </View>
                ))}
            </View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: isTablet ? moderateScale(20) : '5%',
                  opacity: Opacity.opacity,
                },
              ]}
            >
              INSIGHTS
            </Text>

            <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                {
                  padding: isTablet ? moderateScale(12) : '4%',
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: isTablet ? moderateScale(8) : '5%',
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
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Difficulty Level
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {
                    viewReportDetails.sections[sectionIndex].answers[
                      currentQuestionIndexFromSolution
                    ]?.dificullty
                  }
                </Text>
              </View>
              {/* <Divider style={{ marginTop: "4%" }} /> */}
              {/* <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: "4%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  User attempted
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {viewReportDetails.sections[sectionIndex].answers[currentQuestionIndexFromSolution]?.dificullty }
                  --
                </Text>
              </View> */}
              {/* <Divider style={{ marginTop: "4%" }} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: "4%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Got it right
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  --
                </Text>
              </View> */}
              <Divider style={{ marginTop: isTablet ? moderateScale(8) : '4%' }} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: isTablet ? moderateScale(5) : '4%' },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Time spent
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {viewReportDetails.sections[sectionIndex].answers[
                    currentQuestionIndexFromSolution
                  ]?.timeSpent || '0'}{' '}
                  secs
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      )}
      <View
        style={[
          Layout.rowHCenter,
          Layout.justifyContentBetween,
          // Layout.paddingForFullScreen,
          {
            width: '100%',
            paddingHorizontal: '4%',
            paddingBottom: '4%',
            paddingTop: isTablet ? 0 : '4%',
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.previousAndNextBtn,
            Layout.alignItemsCenter,
            Layout.row,
            Layout.justifyContentCenter,
            {
              minWidth: isTablet ? moderateScale(100) : '45%',
              backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
              opacity: currentQuestionIndexFromSolution === 0 ? 0.5 : 1,
            },
          ]}
          disabled={currentQuestionIndexFromSolution === 0}
          onPress={handlePrev}
        >
          <AntDesign name="arrowleft" color={'#27D4FA'} size={20} />
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightRegular,
              { color: Colors.buttonTextColor, marginLeft: '6%' },
            ]}
          >
            Previous
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.previousAndNextBtn,
            Layout.alignItemsCenter,
            Layout.row,
            Layout.justifyContentCenter,
            {
              minWidth: isTablet ? moderateScale(100) : '45%',
              backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
              opacity:
                currentQuestionIndexFromSolution >=
                viewReportDetails?.sections[sectionIndex].questions.length - 1
                  ? 0.5
                  : 1,
            },
          ]}
          disabled={
            currentQuestionIndexFromSolution >=
            viewReportDetails?.sections[sectionIndex].questions.length - 1
          }
          onPress={handleNext}
        >
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightRegular,
              { color: Colors.buttonTextColor },
            ]}
          >
            Next
          </Text>
          <AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginLeft: '6%' }} />
        </TouchableOpacity>
      </View>

      <QuestionGridBottomSheet
        questionGridBottomSheet={questionGridBottomSheet}
        setQuestionGridBottomSheet={setQuestionGridBottomSheet}
        allANswersAfterSubmit={questionSolution}
        openFrom={'solution'}
        currentQuestionIndexFromSolution={currentQuestionIndexFromSolution}
        getCurrentQuestionIndex={getCurrentQuestionIndex}
      />

      <BookmarkAndReportBottomSheet
        bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
        setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
        questionIdForReportQuestion={
          viewReportDetails.sections[sectionIndex].questions[currentQuestionIndexFromSolution]?.id
        }
        subjectCode={
          viewReportDetails.sections[sectionIndex].questions[currentQuestionIndexFromSolution]
            ?.subjectCode
        }
        type="ASSESSMENT"
        assessmentId={viewReportDetails?.id}
      />
    </View>
  );
};

export default Solution;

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
    color: '#94939B',
  },
  activeButtonText: {
    color: '#27D4FA',
  },
  previousAndNextBtn: {
    height: 50,
    borderRadius: 9,
    marginTop: '5%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  SectionStyle: {
    borderWidth: 1,
    minHeight: 57,
    maxHeight: 'auto',
    flex: 1,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    justifyContent: 'center',
  },
  SectionStyleTab: {
    borderWidth: 1,
    minHeight: 57,
    maxHeight: 'auto',
    flex: 1,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button2: {
    height: 42,
    borderRadius: 12,
    backgroundColor: '#22222F',
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    marginTop: 0,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: 'white',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
