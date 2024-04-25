/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect, useRef } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Searchbar } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { MakepaymentBottomSheet } from '../../components';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import Cross from 'react-native-vector-icons/AntDesign';
import WebEngage from 'react-native-webengage';

// import subjectList from '../../data/subjectList';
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

const storage = new MMKV();
var webengage = new WebEngage();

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
  const routeParams = useRoute().params;

  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);
  const getCoinFromRedux = useSelector((state) => state.coinStore.coinContainer);
  const scrollViewRef = useRef(null);
  let lockedIndex = 1;
  const [selectedSubject, setSelectedSubject] = useState();
  const [subjectList, setSubjectList] = useState([]);

  const [storeInitialChapterData, setStoreInitialChapterData] = useState([]);
  const [homeWorkFilteredData, setFilteredData] = useState([]);
  const [actualFilterData, setActualFilterData] = useState([]);
  const [showFilter, setShowFilter] = useState();

  const dispatch = useDispatch();

  useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const subjectDetails = showDetails ? JSON.parse(showDetails) : null;
    // setSubjectList(subjectDetails);
    // const showSubjectList = storage.getString('studentSubList');
    // const subjectListDetails = showSubjectList ? JSON.parse(showSubjectList) : null;
    console.log('subjectListDetails', subjectDetails);
    setSubjectList(subjectDetails?.subjectList);
    setSelectedSubject(subjectDetails?.subjectList[0]?.name);
    getChapter(subjectDetails?.subjectList[0]?.subjectId);
  }, []);

  //filtering the data by subject Id
  useEffect(() => {
    console.log('storeInitialChapterData', storeInitialChapterData);
    console.log('filteredData', homeWorkFilteredData);
    // const actualFilterData = [];
    const storeChapterIdFilterDataToDo = [];
    const storeChapterIdFilterDataCompleted = [];
    storeInitialChapterData.forEach((masterItem) => {
      // console.log('filterItem', filterItem);
      const newTopicListForTodo = [];
      const newTopicListForCompleted = [];
      homeWorkFilteredData.forEach((hwItem) => {
        if (masterItem.chapterId === hwItem.chapterId) {
          // console.log("item.topics", item.topics, item.chapterId)
          // console.log("filterItem", filterItem)
          const newTopic = masterItem.topics.find((topic) => topic.topicId === hwItem.topicId);
          if (hwItem?.progressStatus === 'COMPLETED') {
            newTopicListForCompleted.push(newTopic);
          } else {
            newTopicListForTodo.push(newTopic);
          }
        }
      });
      if (newTopicListForTodo.length > 0) {
        const newItemChap = { ...masterItem };
        newItemChap.topics = newTopicListForTodo;
        storeChapterIdFilterDataToDo.push(newItemChap);
      }

      if (newTopicListForCompleted.length > 0) {
        const newItemChap = { ...masterItem };
        newItemChap.topics = newTopicListForCompleted;
        storeChapterIdFilterDataCompleted.push(newItemChap);
      }
    });

    dispatch(setChapterDetails(storeChapterIdFilterDataToDo));
    dispatch(setChapterCompletedDetails(storeChapterIdFilterDataCompleted));
    dispatch(setFilterHomeWork(homeWorkFilteredData));
    console.log('storeChapterIdFilterData', storeChapterIdFilterDataCompleted);
    setActualFilterData(storeChapterIdFilterDataToDo);
  }, [homeWorkFilteredData]);

  // console.log('mainChapListtt',mainChapList);
  // console.log('chapterListttt',chapterList);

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
      // eslint-disable-next-line no-undef
      void getChapterList().catch();
    }
  }, [selectedSubject]);

  //get chapter by subject
  const getChapter = (subjectId) => {
    const accessToken = storage.getString('access_token');
    setLoading(true);
    getChapterDetails(accessToken, subjectId)
      .then((res) => {
        console.log('res chapter', res.data.chapters);
        setStoreInitialChapterData(res.data.chapters);
        // dispatch(setChapterDetails(res.data.chapters));
        getHomeWorkDetails(subjectId);
        setLoading(false);
        // storage.set('chapterDetails', JSON.stringify(res.data.chapters));
        // getHomeWorkDetails(subjectId);
      })
      .catch((error) => {
        // console.log('error', error);
        notifyMessage('Something Went Wrong', error);
      });
  };

  //get homeWork
  const getHomeWorkDetails = (subjectId) => {
    const params = {
      subjectId: subjectId,
      // status: status,
      // chapterId: chapterId,
      // topicId: topicId,
    };
    const accessToken = storage.getString('access_token');
    getHomeWork(accessToken, params)
      .then((res) => {
        console.log('get homework res', res.data);
        setFilteredData(res.data);
        // dispatch(setChapterDetails(res.data.chapters));
        // storage.set('chapterDetails', JSON.stringify(res.data.chapters));
      })
      .catch((error) => {
        console.log(' get homework error', error);
        notifyMessage('Something Went Wrong', error);
      });
  };

  useEffect(() => {
    // console.log('chap list', chapterList);
  }, [chapterList]);
  useEffect(() => {
    console.log('locked chap list', lockedChapList);
  }, [lockedChapList]);

  const getProductsList = async () => {
    // setLoading(true);
    // const accessToken = await AsyncStorage.getItem("accessToken");
    // try {
    //   const res = await getMyPurchasedProducts(accessToken);
    //   console.log("product data", res.data);
    //   res.data.forEach((ele) => {
    //     if (ele.prop)
    //       ele.prop.product.serviceMapping.forEach((val) => {
    //         if (val.type === "PRACTICE") {
    //           setLocked(false);
    //         }
    //       });
    //   });
    //   manageSelectedSubject();
    // } catch (error) {
    //   console.log("product list error", error);
    //   if (error?.response?.status === 401 || error.code === "invalid_grant") {
    //     navigation.reset({
    //       index: 0,
    //       routes: [{ name: "Login" }],
    //     });
    //     AsyncStorage.removeItem("accessToken");
    //     setLoading(false);
    //     notifyMessage("Login required");
    //   } else {
    //     notifyMessage("Something went wrong while fetching chapters");
    //     navigation.goBack();
    //   }
    // }
  };

  const getChapterList = async () => {
    // setLoading(true);
    // const accessToken = await AsyncStorage.getItem("accessToken");
    // try {
    //   const chapterData = await chaptersList(
    //     accessToken,
    //     selectedSubject.subjectId
    //   );
    //   chapterData.data.chapters.sort((a, b) => a.displaySeq - b.displaySeq);
    //   console.log("locked", locked);
    //   if (locked) {
    //     setChapterList([chapterData.data.chapters[0]]);
    //     setMainChapList([chapterData.data.chapters[0]]);
    //     const slicedAr = chapterData.data.chapters.slice(1);
    //     setMainLockedChapList(slicedAr);
    //     setLockedChapList(slicedAr);
    //   } else {
    //     setChapterList(chapterData.data.chapters);
    //     setMainChapList(chapterData.data.chapters);
    //   }
    //   setLoading(false);
    // } catch (error) {
    //   console.log("chapter list error", error);
    //   if (error?.response?.status === 401 || error.code === "invalid_grant") {
    //     navigation.reset({
    //       index: 0,
    //       routes: [{ name: "Login" }],
    //     });
    //     AsyncStorage.removeItem("accessToken");
    //     setLoading(false);
    //     notifyMessage("Login required");
    //   } else {
    //     notifyMessage("Something went wrong while fetching chapters");
    //     navigation.goBack();
    //   }
    // }
  };

  const manageSelectedSubject = () => {
    if (routeParams?.subjectCode) {
      const subject = selectedGoals[0].exams[0].subjects.filter(
        (val) => val.subjectId === routeParams.subjectCode
      )[0];
      setSelectedSubject(subject);
    } else {
      setSelectedSubject(selectedGoals[0].exams[0].subjects[0]);
    }
  };

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  const handleButtonPress = (subject, index) => {
    console.log('subject', subject);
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

  //call this method to show the payment bottom sheet
  const showPaymentModal = () => {
    setmakePaymentBottomSheetVisible(true);
  };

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
            {subjectList.map((subject) => (
              <TouchableOpacity
                key={subject.subjectId}
                style={[
                  styles.button,
                  {
                    borderColor:
                      selectedSubject === subject?.name ? Colors.buttonBorderColor : null,
                    borderWidth: selectedSubject === subject?.name ? 1 : 0,
                  },
                ]}
                onPress={() => {
                  getChapter(subject?.subjectId);
                  setSelectedSubject(subject?.name);
                }}
              >
                <Text
                  style={[
                    selectedSubject === subject?.name
                      ? { color: Colors.buttonBorderColor }
                      : styles.buttonText,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  {subject?.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <View
          style={{
            marginTop: '4%',
            paddingBottom: '4%',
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
                    borderBottomWidth: 4,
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
                    borderBottomWidth: 4,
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
    marginTop: '50%',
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
