import { ScrollView, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useSelector } from 'react-redux';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CompletedTab = () => {
  const { Layout, Fonts } = useTheme();
  const [chapterList, setChapterList] = useState([]);
  const [filterHomeWorkList, setFilterHomeWorkList] = useState([]);

  // const chapterDetails = storage.getString('chapterDetails');
  // const showchapterDetails = chapterDetails ? JSON.parse(chapterDetails) : null;

  const chapterDataShow = useSelector((state) => {
    console.log('Completed filter data', state?.chapterDetailsCompletedSlice?.chapterCompleted);
    return state?.chapterDetailsCompletedSlice?.chapterCompleted;
  });

  const filterHomeWorkDataShow = useSelector((state) => {
    // console.log('remain filter data', state?.filterHomeWorkSlice?.filterHomeWorkDetails);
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
                key={ele.chapterId}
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
                </View>

                {ele.topics &&
                  ele.topics.map((el) => {
                    return (
                      <View
                        key={el.topicid}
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

export default CompletedTab;
