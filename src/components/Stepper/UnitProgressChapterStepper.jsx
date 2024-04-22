import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DiagonisticTopicAndSubtopicBottomSheet from '../CustomBottomSheet/DiagonisticTopicAndSubtopicBottomSheet';
import { Colors, Opacity } from '../../theme/Variables';

const ChapterStepper = ({ list, handlePress }) => {
  console.log('List', list)
  const { Layout, Images, Fonts } = useTheme();
  const [
    diagonisticTopicAndSubTopicBottomSheetVisible,
    setDiagonisticTopicAndSubTopicBottomSheetVisible,
  ] = useState(false);
  const [selectedId, setSelectedId] = useState();
  const [chapterName, setChapterName] = useState('');
  const [selectedChapter, setSelectedChapter] = useState([]);

  useEffect(() => {
    if (list && !selectedId) {
      const selected = list.find((ele) => ele.status === 'INPROGRESS');
      if (selected) {
        setSelectedId(selected.id);
      } else {
        setSelectedId(list[0]?.id);
      }
    }
  }, [list]);

  // console.log('list', list)
  const buttonClick = (name, id) => {
    const sortedSelectedChapter = list.find((ele) => ele.id === id);
    const topicList = sortedSelectedChapter.topics
      ?.map((ele) => {
        const subTopics = ele.subTopics
          .map((subTopic) => {
            return {
              ...subTopic,
              completedStatus:
                ele.state === 'COMPLETED'
                  ? 2
                  : ele.state === 'INPROGRESS'
                    ? 1
                    : 0,
            };
          })
          .sort((a, b) => a.displaySeq - b.displaySeq);

        return {
          ...ele,
          completedStatus: ele.state === 'COMPLETED' ? 2 : ele.state === 'INPROGRESS' ? 1 : 0,
          subTopics,
        };
      })
      .sort((a, b) => a.displaySeq - b.displaySeq);

    setSelectedChapter(topicList);
    setChapterName(name);
    setSelectedId(id);
    handlePress(id);
    setDiagonisticTopicAndSubTopicBottomSheetVisible(true);
  };

  const handleChapterPress = (id) => {
    setSelectedId(id);
    handlePress(id);
  };

  return (
    <View style={[{ display: 'flex', marginTop: '8%' }, Layout.col]}>
      {list?.map((ele, index) => (
        <View
          key={ele.id}
          style={[
            {
              display: 'flex',
              // backgroundColor: selectedId === ele.id ? "#445356" : null,
            },
            Layout.row,
            Layout.justifyContentBetween,
          ]}
        >
          <View
            style={[
              {
                display: 'flex',
                width: '70%',
                paddingLeft: '4%',
                paddingRight: '4%',
                // backgroundColor: 'grey',
                alignItems: 'center',
              },
              Layout.row,
            ]}
          >
            <View style={{
              alignItems: 'center',
              // backgroundColor: 'red'

            }}>
              <View
                style={[
                  styles.stepperBox,
                  {
                    // borderColor:
                    //   ele.completedStatus === 0 ? "#4E4E58" : "#3DD598",
                    borderColor: '#3DD598',
                    borderWidth: 2,
                    backgroundColor: ele.completedStatus === 1 ? '#3DD598' : '',
                  },
                ]}
              >
                {selectedId === ele.id ? (
                  <Image
                    source={Images.practiceJourney.stepperAnimatedIcon}
                    style={[styles.buttonImage, { width: 70, height: 70 }]}
                  />
                ) : ele.completedStatus == 1 ? (
                  <AntDesign name="check" color={'black'} size={18} />
                ) : null}
              </View>
              <View>
                {/* {index != list?.length - 1 ? (
                  <View
                    style={[
                      styles.stepperBoxVerticalLine,
                      {
                        backgroundColor:
                          ele.completedStatus === 1 ? '#3DD598' : '#4E4E58',
                        // backgroundColor:'yellow'
                      },
                    ]}
                  ></View>
                ) : null} */}

                <View
                  style={[
                    styles.stepperBoxVerticalLine,
                    {
                      backgroundColor:
                        ele.completedStatus === 1 ? '#3DD598' : '#4E4E58',
                    },
                  ]}
                ></View>

              </View>
            </View>

            <View style={{ alignItems: 'center', top: "-15%" }}>
              <Pressable
                style={{ marginLeft: '10%', }}
                onPress={() => handleChapterPress(ele.id)}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    {
                      color:
                        ele.completedStatus === 1
                          ? '#3DD598'
                          : selectedId === ele.id
                            ? Colors.buttonBorderColor
                            : '#FFFFFF',
                      // backgroundColor:"red"
                      marginRight: 'auto'
                    },
                  ]}
                >
                  {ele?.name}
                </Text>
                {/* {ele?.description ? (
                <Text
                  numberOfLines={1}
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                    },
                  ]}
                >
                  {ele.description}
                </Text>
              ) : null} */}
              </Pressable>
            </View>

          </View>
          <View style={{ paddingRight: '4%', top: '-9%' }}>
            <TouchableOpacity onPress={() => buttonClick(ele.name, ele.id)}>
              <AntDesign
                name="right"
                color={
                  ele.completedStatus === 1
                    ? '#3DD598'
                    : selectedId === ele.id
                      ? Colors.buttonBorderColor
                      : '#FFFFFF'
                }
                size={18}
              />
            </TouchableOpacity>
          </View>
        </View>
      ))}
      <DiagonisticTopicAndSubtopicBottomSheet
        setDiagonisticTopicAndSubTopicBottomSheetVisible={
          setDiagonisticTopicAndSubTopicBottomSheetVisible
        }
        diagonisticTopicAndSubTopicBottomSheetVisible={
          diagonisticTopicAndSubTopicBottomSheetVisible
        }
        chapterName={chapterName}
        list={list}
        selectedChapter={selectedChapter}
      />
    </View>
  );
};

export default ChapterStepper;

const styles = StyleSheet.create({
  stepperBox: {
    width: 20,
    height: 20,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperBoxVerticalLine: {
    width: 1,
    height: 70,
    backgroundColor: '#3DD598',
    // bottom:0
  },
});

{
  /* <View style={[styles.stepperBoxVerticalLine, { backgroundColor: ele.completedStatus === 1 && arr.filter((ele) => (ele.completedStatus === 1)).length - 1 ? "#3DD598" : "#4E4E58" }]}>
</View> */
}
