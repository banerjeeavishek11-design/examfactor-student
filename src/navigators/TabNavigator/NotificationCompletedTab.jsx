import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';
import { notifyMessage } from '../../utils/error-toast-API';

const NotificationCompletedTab = () => {
  const { Layout, Fonts } = useTheme();

  // const [filterHomeWorkList, setFilterHomeWorkList] = useState([]);

  const [currentlyLiveData, setCurrentlyLiveData] = useState([]);
  const [completedData, setCompletedData] = useState([]);
  const [missedData, setMissedData] = useState([]);
  const [allData, setAllData] = useState([]);

  const navigation = useNavigation();

  const loading = useSelector((state) => {
    return state?.loaderSlice?.loader;
  });

  const chapterToDoData = useSelector((state) => {
    return state?.notiChapterDetailsToDoSlice?.notiChapterDetailsToDo;
  });

  const classWorkData = useSelector((state) => {
    return state?.notiChapterDetailsCompletedSlice?.notiChapterDetailsCompleted;
  });

  const notiFilterHomeWorkData = useSelector((state) => {
    return state?.notiHomeWorkDataSlice?.notiHomeWorkDetails;
  });

  useEffect(() => {
    setAllData(classWorkData);

    const currentlyLive = classWorkData.filter((item) => item.groupTag === 'CURRENTLY LIVE');
    const completed = classWorkData.filter((item) => item.groupTag === 'COMPLETED');
    const missed = classWorkData.filter(
      (item) => item.groupTag !== 'CURRENTLY LIVE' && item.groupTag !== 'COMPLETED'
    );
    setCurrentlyLiveData(currentlyLive);
    setCompletedData(completed);
    setMissedData(missed);
  }, [classWorkData]);

  useEffect(() => {
    const storeTodayData = [];
    const storeYesData = [];
    const storeEarData = [];
    if (chapterToDoData?.length > 0) {
      chapterToDoData.forEach((masterItem) => {
        const newTopicListForToday = [];
        const newTopicListForYes = [];
        const newTopicListForEarlier = [];

        notiFilterHomeWorkData.forEach((hwItem) => {
          if (hwItem?.topicId && masterItem.topics) {
            const newTopic = masterItem.topics.find((topic) => topic?.topicId === hwItem?.topicId);

            if (hwItem?.notificationLevel === 'TODAY') {
              newTopicListForToday.push(newTopic);
            } else if (hwItem?.notificationLevel === 'YESTERDAY') {
              newTopicListForYes.push(newTopic);
            } else {
              newTopicListForEarlier.push(newTopic);
            }
          }
        });

        if (newTopicListForToday.length > 0) {
          const newItemChap = { ...masterItem };
          newItemChap.topics = newTopicListForToday;
          storeTodayData.push(newItemChap);
        }

        if (newTopicListForYes.length > 0) {
          const newItemChap = { ...masterItem };
          newItemChap.topics = newTopicListForYes;
          storeYesData.push(newItemChap);
        }

        if (newTopicListForEarlier.length > 0) {
          const newItemChap = { ...masterItem };
          newItemChap.topics = newTopicListForEarlier;
          storeEarData.push(newItemChap);
        }

        // setTodayData(storeTodayData);
        // setYesterdayData(storeYesData);
        // setEarlierData(storeEarData);
      });
    }
  }, [chapterToDoData, notiFilterHomeWorkData]);

  const goToViewReportScreen = (studentClassWorkId, totalTime) => {
    navigation.navigate('ReportScreen', { studentClassWorkId, totalTime });
  };

  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator
            size="large"
            style={styles.loader}
            color={Colors.buttonBackgroundColor}
          />
        ) : allData === null || allData?.length === 0 ? (
          <View>
            <Text style={{ color: 'white', marginTop: '50%', fontSize: 16, textAlign: 'center' }}>
              No Data Available
            </Text>
          </View>
        ) : (
          <View>
            {currentlyLiveData?.length > 0 && (
              <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  CURRENTLY LIVE
                </Text>
                <View>
                  {currentlyLiveData.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          Layout.fullWidth,
                          Layout.paddingForCard,
                          Layout.rowHCenter,
                          Layout.justifyContentBetween,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: '3%',
                            marginBottom: '2%',
                          },
                        ]}
                        onPress={() =>
                          navigation.navigate('Instructions', {
                            assessmentId: item?.assessmentId,
                            assessmentName: item?.assessmentName,
                          })
                        }
                      >
                        <View>
                          <Text
                            style={[
                              Fonts.fontWeightLarge,
                              Fonts.fontSizeTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {item.assessmentName}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                // opacity: Opacity.opacity,
                                marginTop: '2%',
                              },
                            ]}
                          >
                            {item.totalQuestions} Questions {item.totalTime} mins
                          </Text>
                        </View>
                        <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            {completedData?.length > 0 && (
              <View style={{ marginTop: '5%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  COMPLETED
                </Text>
                <View>
                  {completedData.map((item, index) => {
                    return (
                      <View
                        key={index}
                        style={[
                          Layout.fullWidth,
                          Layout.paddingForCard,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: '3%',
                            marginBottom: '2%',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontWeightLarge,
                            Fonts.fontSizeTiny,
                            { color: Colors.white },
                          ]}
                        >
                          {item.assessmentName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.streakTextColor,
                              marginVertical: '3%',
                              fontStyle: 'italic',
                            },
                          ]}
                        >
                          Completed on {moment(item.endTestDateTime).format('MMM D, YYYY')}
                        </Text>
                        <TouchableOpacity
                          // onPress={() => goToViewReportScreen(item?.studentClassWorkId)}
                          onPress={() =>
                            item?.studentClassWorkId
                              ? goToViewReportScreen(item?.studentClassWorkId, item?.totalTime)
                              : notifyMessage('Not found!')
                          }
                          style={[Layout.rowHCenter, { gap: 6 }]}
                        >
                          <Text
                            style={[
                              Fonts.fontWeightSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.buttonBackgroundColor },
                            ]}
                          >
                            View Report
                          </Text>
                          <AntDesign name="right" color={'#27D4FA'} size={12} />
                        </TouchableOpacity>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}

            {missedData?.length > 0 && (
              <View style={{ marginTop: '5%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  MISSED CLASS WORK
                </Text>
                <View>
                  {missedData.map((item, index) => {
                    return (
                      <View
                        key={index}
                        style={[
                          Layout.fullWidth,
                          Layout.paddingForCard,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            borderRadius: 14,
                            marginTop: '3%',
                            marginBottom: '2%',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontWeightLarge,
                            Fonts.fontSizeTiny,
                            { color: Colors.white },
                          ]}
                        >
                          {item.assessmentName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.streakTextColor,
                              marginVertical: '1%',
                              fontStyle: 'italic',
                            },
                          ]}
                        >
                          Completed on {moment(item.endTestDateTime).format('MMM D, YYYY')}
                        </Text>
                        {/* <TouchableOpacity
                      onPress={() =>
                        item?.studentClassWorkId
                          ? goToViewReportScreen(item?.studentClassWorkId)
                          : notifyMessage('Not found!')
                      }
                      style={[Layout.row, Layout.itemsCenter, { gap: 6 }]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.buttonBackgroundColor },
                        ]}
                      >
                        View Report
                      </Text>
                      <AntDesign name="right" color={'#27D4FA'} size={12} />
                    </TouchableOpacity> */}
                      </View>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default NotificationCompletedTab;

const styles = StyleSheet.create({
  divider: {
    height: 0.5,
    width: '130%',
    left: -50,
    right: 50,
    backgroundColor: '#232330',
    borderWidth: 1,
  },
});
