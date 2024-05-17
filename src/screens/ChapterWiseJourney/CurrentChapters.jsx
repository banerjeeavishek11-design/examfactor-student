import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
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
  const [selectedTopics, setSelectedTopics] = useState([]);

  //here all the topics are set, need to change this after checkBox implementation
  useEffect(() => {
    if (
      chaperDetails &&
      typeof chaperDetails.topics === 'object' &&
      chaperDetails.topics !== null
    ) {
      const ids = Object.values(chaperDetails.topics).map((topic) => topic.topicId);
      setSelectedTopics(ids);
    }
  }, [chaperDetails]);

  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);

  const [currentChapterData, setCurrentChapterData] = useState([chaperDetails]);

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
    console.log('_studentIdDetails', _studentIdDetails);
    const {
      categoryId: _categoryId,
      gradeId: _gradeId,
      partnerSectionId: _sectionId,
    } = _studentIdDetails ? JSON.parse(_studentIdDetails) : {};
    setCategoryId(_categoryId);
    setGradeID(_gradeId);
    setSectionId(_sectionId);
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

  const [filterWeakCheck, setFilterWeakCheck] = useState([]);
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
        setFilterWeakCheck(res?.data);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      });
  };

  useEffect(() => {
    getTopicsList().catch(notifyMessage);
  }, []);

  const getTopicsList = async () => {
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
        setSelectedTopics(progressData.data.content[0]?.selectedTopicIds || []);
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

  // const loadTopicsList = (chap, insights) => {
  // let time = 0;
  // chap.topics.sort((a, b) => a.displaySeq - b.displaySeq);
  // const temp = chap.topics.map((topic) => {
  //   time += topic.topicDuration;
  //   const subTemp = topic.subTopics.map((subTopic, i) => {
  //     const insightTopic = insights.find(
  //       (insight) => insight.subTopicId === subTopic.subTopicId
  //     );
  //     const weak = insightTopic ? insightTopic.weak : true;
  //     return {
  //       name: subTopic.displayNames[0].name,
  //       id: subTopic.subTopicId,
  //       topicId: '',
  //       completedStatus: false,
  //       displaySeq: subTopic.displaySeq,
  //       weak,
  //       // weak:
  //       //   i === Math.floor(Math.random() * (5 - 1 + 1)) + 1 ? false : true,
  //     };
  //   });
  //   subTemp.sort((a, b) => a.displaySeq - b.displaySeq);
  //   const val = {
  //     name: topic.displayNames[0].name,
  //     id: topic.topicId,
  //     topicId: topic.topicId,
  //     completedStatus: false,
  //     displaySeq: topic.displaySeq,
  //     isSelected: false,
  //   };
  //   return { id: val.id, data: [val, ...subTemp] };
  // });
  // setDuration(time);
  // setTopicData(temp);
  // setTopicOriginal(temp);
  // };

  // const updateBtnText = () => {
  // if (progress.state === 'INPROGRESS') setBtnText('RESUME PRACTICE');
  // };

  // const updateTopicsProgress = () => {
  // const temp = [...topicData];
  // const modTemp = temp.map((val) => {
  //   for (let i = 0; i < progress.practiceSubTopics.length; i++) {
  //     for (let j = 0; j < val.data.length; j++) {
  //       const prog = progress.practiceSubTopics[i];
  //       if (val.data[j].id === prog.topicId && prog.completed) {
  //         val.data[j].completedStatus = true;
  //       }
  //       if (val.data[j].id === prog.subTopicId && prog.completed) {
  //         val.data[j].completedStatus = true;
  //       }
  //     }
  //   }
  //   return val;
  // });
  // modTemp.sort((a, b) => a.id.localeCompare(b.id));
  // setTopicData(modTemp);
  // setTopicOriginal(modTemp);
  // };

  const handleCheckbox = (topicId) => {
    const updatedTopics = currentChapterData[0].topics.map((topic) => {
      // If the current topic's ID matches the provided topicId
      if (topic.topicId === topicId) {
        // Toggle the isSelected property
        return {
          ...topic,
          isSelected: !topic.isSelected,
        };
      }
      // For other topics, just return them as they are
      return topic;
    });

    setCurrentChapterData([{ ...currentChapterData[0], topics: updatedTopics }]);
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
      selectedTopics,
      practiceProgress,
      duration: currentChapterData[0]?.estimatedDuration,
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
    // const topicIds = [];

    currentChapterData.forEach((chap) => {
      // Iterate over each topic in the chapter
      // let isWeak = false;
      chap.topics.forEach((topic) => {
        filterWeakCheck.forEach((filWeak) => {
          const newTopic = topic.topicId === filWeak?.topicId ? true : false;
          if (newTopic) {
            if (filWeak & filWeak?.isWeak) {
              // setWeakData((prevWeakData) => [...prevWeakData, topic]);
            }
          }
        });
      });
    });

    if (currentChapterData && currentChapterData.length > 0) {
      const updatedChapterDetails = {
        ...currentChapterData[0], // Accessing the first item in topicData array
        topics: currentChapterData[0].topics.map((topic) => {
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
      // Update topicData state with the modified chapterDetails
    } else {
      // Handle the case where topicData is not defined or is an empty array
    }
  }, [filterWeakCheck]);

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
              height: '85%',
            }}
          >
            <ScrollView
              contentContainerStyle={[
                Layout.paddingForFullScreen,
                {
                  paddingTop: '%',
                  height: currentChapterData?.length ? 'auto' : '100%',
                },
              ]}
            >
              {currentChapterData && currentChapterData.length ? (
                currentChapterData.map((chap, i) => (
                  <View key={`chap-id-ccws-${chap.chapterId}-${i}`} style={{ marginBottom: 10 }}>
                    {chap.topics.map((topic, idx) => {
                      return (
                        <View key={`topic-id-ccws-${topic.topicId}-${idx}`}>
                          <CurrentChapterWiseStepper
                            index={idx + 1}
                            data={topic}
                            handleCheckbox={handleCheckbox}
                            handleReset={handleReset}
                            filterWeakCheck={filterWeakCheck}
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
                Estimated test time: {currentChapterData[0]?.estimatedDuration} mins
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
