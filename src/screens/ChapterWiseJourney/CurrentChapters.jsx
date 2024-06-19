import { StyleSheet, Text, View, Image, ActivityIndicator, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect, useRef } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import {
  CurrentChapterWiseStepper,
  PrimaryGradient,
  PracticeTestRefreshBottomSheet,
} from '../../components';
import { chapterProgress } from '../../services/practiceService';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';
import { getHomeWork } from '../../services/homeWorkService';

const FILTER = {
  ALL: 'all',
  WEAK: 'weak',
  STRONG: 'strong',
};

const storage = new MMKV();

const CurrentChapters = () => {
  const { chaperDetails, chapterName, subjectId, unitId, chapterId } = useRoute().params;

  const [practiceId, setPracticeId] = useState();
  const [selectedTopicIds, setSelectedTopicIds] = useState([]);

  const isTablet = Dimensions.get('window').width >= 600;

  //here all the topics are set, need to change this after checkBox implementation
  /* useEffect(() => {
    if (
      chaperDetails &&
      typeof chaperDetails.topics === 'object' &&
      chaperDetails.topics !== null
    ) {
      const ids = Object.values(chaperDetails.topics).map((topic) => topic.topicId);
      setSelectedTopicIds(ids);
    }
  }, [chaperDetails]); */

  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);

  const [currentChapterArray, setCurrentChapterData] = useState([chaperDetails]);

  const [btnText, setBtnText] = useState('START PRACTICE');

  const [loading, setLoading] = useState(false);
  const [buttons, setButtons] = useState([
    {
      id: FILTER.ALL,
      name: 'All Areas',
      isActive: true,
    },
    {
      id: FILTER.WEAK,
      name: 'Weak Areas',
      isActive: false,
    },
    {
      id: FILTER.STRONG,
      name: 'Strong Areas',
      isActive: false,
    },
  ]);
  const [practiceTestRefreshBottomSheetVisible, setPracticeTestRefreshBottomSheetVisible] =
    useState(false);
  const [getTopicId, setGetTopicId] = useState();

  const [allAreaData, setAllAreaData] = useState([]);
  const [weakAreaData, setWeakAreaData] = useState([]);
  const [strongAreaData, setStrongAreaData] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [gradeId, setGradeID] = useState(null);
  const [sectionId, setSectionId] = useState(null);
  const [practiceProgress, setPracticeProgress] = useState({});
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [practiceState, setPracticeState] = useState('');

  React.useEffect(() => {
    const _studentIdDetails = storage.getString('studentlogindetails');
    const {
      categoryId: _categoryId,
      gradeId: _gradeId,
      partnerSectionId: _sectionId,
    } = _studentIdDetails ? JSON.parse(_studentIdDetails) : {};
    setCategoryId(_categoryId);
    setGradeID(_gradeId);
    setSectionId(_sectionId);
  }, []);

  // TODO:: Merge
  useEffect(() => {
    getPracticeProgress().catch(notifyMessage);
  }, []);

  /*  useEffect(() => {
     setTopicData(chapterDataShow);
   }, [chapterDataShow]);
  */
  // const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  useEffect(() => {
    getHomeWorkDetails(subjectId, gradeId, sectionId);
  }, [subjectId]);

  // useEffect(() => {
  //   getTopicsList();
  //   const tabPath = /post-login/PracticeTab/ChapterWisePreparation/CurrentChapters;
  //   userActivity(tabPath);
  // }, []);

  // useEffect(() => {
  //   if (topicData.length && progress.practiceSubTopics) {
  //     updateTopicsProgress();
  //     updateBtnText();
  //   }
  // }, [progress]);

  const [allHomeworkData, setAllHomeworkData] = useState([]);
  //home work api
  const getHomeWorkDetails = (_subjectId, _gradeId, _sectionId) => {
    const params = {
      subjectId: _subjectId,
      sectionId: _sectionId,
      gradeId: _gradeId,
    };
    const accessToken = storage.getString('access_token');
    getHomeWork(accessToken, params)
      .then((res) => {
        setAllHomeworkData(res?.data.filter((hw) => hw.progressStatus !== 'COMPLETED'));
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      });
  };

  const getPracticeProgress = async () => {
    const accessToken = storage.getString('access_token');
    try {
      const progressData = await chapterProgress(
        accessToken,
        categoryId,
        subjectId,
        unitId,
        chapterId,
        gradeId
      );

      if (progressData.data.content[0]) {
        setPracticeId(progressData.data.content[0]?.id);
        setPracticeState(progressData.data.content[0]?.state);
        if (progressData.data.content[0]?.state === 'INPROGRESS') {
          setBtnText('RESUME PRACTICE');
        }
        if (progressData.data.content[0]?.state === 'COMPLETED') {
          setBtnText('RESTART PRACTICE');
        }
        const pst = progressData.data.content[0]?.practiceSubTopics || [];
        const subTopicMap = pst.reduce((acc, cur) => {
          acc[cur.subTopicId] = { completed: cur.completed, passed: cur.passed };
          return acc;
        }, {});

        setPracticeProgress(subTopicMap || {});
        // setSelectedTopicIds(progressData.data.content[0]?.selectedTopicIds || []);
      }
      setLoading(false);
    } catch (error) {
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        setLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching chapters details');
        navigation.goBack();
      }
    }
  };

  const resetTopic = async () => {
    // setLoading(true);
    // const subTopicIdList = topicData
    //   .filter((topic) => topic.id === topicId)[0]
    //   .data.filter((val) => val.id !== topicId)
    //   .map((val) => val.id);
    // const practiceId = progress.id && progress.state === 'INPROGRESS' ? progress.id : 0;
    // const accessToken = await AsyncStorage.getItem('accessToken');
    // try {
    //   const res = await resumeQuestion(accessToken, practiceId, subTopicIdList, 'reset');
    //   navigateToPracticeAssessment(practiceId, [topicId]);
    //   setPracticeTestRefreshBottomSheetVisible(false);
    // } catch (error) {
    //   setLoading(false);
    //   if (error?.response?.status === 401 || error.code === 'invalid_grant') {
    //     navigation.reset({
    //       index: 0,
    //       routes: [{ name: 'Login' }],
    //     });
    //     AsyncStorage.removeItem('accessToken');
    //     setLoading(false);
    //     notifyMessage('Login required');
    //   } else {
    //     notifyMessage(error.response.data.message);
    //   }
    // }
  };

  const handleCheckbox = (_topicId) => {
    const updatedTopics = currentChapterArray[0].topics.map((topic) => {
      // If the current topic's ID matches the provided topicId
      if (topic.topicId === _topicId) {
        // Toggle the isSelected property
        return {
          ...topic,
          isSelected: !topic.isSelected,
        };
      }
      // For other topics, just return them as they are
      return topic;
    });

    setCurrentChapterData([{ ...currentChapterArray[0], topics: updatedTopics }]);
    const ids = Object.values(updatedTopics.filter((t) => t.isSelected)).map(
      (topic) => topic.topicId
    );
    setSelectedTopicIds(ids);
  };

  const handleReset = (topicId) => {
    setGetTopicId(topicId);
    setPracticeTestRefreshBottomSheetVisible(true);
  };

  const handleStartPractice = () => {
    navigation.navigate('ChapterWiseJourneyInstructions', {
      categoryId,
      subjectId,
      unitId,
      chapterId,
      gradeId,
      practiceId,
      selectedTopics: selectedTopicIds,
      practiceProgress,
      duration: currentChapterArray[0]?.estimatedDuration,
      btnText,
      practiceState,
    });
    // const practiceId =
    //   progress.id && progress.state === 'INPROGRESS' ? progress.id : 0;
    // const selectedTopics = topicData
    //   .filter((val) => val.data[0].isSelected)
    //   .map((val) => val.id);
    // navigateToPracticeAssessment(practiceId, selectedTopics);
  };

  const handleFilterChange = (filterType, index) => {
    let isAlreadySelected = false;
    const temp = buttons.map((val) => {
      if (val.id === filterType) {
        isAlreadySelected = val.isActive;
        val.isActive = true;
      } else {
        val.isActive = false;
      }
      return val;
    });

    if (!isAlreadySelected) {
      setButtons([...temp]);
      const buttonWidth = 100; // Adjust this value as needed for your button width
      const scrollX = index * buttonWidth; // Calculate the position to scroll to
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
      }
      setFilterNewData(filterType);
    }
  };

  const setFilterNewData = (filter) => {
    switch (filter) {
      case FILTER.ALL:
        setCurrentChapterData([...allAreaData]);
        break;
      case FILTER.WEAK:
        setCurrentChapterData([...weakAreaData]);
        break;
      case FILTER.STRONG:
        setCurrentChapterData([...strongAreaData]);
        break;
      default:
        setCurrentChapterData([...allAreaData]);
        break;
    }
  };

  // const getFilteredData = (weak) => {
  //   const compData = [];
  //   for (let i = 0; i < topicOriginal.length; i++) {
  //     const filterData = [];
  //     for (let j = 0; j < topicOriginal[i].data.length; j++) {
  //       if (
  //         topicOriginal[i].data[j].id === topicOriginal[i].id ||
  //         topicOriginal[i].data[j].weak === weak
  //       ) {
  //         filterData.push(topicOriginal[i].data[j]);
  //       }
  //     }
  //     if (filterData.length > 1) {
  //       compData.push({ id: topicOriginal[i].id, data: [...filterData] });
  //     }
  //   }
  //   return compData;
  // };

  // const navigateToPracticeAssessment = (practiceId, selectedTopics) => {
  // navigation.navigate('Practice', {
  //   categoryId: selectedGoals[0].categoryId,
  //   examId: selectedGoals[0].exams[0].examId,
  //   subjectId,
  //   unitId,
  //   chapterId,
  //   chapterName,
  //   practiceId,
  //   selectedTopics,
  // });
  // webengage.track('start_practice_clicked', {
  //   chapter_name: chapterName,
  //   course_name: subjectId,
  //   course_url: '',
  //   time: new Date(),
  // });
  // };

  // const [weakData, setWeakData] = useState([]);
  useEffect(() => {
    // Create an array to hold all the topic IDs
    currentChapterArray.forEach((chap) => {
      // Iterate over each topic in the chapter
      // let isWeak = false;
      chap.topics.forEach((topic) => {
        allHomeworkData.forEach((filWeak) => {
          const newTopic = topic.topicId === filWeak?.topicId ? true : false;
          if (newTopic) {
            if (filWeak & filWeak?.isWeak) {
              // setWeakData((prevWeakData) => [...prevWeakData, topic]);
            }
          }
        });
      });
    });

    if (currentChapterArray && currentChapterArray.length > 0) {
      const updatedChapterDetails = {
        ...currentChapterArray[0], // Accessing the first item in topicData array
        topics: currentChapterArray[0].topics.map((topic) => {
          if (typeof topic === 'object' && topic !== null) {
            return {
              ...topic,
              isWeak: false,
              isSelected: true,
            };
          } else {
            return topic; // Return the original topic as it is
          }
        }),
      };

      setCurrentChapterData([updatedChapterDetails]);
      setAllAreaData([updatedChapterDetails]);

      const ids = Object.values(updatedChapterDetails.topics.filter((t) => t.isSelected)).map(
        (topic) => topic.topicId
      );
      setSelectedTopicIds(ids);
      // Update topicData state with the modified chapterDetails
    } else {
      // Handle the case where topicData is not defined or is an empty array
    }
  }, [allHomeworkData]);

  useEffect(() => {
    // Update weakAreaData and strongAreaData whenever allAreaData changes
    const weakTopics = allAreaData.filter((topic) => {
      // Assuming isWeak is a property of each topic object
      return topic.topics.some((topic) => topic.isWeak === true);
    });

    const strongTopics = allAreaData.filter((topic) => {
      // Assuming isWeak is a property of each topic object
      return topic.topics.every((topic) => topic.isWeak === false);
    });

    setWeakAreaData(weakTopics);
    setStrongAreaData(strongTopics);
  }, [allAreaData]);

  return (
    <View style={[Layout.container]}>
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={'#7AF4FC'} />
        </View>
      ) : (
        <View style={{ height: '100%', justifyContent: 'flex-start' }}>
          <View style={[Layout.paddingForFullScreen]}>
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                  <Image
                    style={{
                      width: 7,
                      height: 11,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: '3%' },
                    ]}
                  >
                    {chapterName}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              ref={scrollViewRef}
              style={{ width: isTablet && '65%', alignSelf: isTablet && 'flex-end' }}
            >
              <View
                style={[Layout.row, { marginTop: '2%', marginBottom: '0%', paddingBottom: '1%' }]}
              >
                {buttons.map((button, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[styles.button, button.isActive && styles.activeButton]}
                    onPress={() => handleFilterChange(button.id, index)}
                  >
                    <Text
                      style={[
                        button.isActive ? styles.activeButtonText : styles.buttonText,
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                      ]}
                    >
                      {button.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
          <View
            style={{
              height: isTablet ? '72%' : '85%',
            }}
          >
            <ScrollView
              contentContainerStyle={[
                isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForFullScreen,
                {
                  paddingTop: '%',
                  height: currentChapterArray?.length ? 'auto' : '100%',
                },
              ]}
            >
              {currentChapterArray && currentChapterArray.length ? (
                currentChapterArray.map((chap, i) => (
                  <View
                    key={`chap-id-ccws-${chap.chapterId}-${i}`}
                    style={{
                      marginBottom: 10,
                      width: isTablet ? '60%' : '100%',
                      alignSelf: 'center',
                    }}
                  >
                    {chap.topics.map((topic, idx) => {
                      return (
                        <View key={`topic-id-ccws-${topic.topicId}-${idx}`}>
                          <CurrentChapterWiseStepper
                            index={idx + 1}
                            data={topic}
                            handleCheckbox={handleCheckbox}
                            handleReset={handleReset}
                            filterWeakCheck={allHomeworkData}
                            practiceProgress={practiceProgress}
                          />
                        </View>
                      );
                    })}
                  </View>
                ))
              ) : (
                <Text
                  style={[
                    {
                      color: 'white',
                      marginTop: '60%',
                      textAlign: 'center',
                    },
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  No data available for this filter
                </Text>
              )}
            </ScrollView>
            <View
              style={[
                styles.buttomView,
                {
                  backgroundColor: Colors.bottomTabBackgroundColor,
                  width: isTablet ? '60%' : '100%',
                  alignSelf: 'center',
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Estimated test time: {currentChapterArray[0]?.estimatedDuration} mins
              </Text>
              <TouchableOpacity onPress={handleStartPractice}>
                <PrimaryGradient
                  styleProp={[
                    styles.enrollBtn,
                    Layout.alignItemsCenter,
                    Layout.justifyContentCenter,
                  ]}
                >
                  <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>{btnText}</Text>
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
      <PracticeTestRefreshBottomSheet
        setPracticeTestRefreshBottomSheetVisible={setPracticeTestRefreshBottomSheetVisible}
        practiceTestRefreshBottomSheetVisible={practiceTestRefreshBottomSheetVisible}
        getTopicId={getTopicId}
        resetTopic={resetTopic}
      />
    </View>
  );
};

export default CurrentChapters;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    marginLeft: 0,
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  activeButtonText: {
    color: Colors.buttonBorderColor,
  },
  divider: {
    height: 1,
    backgroundColor: '#0B0B18',
  },
  buttomView: {
    height: 110,
    borderTopWidth: 1,
    padding: '4%',
    bottom: 0,
    position: 'absolute',
  },
  enrollBtn: {
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
