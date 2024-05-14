import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Colors } from '../../theme/Variables';
import { useSelector } from 'react-redux';
import { ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const NotificationToDoTab = () => {
  const { Layout, Fonts } = useTheme();
  const [chapterList, setChapterList] = useState([]);
  const [filterHomeWorkList, setFilterHomeWorkList] = useState([]);

  const [todayData, setTodayData] = useState([]);
  const [yesterdayData, setYesterdayData] = useState([]);
  const [earlierData, setEarlierData] = useState([]);

  const navigation = useNavigation();

  const chapterToDoData = useSelector((state) => {
    return state?.notiChapterDetailsToDoSlice?.notiChapterDetailsToDo;
  });

  const notiFilterHomeWorkData = useSelector((state) => {
    return state?.notiHomeWorkDataSlice?.notiHomeWorkDetails;
  });

  const loading = useSelector((state) => {
    return state?.loaderSlice?.loader;
  });

  useEffect(() => {
    setChapterList(chapterToDoData);

    const storeTodayData = [];
    const storeYesData = [];
    const storeEarData = [];

    if (chapterToDoData?.length > 0) {
      chapterToDoData.forEach((masterItem) => {
        const newTopicListForToday = [];
        const newTopicListForYes = [];
        const newTopicListForEarlier = [];

        notiFilterHomeWorkData.forEach((hwItem) => {
          if (masterItem.chapterId === hwItem.chapterId && hwItem.topicId) {
            const newTopic = masterItem?.topics?.find(
              (topic) => topic?.topicId === hwItem?.topicId
            );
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

        setTodayData(storeTodayData);
        setYesterdayData(storeYesData);
        setEarlierData(storeEarData);
      });
    }
  }, [chapterToDoData, notiFilterHomeWorkData]);

  useEffect(() => {
    setFilterHomeWorkList(notiFilterHomeWorkData);
  }, [notiFilterHomeWorkData]);

  const getAssignmentTag = (targetId) => {
    const foundItem = filterHomeWorkList.find((item) => item.topicId === targetId);
    return foundItem ? foundItem.assignmentTag : 'Assignment tag not found';
  };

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

  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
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
            {todayData?.length > 0 && (
              <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  TODAY
                </Text>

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

                              <TouchableOpacity
                                onPress={() => {
                                  handleChapterSelect(
                                    ele,
                                    ele?.subjectId,
                                    ele?.unitId,
                                    ele?.chapterId,
                                    ele.chapterDesc
                                  );
                                }}
                              >
                                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                              </TouchableOpacity>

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
                                    top: -25,
                                  },
                                ]}
                              >
                                {getAssignmentTag(el?.topicId)}
                              </Text>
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

                {/* <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Rate of Motion
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Reminded on Aug25, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: '100%',
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical: '1%',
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
                  C1: Motion
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#D6872A',
                    color: '#FFFFFF',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Reminded
              </Text>
            </View> */}
              </View>
            )}

            {yesterdayData?.length > 0 && (
              <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  YESTERDAY
                </Text>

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

                              <TouchableOpacity>
                                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                              </TouchableOpacity>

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
                                    top: -25,
                                  },
                                ]}
                              >
                                {getAssignmentTag(el?.topicId)}
                              </Text>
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
            )}

            {earlierData?.length > 0 && (
              <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  EARLIER
                </Text>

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

                              <TouchableOpacity>
                                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                              </TouchableOpacity>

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
                                    top: -25,
                                  },
                                ]}
                              >
                                {getAssignmentTag(el?.topicId)}
                              </Text>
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
            )}

            {/* <View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { paddingTop: 12, color: Colors.streakTextColor },
              ]}
            >
              YESTERDAY
            </Text>

            <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Introduction to Real Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Reminded on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: '100%',
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical: '1%',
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
                  C2: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#D6872A',
                    color: '#FFFFFF',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Reminded
              </Text>
            </View>

            <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: '100%',
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical: '1%',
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
                  C1: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#3DD598',
                    color: '#09070E',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>

            <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#EB5E21',
                    color: '#09070E',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Pending
              </Text>
            </View>
          </View> */}

            {/* <View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { paddingTop: 12, color: Colors.streakTextColor },
              ]}
            >
              EARLIER
            </Text>

            <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Introduction to Real Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Reminded on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: '100%',
                    paddingTop: 8,
                    paddingRight: 12,
                    paddingVertical: '1%',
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
                  C2: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#3DD598',
                    color: '#09070E',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>

            <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <View
                style={[
                  {
                    width: '100%',
                    // borderTopWidth: 2,
                    // borderTopColor: "black",
                    paddingTop: 8,
                    paddingRight: 12,
                    // paddingBottom: 0,
                    paddingVertical: '1%',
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
                  C1: Number Systems
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#D6872A',
                    color: '#FFFFFF',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Reminded
              </Text>
            </View>

            <View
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
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '100%', paddingRight: 12, paddingBottom: 8 },
                ]}
              >
                <View style={{ width: '80%' }}>
                  <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>
                    Topic: Operations on Irrational Numbers
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTooSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Activated on Aug 24, 2023
                  </Text>
                </View>

                <TouchableOpacity>
                  <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />

              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightRegular,
                  {
                    marginBottom: 4,
                    paddingHorizontal: 5,
                    borderRadius: 4,
                    backgroundColor: '#3DD598',
                    color: '#09070E',
                    position: 'absolute',
                    top: -10,
                    left: 10,
                  },
                ]}
              >
                Recently Activated
              </Text>
            </View>
          </View> */}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default NotificationToDoTab;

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
