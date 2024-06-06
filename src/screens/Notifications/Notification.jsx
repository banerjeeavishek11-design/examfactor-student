import { StyleSheet, Text, View, Image, Pressable, Dimensions, BackHandler } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import NotificationToDoTab from '../../navigators/TabNavigator/NotificationToDoTab';
import NotificationCompletedTab from '../../navigators/TabNavigator/NotificationCompletedTab';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MMKV } from 'react-native-mmkv';
import { notifyMessage } from '../../utils/error-toast-API';
import { getHomeWork } from '../../services/homeWorkService';
import { useDispatch } from 'react-redux';
import { setLoader } from '../../store/loader';
import { getChapterDetails } from '../../services/getChapterService';
import { setNotiChapterDetailsToDo, loadingNotiTodo } from '../../store/notiChapterDetailsToDo';
import {
  setNotiChapterDetailsCompleted,
  loadingNotiCompleted,
} from '../../store/notiChapterDetailsCompleted';
import { setNotiHomeWorkData } from '../../store/notiHomeworkData';
import { getClassWork } from '../../services/getClassWorkService';
import { getNotificationApi } from '../../services/notificationService';

const Tab = createMaterialTopTabNavigator();
const storage = new MMKV();

const Notification = (props) => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  // const [loading, setLoading] = useState(false);
  // const [searchText, setSearchText] = useState('');

  const [selectedSubject, setSelectedSubject] = useState();
  // const scrollViewRef = useRef(null);

  const [selectedTab, setSelectedTab] = useState('Home Work');
  const [subjectList, setSubjectList] = useState([]);
  const dispatch = useDispatch();

  const [storeInitialChapterData, setStoreInitialChapterData] = useState([]);
  const [homeWorkFilteredData, setFilteredData] = useState([]);
  const [gradeId, setGradeId] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [subjectIdIni, setSubjectIdIni] = useState('');

  const isTablet = Dimensions.get('window').width >= 600;

  //notification
  const getNotification = () => {
    const accessToken = storage.getString('access_token');
    getNotificationApi(accessToken)
      .then((res) => {
        navigation.goBack();
        return true;
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      });
  };

  // const backAction = () => {
  //   // Perform the desired action here (e.g., API call)
  //   ToastAndroid.show('Back', ToastAndroid.LONG);
  //   navigation.goBack();
  //   return true;
  // };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      getNotification();
      return true; // Prevent default back action
    });

    return () => backHandler.remove();
  }, []);

  // useEffect(() => {
  //   if (selectedSubject?.subjectId)
  //  }, [selectedSubject]);

  useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const subjectDetails = showDetails ? JSON.parse(showDetails) : null;
    // setSubjectList([
    //   { displaySeq: '0', active: true, name: 'All', subjectId: '' },
    //   ...(subjectDetails && subjectDetails.subjectList ? subjectDetails.subjectList : []),
    // ]);
    setSubjectList(subjectDetails.subjectList);
    setSelectedSubject(subjectDetails?.subjectList[0]?.name);
    getChapter(subjectDetails?.subjectList[0]?.subjectId);
    setSubjectIdIni(subjectDetails?.subjectList[0]?.subjectId);
    // getClassWorkDetails(subjectDetails?.subjectList[0]?.subjectId);

    setGradeId(subjectDetails?.gradeId);
    setSectionId(subjectDetails?.partnerSectionId);
    // getNotification();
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

    dispatch(setNotiChapterDetailsToDo(storeChapterIdFilterDataToDo));
    dispatch(setNotiHomeWorkData(homeWorkFilteredData));
    // setActualFilterData(storeChapterIdFilterDataToDo);
  }, [homeWorkFilteredData, storeInitialChapterData]);

  //get chapter by subject
  const getChapter = (subjectId) => {
    const accessToken = storage.getString('access_token');
    dispatch(setLoader(true));
    getChapterDetails(accessToken, subjectId)
      .then((res) => {
        getHomeWorkDetails(subjectId);
        setStoreInitialChapterData(res.data.chapters);
        // dispatch(setChapterDetails(res.data.chapters));
        dispatch(setLoader(false));
        // storage.set('chapterDetails', JSON.stringify(res.data.chapters));
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        dispatch(setLoader(false));
      });
  };

  //get chapter for all
  const getChapterAll = () => {
    const accessToken = storage.getString('access_token');
    dispatch(setLoader(true));
    getChapterDetails(accessToken)
      .then((res) => {
        getHomeWorkDetailsAll();
        setStoreInitialChapterData(res.data.chapters);
        // dispatch(setChapterDetails(res.data.chapters));
        dispatch(setLoader(false));
        // storage.set('chapterDetails', JSON.stringify(res.data.chapters));
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        dispatch(setLoader(false));
      });
  };

  //get homeWork for subject
  const getHomeWorkDetails = (subjectId) => {
    const params = {
      subjectId: subjectId,
      notification: true,
      status: 'INPROGRESS',
      gradeId: gradeId,
      sectionId: sectionId,
    };
    const accessToken = storage.getString('access_token');
    dispatch(loadingNotiTodo(true));
    getHomeWork(accessToken, params)
      .then((res) => {
        setFilteredData(res.data);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      })
      .finally(() => {
        dispatch(loadingNotiTodo(false));
      });
  };

  //get homeWork for all
  const getHomeWorkDetailsAll = () => {
    const params = {
      // subjectId: subjectId,
      notification: true,
      status: 'INPROGRESS',
    };
    const accessToken = storage.getString('access_token');
    dispatch(loadingNotiTodo(true));
    getHomeWork(accessToken, params)
      .then((res) => {
        setFilteredData(res.data);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      })
      .finally(() => {
        dispatch(loadingNotiTodo(false));
      });
  };

  const getClassWorkDetails = (subjectId) => {
    const params = {
      subjectId: subjectId,
      notification: true,
      status: 'INPROGRESS',
      gradeId: gradeId,
      sectionId: sectionId,
    };
    dispatch(loadingNotiCompleted(true));
    getClassWork(params)
      .then((res) => {
        dispatch(setNotiChapterDetailsCompleted(res.data));
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
      })
      .finally(() => {
        dispatch(loadingNotiCompleted(false));
      });
  };

  return (
    <View>
      <View style={[isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForFullScreen]}>
        <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
          <TouchableOpacity onPress={getNotification}>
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
                Notifications
              </Text>
            </View>
          </TouchableOpacity>

          <Image
            style={{
              width: 20,
              height: 20,
              top: -1,
              tintColor: Colors.streakTextColor,
            }}
            source={Images.header.calender}
            resizeMode={'contain'}
          />
        </View>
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
                    borderColor: selectedSubject === subject.name ? Colors.buttonBorderColor : null,
                    borderWidth: selectedSubject === subject.name ? 1 : 0,
                  },
                ]}
                onPress={() => {
                  setSelectedSubject(subject?.name);
                  if (subject?.subjectId === 'All') {
                    getChapterAll();
                  } else {
                    getChapter(subject?.subjectId);
                  }
                  getClassWorkDetails(subject?.subjectId);
                }}
              >
                <Text
                  style={[
                    selectedSubject === subject.name
                      ? { color: Colors.buttonBorderColor }
                      : styles.buttonText,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  {subject.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View
          style={{
            marginTop: isTablet ? '2%' : '4%',
            paddingBottom: isTablet ? 0 : '4%',
          }}
        >
          {/* <Text style={{ color: "white", fontSize: 20, textAlign: "center" }}>
            Here Home Work and Class Work Tab
          </Text> */}
          <View style={[Layout.rowCenter, { alignSelf: 'center' }]}>
            <Pressable
              style={{
                backgroundColor: selectedTab == 'Home Work' ? Colors.textGray400 : null,
                borderColor: Colors.textGray400,
                borderWidth: 1,
                padding: 7,
              }}
              onPress={() => {
                setSelectedTab('Home Work');
                props.navigation.jumpTo('NotificationToDoTab');
              }}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  {
                    color: selectedTab == 'Home Work' ? Colors.toptabbuttontextColor : Colors.white,
                  },
                ]}
              >
                Home Work
              </Text>
            </Pressable>
            <Pressable
              style={{
                backgroundColor: selectedTab == 'Class Work' ? Colors.textGray400 : null,
                borderColor: Colors.textGray400,
                borderWidth: 1,
                padding: 7,
              }}
              onPress={() => {
                setSelectedTab('Class Work');
                getClassWorkDetails(subjectIdIni);
                props.navigation.jumpTo('NotificationCompletedTab');
              }}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  {
                    color:
                      selectedTab == 'Class Work' ? Colors.toptabbuttontextColor : Colors.white,
                  },
                ]}
              >
                Class Work
              </Text>
            </Pressable>
          </View>
        </View>

        {/* TopTabNavigatorCode */}
        {/* <View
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
                props.navigation.jumpTo('NotificationToDoTab');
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
                props.navigation.jumpTo('NotificationCompletedTab');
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
        </View> */}
        {/* TopTabNavigatorCode */}
      </View>
    </View>
  );
};

const NotificationTopTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <Notification {...props} />}
    >
      <Tab.Screen name="NotificationToDoTab" component={NotificationToDoTab} />
      <Tab.Screen name="NotificationCompletedTab" component={NotificationCompletedTab} />
    </Tab.Navigator>
  );
};

export default NotificationTopTabNavigator;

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
