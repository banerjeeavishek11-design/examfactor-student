import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ToDoTab = () => {
  const navigation = useNavigation();

  const { Layout, Fonts } = useTheme();
  const [chapterList, setChapterList] = useState([]);
  const [filterHomeWorkList, setFilterHomeWorkList] = useState([]);

  // const chapterDetails = storage.getString('chapterDetails');
  // const showchapterDetails = chapterDetails ? JSON.parse(chapterDetails) : null;

  const chapterDataShow = useSelector((state) => {
    console.log('main filter data', state?.chapterDetailsSlice?.chapterDetails);
    return state?.chapterDetailsSlice?.chapterDetails;
  });

  const filterHomeWorkDataShow = useSelector((state) => {
    console.log('remain', state?.filterHomeWorkSlice?.filterHomeWorkDetails);
    return state?.filterHomeWorkSlice?.filterHomeWorkDetails;
  });

  useEffect(() => {
    console.log('chapterDataShow', chapterDataShow);
    setChapterList(chapterDataShow);
    // console.log('showchapterDetails', showchapterDetails);
  }, [chapterDataShow]);

  useEffect(() => {
    setFilterHomeWorkList(filterHomeWorkDataShow);
    console.log('filterHomeWorkListassignmentTag', filterHomeWorkList[0]?.assignmentTag);
  }, [filterHomeWorkDataShow]);

  // const handleChapterSelect = (chaperDetails, chapterName) => {
  //   // navigation.navigate("CurrentChapters");
  //   navigation.navigate('CurrentChapters', {
  //     // chapterId: chapter.chapterid,
  //     chaperDetails,
  //     chapterName,
  //     // Add any other data you want to pass
  //   });
  //   //   webengage.track("assessment_initiated", {
  //   //     chapter_name: chapterName,
  //   //     course_name: chapter.subjectId,
  //   //     course_url: "",
  //   //     time: new Date(),
  //   //   });
  // };

  const handleChapterSelect = (
    chaperDetails,
    subjectId,
    unitId,
    chapterId,
    chapterName,
    isWeakCheck
  ) => {
    navigation.navigate('CurrentChapters', {
      // chapterId: chapter.chapterid,
      chaperDetails,
      subjectId,
      unitId,
      chapterId,
      chapterName,
      isWeakCheck,
      // Add any other data you want to pass
    });
  };

  //format astimated time format
  const handleAstimatedTimeFormat = (time) => {
    const date = new Date(time);
    const dateString = date.toDateString();
    return dateString;
  };

  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: '10%' }}
      >
        <View>
          {chapterList && chapterList.length ? (
            chapterList.map((ele, index) => (
              <View
                key={ele?.displaySeq}
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  {
                    height: 'auto',
                    borderRadius: 4,
                    backgroundColor: Colors.CardBackgroundColor,
                    marginTop: '2%',
                    paddingBottom: '4%',
                    marginBottom: '1%',
                    // backgroundColor:'red'
                  },
                ]}
              >
                <View style={[Layout.rowHCenter, Layout.justifyContentBetween, { width: '100%' }]}>
                  <View style={{ width: '80%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightRegular,
                        { color: Colors.white },
                      ]}
                    >
                      {`C${ele?.displaySeq}:`} {ele.chapterDesc}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.streakTextColor },
                      ]}
                    >
                      {/* {`Estimate time:${ele.time}`} */}
                      {`Estimate time: ${ele.estimatedDuration} hours`}
                    </Text>
                  </View>

                  <TouchableOpacity
                    // onPress={() =>
                    //   handleChapterSelect(ele.chapterchildren, `C${i + 1}: ${ele.chapter}`)
                    // }
                    onPress={() => {
                      handleChapterSelect(
                        ele,
                        ele?.subjectId,
                        ele?.unitId,
                        ele?.chapterId,
                        ele.chapterDesc,
                        filterHomeWorkList[index]?.isWeak ? filterHomeWorkList[index]?.isWeak : ''
                      );
                    }}
                    // onPress={() => {
                    //   console.log(
                    //     filterHomeWorkList[index]?.isWeak ? filterHomeWorkList[index]?.isWeak : ''
                    //   );
                    // }}
                  >
                    <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                  </TouchableOpacity>
                </View>

                {ele.topics &&
                  ele.topics.map((el, idx) => {
                    let topicBackgroundColor;
                    let topicColor;

                    switch (filterHomeWorkList[index]?.assignmentTag) {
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
                          {filterHomeWorkList[index]?.assignmentTag === 'RECENTLY ACTIVATED'
                            ? 'Activated on'
                            : filterHomeWorkList[index]?.assignmentTag === 'PENDING'
                              ? 'Activated on'
                              : 'Reminded on'}{' '}
                          {handleAstimatedTimeFormat(filterHomeWorkList[index]?.assignDate)}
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
                          {filterHomeWorkList[index]?.assignmentTag}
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
      </ScrollView>
    </View>
  );
};

export default ToDoTab;
