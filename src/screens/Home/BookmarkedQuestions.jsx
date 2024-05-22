/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  StyleSheet,
  Text,
  View,
  // TouchableOpacity,
  Image,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Tripledot from 'react-native-vector-icons/Entypo';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import {
  BookmarkQuestionsFilterBottomsheet,
  MathJax,
  RemoveBookmarkQuestionBottomSheet,
} from '../../components';
import {
  getChaptersWithTopics,
  getbookMarkedQuestionsListAfterSearch,
} from '../../services/filterChapterService';
import { bookMarkedQuestionsList } from '../../services/bookmarkService';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();

const BookmarkedQuestions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedSubject } = route.params;
  const [bookmarkQuestionsFilterBottomsheetVisible, setBookmarkQuestionsFilterBottomsheetVisible] =
    useState(false);
  const [allChapterWithTopics, setAllChapterWithTopics] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [isLastQuestion, setIsLastQuestion] = useState(false);
  const [isFirstQuestion, setIsFirstQuestion] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [bookmarkQuestionId, setBookmarkQuestionId] = useState();
  const [allBookmarkedQuestionsDetails, setAllBookmarkedQuestionsDetails] = useState([]);
  const [allBookmarkedQuestionsAfterFilter, setAllBookmarkedQuestionsAfterFilter] = useState([]);
  const [chapTopicList, setChapTopicList] = useState([]);
  const [openRemoveBookmarkQuestionBottomSheet, setOpenRemoveBookmarkQuestionBottomSheet] =
    useState(false);
  const [selectedItem, setSelectedItem] = useState([]);

  useEffect(() => {}, [chapTopicList]);

  useEffect(() => {
    const tabPath = '/post-login/HomeTab/SubjectInsights/BookmarkedQuestionsc';
    userActivity(tabPath).catch(notifyMessage);
    const delay = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      getBookmarkQuestions().catch(notifyMessage);
    }
  }, [selectedSubject]);

  useEffect(() => {
    setIsFirstQuestion(currentQuestionIndex === 0);
    setIsLastQuestion(currentQuestionIndex >= allBookmarkedQuestionsDetails.length - 1);
  }, [currentQuestionIndex, allBookmarkedQuestionsDetails]);

  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 14,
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

  const getBookmarkQuestions = async () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    await bookMarkedQuestionsList(accessToken, selectedSubject.subjectId)
      .then((res) => {
        setAllBookmarkedQuestionsDetails(res.data.content);
        setAllBookmarkedQuestionsAfterFilter(res.data.content);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching Bookmark Questions');
        }
      });
  };

  const goToFilterScreen = async () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    await getChaptersWithTopics(accessToken, subjectIdOfBookmarkSubject)
      .then((res) => {
        setAllChapterWithTopics(res.data);
        setBookmarkQuestionsFilterBottomsheetVisible(true);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching Filtered Chapters');
        }
      });
  };

  const removeFromBookmark = (questionId) => {
    setBookmarkQuestionId(questionId);
    setOpenRemoveBookmarkQuestionBottomSheet(true);
  };

  const getBookmarkQuestionsAfterFilter = () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    let queryParams = {
      page: 0,
      size: 5,
      active: true,
      subjectCode: selectedSubject.subjectId,
      chapterKey: chapTopicList
        .map((chapter, index) => (index === 0 ? chapter : `chapterKey=${chapter}`))
        .join('&'),
    };
    getbookMarkedQuestionsListAfterSearch(accessToken, queryParams)
      .then((res) => {
        // setAllBookmarkedQuestionsDetails(res.data.content);
        setAllBookmarkedQuestionsAfterFilter(res.data.content);
        setBookmarkQuestionsFilterBottomsheetVisible(false);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        if (error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching Bookmark Questions');
        }
      });
  };

  let subjectIdOfBookmarkSubject = allBookmarkedQuestionsDetails[0]?.question.subjectCode;

  const allQuestionsContent = () => {
    const qcs = allBookmarkedQuestionsDetails
      ? allBookmarkedQuestionsDetails[currentQuestionIndex]?.question.questionContents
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

  const allQuestionsSolutions = () => {
    const qcs = allBookmarkedQuestionsDetails[currentQuestionIndex]?.question.solution
      ? allBookmarkedQuestionsDetails[currentQuestionIndex]?.question.solution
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

  const goToNextQuestion = () => {
    if (currentQuestionIndex < allBookmarkedQuestionsDetails.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToSolutionScreen = (questions) => {
    navigation.navigate('BookmarkedQuestionSolution', { questions: questions });
  };

  const questionContent = allQuestionsContent();
  const questionsSolutions = allQuestionsSolutions();

  return (
    <View
      style={[
        styles.container,
        // { justifyContent: "center", alignItems: "center" },
      ]}
    >
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            // { paddingBottom: "3%" },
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
              <View>
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '2%' },
                  ]}
                >
                  Bookmarked Questions ({selectedSubject?.name})
                </Text>
              </View>
            </View>
          </TouchableOpacity>
          {allBookmarkedQuestionsDetails?.length === 0 ? null : (
            <TouchableOpacity
              onPress={() => {
                goToFilterScreen().catch(notifyMessage);
              }}
            >
              <FontAwesome name="sliders" color={'#fff'} size={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : allBookmarkedQuestionsDetails?.length === 0 ? (
        <View style={[Layout.justifyContentCenter, { flex: 1 }]}>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              Layout.textAlignCenter,
              { color: Colors.white },
            ]}
          >
            No Bookmarked Questions Found
          </Text>
        </View>
      ) : allBookmarkedQuestionsAfterFilter.length === 0 ? (
        <View style={[Layout.justifyContentCenter, { flex: 1 }]}>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              Layout.textAlignCenter,
              { color: Colors.white },
            ]}
          >
            No Bookmarked Questions Found For This Filter
          </Text>
        </View>
      ) : (
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <ScrollView
            contentContainerStyle={[
              Layout.paddingForFullScreen,
              { paddingTop: isTablet ? moderateScale(0) : '4%', paddingBottom: '15%' },
            ]}
            overScrollMode="never"
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <View style={{ width: '100%', height: 'auto' }}>
                {allBookmarkedQuestionsAfterFilter &&
                  allBookmarkedQuestionsAfterFilter.map((questions, index) => {
                    const concatenatedData = questions?.question?.questionContents
                      .filter((ele) => ele.contentType === 'TEXT')
                      .map((ele) => ele.data)
                      .join(' ');
                    return (
                      <View
                        key={questions.questionId}
                        style={[
                          Layout.fullWidth,
                          isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                          Layout.autoHeight,
                          {
                            backgroundColor: Colors.bottomTabBackgroundColor,
                            borderRadius: 16,
                            marginTop: '3%',
                          },
                        ]}
                      >
                        <View style={[Layout.row, Layout.justifyContentBetween, { width: '100%' }]}>
                          <View style={{ width: '98%', left: -4 }}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { color: Colors.white },
                              ]}
                            >
                              {index + 1} . {questions?.question?.topic}
                            </Text>
                          </View>

                          <TouchableOpacity
                            onPress={() => removeFromBookmark(questions.questionId)}
                          >
                            <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={15} />
                          </TouchableOpacity>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            {
                              color: Colors.white,
                              left: 7,
                              fontFamily: 'Poppins-Italic',
                            },
                          ]}
                        >
                          {questions?.question?.subTopic}
                        </Text>
                        <View pointerEvents="none">
                          <MathJax
                            mathJaxOptions={mmlOptions}
                            html={`<div>${concatenatedData}</div>`}
                            style={[mathjaxStyles.mathjaxContainer]}
                          />
                        </View>
                        <TouchableOpacity
                          style={[
                            Layout.rowHCenter,
                            { marginLeft: isTablet ? moderateScale(3) : '2.5%', width: '50%' },
                          ]}
                          onPress={() => goToSolutionScreen(questions?.question)}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.buttonBorderColor },
                            ]}
                          >
                            View Solution
                          </Text>
                          <Tripledot
                            name="chevron-small-right"
                            color={Colors.buttonBorderColor}
                            size={22}
                          />
                        </TouchableOpacity>
                      </View>
                    );
                  })}
              </View>
            </View>
          </ScrollView>
          <BookmarkQuestionsFilterBottomsheet
            setBookmarkQuestionsFilterBottomsheetVisible={
              setBookmarkQuestionsFilterBottomsheetVisible
            }
            bookmarkQuestionsFilterBottomsheetVisible={bookmarkQuestionsFilterBottomsheetVisible}
            allChapterWithTopics={allChapterWithTopics}
            selectedSubject={selectedSubject}
            getBookmarkQuestionsAfterFilter={getBookmarkQuestionsAfterFilter}
            setChapTopicList={setChapTopicList}
            chapTopicList={chapTopicList}
            setSelectedItem={setSelectedItem}
            selectedItem={selectedItem}
          />
          <RemoveBookmarkQuestionBottomSheet
            setOpenRemoveBookmarkQuestionBottomSheet={setOpenRemoveBookmarkQuestionBottomSheet}
            openRemoveBookmarkQuestionBottomSheet={openRemoveBookmarkQuestionBottomSheet}
            bookmarkQuestionId={bookmarkQuestionId}
            getBookmarkQuestions={getBookmarkQuestions}
            setIsLoading={setIsLoading}
          />
        </View>
      )}
    </View>
  );
};
export default BookmarkedQuestions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: Colors.screenBackgroundColor,
    // padding: '4%'
  },
  loader: {
    height: '80%',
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
    resizeMode: 'stretch',
    alignItems: 'center',
  },
  // button: {
  //     backgroundColor: '#F26D0C',
  //     padding: "10%",
  //     borderRadius: 5,
  //     left: '10%'
  // },
  touchablebutton: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
    // fontFamily
    // fontSize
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
    // margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clickedButton: {
    backgroundColor: 'red', // Change the background color for clicked button
  },
});
