/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet, Text, View, Image, Pressable, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect, useRef } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Searchbar } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import Cross from 'react-native-vector-icons/AntDesign';
import WebEngage from 'react-native-webengage';

import todo from '../../data/todo';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ToDoTab from '../../navigators/TabNavigator/ToDoTab';
import CompletedTab from '../../navigators/TabNavigator/CompletedTab';
import { MMKV } from 'react-native-mmkv';
import { getChapterDetails } from '../../services/getChapterService';
import { notifyMessage } from '../../utils/error-toast-API';
import { setChapterDetails } from '../../store/chapterDetails';
import { getHomeWork } from '../../services/homeWorkService';
import { setFilterHomeWork } from '../../store/filterHomeWork';
import { setChapterCompletedDetails } from '../../store/chapterDetailsComplete';
import { setLoader } from '../../store/loader';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();
var webengage = new WebEngage();
const isTablet = Dimensions.get('window').width >= 600;
const Tab = createMaterialTopTabNavigator();
const S = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'black',
    alignItems: 'center',
    marginTop: '5%',
    width: '100%',
  },
});

const ChapterWisePreparation = (props) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] = useState(false);
  const [mainChapList, setMainChapList] = useState([]);
  const [chapterList, setChapterList] = useState(todo);
  const [mainLockedChapList, setMainLockedChapList] = useState([]);
  const [lockedChapList, setLockedChapList] = useState([]);
  const [locked, setLocked] = useState(true);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const params = useRoute().params;
  const subjectCodeFromParam = params?.subjectItem;

  const scrollViewRef = useRef(null);
  let lockedIndex = 1;
  const [selectedSubject, setSelectedSubject] = useState();
  const [gradeId, setGradeId] = useState();
  const [sectionId, setSectionId] = useState();
  const [subjectList, setSubjectList] = useState([]);

  const [storeInitialChapterData, setStoreInitialChapterData] = useState([]);
  const [homeWorkFilteredData, setFilteredData] = useState([]);
  const [actualFilterData, setActualFilterData] = useState([]);
  const [showFilter, setShowFilter] = useState();

  const dispatch = useDispatch();

  useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const subjectDetails = showDetails ? JSON.parse(showDetails) : null;
    setSubjectList(subjectDetails?.subjectList);
    const selectedSub = subjectCodeFromParam
      ? subjectDetails?.subjectList.find((s) => s.subjectId === subjectCodeFromParam.subjectCode)
      : subjectDetails?.subjectList[0];
    setSelectedSubject(selectedSub);
    setGradeId(subjectDetails?.gradeId);
    setSectionId(subjectDetails?.partnerSectionId);
    getChapter(selectedSub?.subjectId, subjectDetails?.gradeId, subjectDetails?.partnerSectionId);
  }, []);

  //filtering the data by subject Id
  useEffect(() => {
    const storeChapterIdFilterDataToDo = [];
    const storeChapterIdFilterDataCompleted = [];
    storeInitialChapterData.forEach((masterItem) => {
      const newTopicListForTodo = [];
      const newTopicListForCompleted = [];
      homeWorkFilteredData.forEach((hwItem) => {
        if (masterItem.chapterId === hwItem.chapterId && hwItem.topicId) {
          const newTopic = masterItem.topics.find((topic) => topic.topicId === hwItem.topicId);
          if (hwItem?.progressStatus === 'COMPLETED') {
            newTopicListForCompleted.push(newTopic);
          } else {
            newTopicListForTodo.push(newTopic);
          }
        }
      });
      if (newTopicListForTodo.length > 0) {
        newTopicListForTodo.sort((a, b) => a.displaySeq - b.displaySeq);
        const newItemChap = { ...masterItem };
        newItemChap.topics = newTopicListForTodo;
        storeChapterIdFilterDataToDo.push(newItemChap);
      }

      if (newTopicListForCompleted.length > 0) {
        newTopicListForCompleted.sort((a, b) => a.displaySeq - b.displaySeq);
        const newItemChap = { ...masterItem };
        newItemChap.topics = newTopicListForCompleted;
        storeChapterIdFilterDataCompleted.push(newItemChap);
      }
    });

    storeChapterIdFilterDataToDo.sort((a, b) => a.displaySeq - b.displaySeq);
    storeChapterIdFilterDataCompleted.sort((a, b) => a.displaySeq - b.displaySeq);
    dispatch(setChapterDetails(storeChapterIdFilterDataToDo));
    dispatch(setChapterCompletedDetails(storeChapterIdFilterDataCompleted));
    dispatch(setFilterHomeWork(homeWorkFilteredData));
    setActualFilterData(storeChapterIdFilterDataToDo);
  }, [homeWorkFilteredData]);

  // useEffect(() => {
  //   getProductsList();
  //   const tabPath = `/post-login/ChapterWisePreparation`;
  //   userActivity(tabPath);
  // }, []);

  useEffect(() => {
    if (selectedSubject?.subjectId) {
      setChapterList([]);
      setMainChapList([]);
      setMainLockedChapList([]);
      setLockedChapList([]);
      dispatch(setChapterDetails([]));
      dispatch(setChapterCompletedDetails([]));
      dispatch(setFilterHomeWork([]));
      setActualFilterData([]);
      getChapter(selectedSubject?.subjectId, gradeId, sectionId);
    }
  }, [selectedSubject]);

  //get chapter by subject
  const getChapter = (_subjectId, _gradeId, _sectionId) => {
    const accessToken = storage.getString('access_token');
    dispatch(setLoader(true));
    setLoading(true);
    getChapterDetails(accessToken, _subjectId)
      .then((res) => {
        setStoreInitialChapterData(res.data?.chapters || []);
        // dispatch(setChapterDetails(res.data.chapters));
        getHomeWorkDetails(_subjectId, _gradeId, _sectionId);
        setLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        dispatch(setLoader(false));
      });
  };

  //get homeWork
  const getHomeWorkDetails = (_subjectId, _gradeId, _sectionId) => {
    const params = {
      subjectId: _subjectId,
      sectionId: _sectionId,
      gradeId: _gradeId,
    };
    const accessToken = storage.getString('access_token');
    getHomeWork(accessToken, params)
      .then((res) => {
        setFilteredData(res.data);
        dispatch(setLoader(false));
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        dispatch(setLoader(false));
      });
  };

  /* const manageSelectedSubject = () => {
    if (routeParams?.subjectCode) {
      const subject = selectedGoals[0].exams[0].subjects.filter(
        (val) => val.subjectId === routeParams.subjectCode
      )[0];
      setSelectedSubject(subject);
    } else {
      setSelectedSubject(selectedGoals[0].exams[0].subjects[0]);
    }
  }; */

  const handleButtonPress = (subject, index) => {
    webengage.track('course_selected', {
      course_name: subject.subjectId,
      course_url: '',
    });
    setSelectedSubject(subject);
    const buttonWidth = 100; // Adjust this value as needed for your button width
    const scrollX = index * buttonWidth; // Calculate the position to scroll to
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const onSearchChapters = (search) => {
    setSearchText(search);
    const searchItem = todo.filter((val) =>
      val.chapter.toLowerCase().includes(search.toLowerCase())
    );
    const searchItemLocked = todo.filter((val) =>
      val.chapter.toLowerCase().includes(search.toLowerCase())
    );
    setChapterList(searchItem);
    // setLockedChapList(searchItemLocked);
  };

  // const onSearchChapters = (search) => {
  //   setSearchText(search);
  //   const searchItem = mainChapList.filter((val) =>
  //     val.chapterDesc.toLowerCase().includes(search.toLowerCase())
  //   );
  //   const searchItemLocked = mainLockedChapList.filter((val) =>
  //     val.chapterDesc.toLowerCase().includes(search.toLowerCase())
  //   );
  //   setChapterList(searchItem);
  //   setLockedChapList(searchItemLocked);
  // };

  // const handleChapterSelect = (chapter, chapterName) => {
  //   navigation.navigate("CurrentChapters", {
  //     subjectId: chapter.subjectId,
  //     unitId: chapter.unitId,
  //     chapterId: chapter.chapterId,
  //     chapterName,
  //   });
  //   webengage.track("assessment_initiated", {
  //     chapter_name: chapterName,
  //     course_name: chapter.subjectId,
  //     course_url: "",
  //     time: new Date(),
  //   });

  const openToast = () => {
    Toast.show({
      type: 'error',
      text2: 'Something went wrong while fetching product details',
      position: 'bottom',
    });
  };

  return (
    <View>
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
                Chapter-wise Preparation
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        {/* this is for testing the payment functionality in practice */}
        {/* <TouchableOpacity onPress={openToast}>
          <Text style={{ color: "white" }}>Open Payment</Text>
        </TouchableOpacity> */}
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View
            style={{
              paddingBottom: '2%',
              marginTop: 10,
              marginBottom: 5,
              flexDirection: 'row',
            }}
          >
            {subjectList.map((subject, sli) => {
              const isSelected =
                subject.subjectId === selectedSubject?.subjectCode?.subjectCode ||
                subject.subjectId === selectedSubject?.subjectId;
              return (
                <TouchableOpacity
                  key={subject.subjectId}
                  style={[
                    styles.button,
                    {
                      borderColor: isSelected ? Colors.buttonBorderColor : null,
                      borderWidth: isSelected ? 1 : 0,
                    },
                  ]}
                  onPress={() => {
                    handleButtonPress(subject, sli);
                  }}
                >
                  <Text
                    style={[
                      selectedSubject?.subjectCode?.subjectCode === subject?.subjectId ||
                      subject.subjectId === selectedSubject?.subjectId
                        ? { color: Colors.buttonBorderColor }
                        : styles.buttonText,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {subject?.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
        <View
          style={{
            marginTop: '4%',
            paddingBottom: isTablet ? moderateScale(2) : '4%',
          }}
        >
          <Searchbar
            placeholder="Search Chapters"
            placeholderTextColor="rgba(275, 275, 275, 0.5)"
            iconColor="rgba(275, 275, 275, 0.5)"
            inputStyle={[Fonts.fontSizeTiny, { color: Colors.white }]}
            onChangeText={onSearchChapters}
            style={{
              backgroundColor: '#09070E',
              borderColor: 'rgba(275, 275, 275, 0.5)',
              borderWidth: 1,
              borderRadius: 8,
              fontSize: 20,
            }}
            clearButtonMode="while-editing"
            clearIcon={() => (searchText ? <Cross name="close" color={'gray'} size={20} /> : <></>)}
            selectionColor={Colors.buttonTextColor}
          />

          {/* TopTabNavigatorCode */}
          <View
            style={{
              alignItems: 'center',
            }}
          >
            <View style={[S.container]}>
              <Pressable
                style={[
                  Layout.justifyContentCenter,
                  Layout.alignItemsCenter,
                  { width: '50%' },
                  props.state.index !== 0 && {
                    borderBottomWidth: 3,
                    borderBottomColor: Colors.CardBackgroundColor,
                  },
                ]}
                onPress={() => {
                  props.navigation.jumpTo('TodoTab');
                }}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.textCenter,
                    {
                      fontWeight: props.state.index === 0 ? '700' : '500',
                      color: props.state.index === 0 ? Colors.buttonBorderColor : Colors.white,
                      lineHeight: 18,
                      borderBottomWidth: props.state.index === 0 ? 2 : 0,
                      borderBottomColor: Colors.buttonBorderColor,
                      width: '100%',
                      paddingBottom: 5,
                    },
                  ]}
                >
                  ToDo
                </Text>
              </Pressable>
              <Pressable
                style={[
                  Layout.justifyContentCenter,
                  Layout.alignItemsCenter,
                  { width: '50%' },
                  props.state.index !== 1 && {
                    borderBottomWidth: 3,
                    borderBottomColor: Colors.CardBackgroundColor,
                  },
                ]}
                onPress={() => {
                  props.navigation.jumpTo('CompletedTab');
                }}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.textCenter,
                    {
                      fontWeight: props.state.index === 1 ? '700' : '500',
                      color: props.state.index === 1 ? Colors.buttonBorderColor : Colors.white,
                      lineHeight: 18,
                      borderBottomWidth: props.state.index === 1 ? 2 : 0,
                      borderBottomColor: Colors.buttonBorderColor,
                      width: '100%',
                      paddingBottom: 5,
                    },
                  ]}
                >
                  Completed
                </Text>
              </Pressable>
            </View>
          </View>
          {/* TopTabNavigatorCode */}
        </View>
      </View>
    </View>
  );
};

const ActivateTopTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <ChapterWisePreparation {...props} />}
    >
      <Tab.Screen name="TodoTab" component={ToDoTab} />
      <Tab.Screen name="CompletedTab" component={CompletedTab} />
      {/* <Tab.Screen name="ClassWorkTab" component={ClassWorkTab} /> */}
    </Tab.Navigator>
  );
};

export default ActivateTopTabNavigator;

const styles = StyleSheet.create({
  loader: {
    Top: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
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
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  divider: {
    height: 1,
    backgroundColor: '#0B0B18',
  },
});
