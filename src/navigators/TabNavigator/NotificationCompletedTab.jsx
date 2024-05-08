import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useSelector } from 'react-redux';

const NotificationCompletedTab = () => {
  const { Layout, Fonts } = useTheme();
  const [chapterList, setChapterList] = useState([]);
  const [filterHomeWorkList, setFilterHomeWorkList] = useState([]);

  const loading = useSelector((state) => {
    return state?.loaderSlice?.loader;
  });

  const chapterToDoData = useSelector((state) => {
    return state?.notiChapterDetailsCompletedSlice?.notiChapterDetailsCompleted;
  });

  const notiFilterHomeWorkData = useSelector((state) => {
    return state?.notiHomeWorkDataSlice?.notiHomeWorkDetails;
  });

  useEffect(() => {
    setChapterList(chapterToDoData);
  }, [chapterToDoData]);

  useEffect(() => {
    setFilterHomeWorkList(notiFilterHomeWorkData);
  }, [notiFilterHomeWorkData]);

  const getAssignmentTag = (targetId) => {
    const foundItem = filterHomeWorkList.find((item) => item.topicId === targetId);
    return foundItem ? foundItem.assignmentTag : 'Assignment tag not found';
  };

  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          {loading ? (
            <View
              style={{
                minHeight: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <ActivityIndicator size="large" color="white" />
            </View>
          ) : (
            <View>
              <View>
                {chapterList && chapterList.length ? (
                  chapterList.map((ele) => (
                    <View
                      key={ele?.displaySeq}
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        {
                          borderRadius: 4,
                          backgroundColor: Colors.CardBackgroundColor,
                          marginTop: '5%',
                        },
                      ]}
                    >
                      {ele?.topics &&
                        ele?.topics.length &&
                        ele?.topics.map((el) => {
                          return (
                            <View
                              key={el?.topicId}
                              style={[
                                Layout.rowHCenter,
                                Layout.justifyContentBetween,
                                { width: '100%', paddingRight: 12, paddingBottom: 8 },
                              ]}
                            >
                              <View style={{ width: '80%' }}>
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightSmall,
                                    { color: Colors.white },
                                  ]}
                                >
                                  Topic: {el?.topicDesc}
                                </Text>
                                <Text
                                  style={[
                                    Fonts.fontSizeTooSmall,
                                    Fonts.fontWeightSmall,
                                    { color: Colors.streakTextColor },
                                  ]}
                                >
                                  {getAssignmentTag(el?.topicId) === 'RECENTLY ACTIVATED'
                                    ? 'Activated on'
                                    : getAssignmentTag(el?.topicId) === 'PENDING'
                                      ? 'Activated on'
                                      : 'Reminded on'}{' '}
                                  Aug 28, 2023
                                </Text>
                              </View>
                            </View>
                          );
                        })}

                      <View style={styles.divider} />

                      <View
                        style={[
                          {
                            width: '100%',
                            // borderTopWidth: 2,
                            // borderTopColor: "black",
                            marginTop: 4,
                            paddingRight: 12,
                            paddingVertical: '1%',
                            // backgroundColor:'red'
                          },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          C {ele?.displaySeq}: {ele?.chapterDesc}
                        </Text>
                      </View>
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
            </View>
          )}
        </View>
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
