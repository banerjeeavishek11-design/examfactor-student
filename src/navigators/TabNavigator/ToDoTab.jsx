import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

const ToDoTab = () => {
  const navigation = useNavigation();

  const isTablet = Dimensions.get('window').width >= 600;

  const { Layout, Fonts } = useTheme();
  const [chapterList, setChapterList] = useState([]);
  const [filterHomeWorkList, setFilterHomeWorkList] = useState([]);

  const chapterDataShow = useSelector((state) => {
    return state?.chapterDetailsSlice?.chapterDetails;
  });

  const filterHomeWorkDataShow = useSelector((state) => {
    return state?.filterHomeWorkSlice?.filterHomeWorkDetails;
  });

  const loading = useSelector((state) => {
    return state?.loaderSlice?.loader;
  });

  useEffect(() => {
    setChapterList(chapterDataShow);
  }, [chapterDataShow]);

  useEffect(() => {
    setFilterHomeWorkList(filterHomeWorkDataShow);
  }, [filterHomeWorkDataShow]);

  const handleChapterSelect = (chaperDetails, subjectId, unitId, chapterId, chapterName) => {
    navigation.navigate('CurrentChapters', {
      // chapterId: chapter.chapterid,
      chaperDetails,
      subjectId,
      unitId,
      chapterId,
      chapterName,
    });
  };

  //format astimated time format
  const handleAstimatedTimeFormat = (time) => {
    const date = new Date(time);
    const dateString = date.toDateString();
    return dateString;
  };

  const getAssignmentTag = (targetId) => {
    const foundItem = filterHomeWorkList.find((item) => item.topicId === targetId);
    return foundItem ? foundItem.assignmentTag : 'Assignment tag not found';
  };

  const assignData = (tId) => {
    const foundItem = filterHomeWorkList.find((item) => item.topicId === tId);
    return foundItem ? foundItem.assignDate : 'not found';
  };

  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: '10%' }}
      >
        {loading ? (
          <View
            style={{
              minHeight: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <ActivityIndicator size="large" color="white" style={styles.loader} />
          </View>
        ) : (
          <View>
            {chapterList && chapterList.length ? (
              chapterList.map((chap) => (
                <View
                  key={chap?.displaySeq}
                  style={[
                    Layout.fullWidth,
                    isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
                    {
                      height: 'auto',
                      borderRadius: 4,
                      backgroundColor: Colors.CardBackgroundColor,
                      marginTop: isTablet ? 0 : '2%',
                      paddingBottom: '4%',
                      marginBottom: '1%',
                      // backgroundColor:'red'
                    },
                  ]}
                >
                  <TouchableOpacity
                    style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%' }]}
                    onPress={() => {
                      handleChapterSelect(
                        chap,
                        chap?.subjectId,
                        chap?.unitId,
                        chap?.chapterId,
                        chap.chapterDesc
                      );
                    }}
                  >
                    <View style={{ width: '80%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeRegular,
                          Fonts.fontWeightRegular,
                          { color: Colors.white },
                        ]}
                      >
                        {/* `C${chap?.displaySeq}:` */} {chap.chapterDesc}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.streakTextColor },
                        ]}
                      >
                        {/* {`Estimate time:${ele.time}`} */}
                        {`Estimate time: ${chap.estimatedDuration} min`}
                      </Text>
                    </View>

                    <TouchableOpacity
                      // onPress={() =>
                      //   handleChapterSelect(ele.chapterchildren, `C${i + 1}: ${ele.chapter}`)
                      // }
                      onPress={() => {
                        handleChapterSelect(
                          chap,
                          chap?.subjectId,
                          chap?.unitId,
                          chap?.chapterId,
                          chap.chapterDesc
                        );
                      }}
                    >
                      <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                    </TouchableOpacity>
                  </TouchableOpacity>

                  {chap.topics &&
                    chap.topics.map((el, idx) => {
                      let topicBackgroundColor;
                      let topicColor;

                      switch (getAssignmentTag(el?.topicId)) {
                        case 'RECENTLY ACTIVATED':
                          topicBackgroundColor = '#3DD598';
                          topicColor = '#09070E';
                          break;
                        case 'REMINDED':
                          topicBackgroundColor = '#D6872A';
                          topicColor = '#FFFFFF';
                          break;
                        case 'PENDING':
                          topicBackgroundColor = '#EB5E21';
                          topicColor = '#FFFFFF';
                          break;
                        default:
                          topicBackgroundColor = '#09070E';
                      }

                      return (
                        <View
                          key={idx}
                          style={[
                            Layout.fullWidth,
                            Layout.paddingForCard,
                            {
                              marginTop: '4%',
                              marginBottom: 8,
                              height: 'auto',
                              borderRadius: 4,
                              backgroundColor: '#09070E',
                              position: 'relative',
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white },
                            ]}
                          >
                            Topic: {el?.topicDesc}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.streakTextColor },
                            ]}
                          >
                            {/* {el.timestatus} */}
                            {getAssignmentTag(el?.topicId) === 'RECENTLY ACTIVATED'
                              ? 'Activated on'
                              : getAssignmentTag(el?.topicId) === 'PENDING'
                                ? 'Activated on'
                                : 'Reminded on'}{' '}
                            {handleAstimatedTimeFormat(assignData(el?.topicId))}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightRegular,
                              {
                                marginBottom: 4,
                                paddingHorizontal: 5,
                                borderRadius: 4,
                                backgroundColor: topicBackgroundColor,
                                color: topicColor,
                                position: 'absolute',
                                top: -10,
                                left: 10,
                              },
                            ]}
                          >
                            {/* {el.status} */}
                            {getAssignmentTag(el?.topicId)}
                          </Text>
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
                No data available
              </Text>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default ToDoTab;

const styles = StyleSheet.create({
  loader: {
    marginTop: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
