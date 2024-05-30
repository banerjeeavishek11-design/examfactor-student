import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import React from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation, useRoute } from '@react-navigation/native';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dimensions } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
// import YourCurrentProgressData from '../../data/yourCurrentProgress';

const YourCurrentProgress = () => {
  const route = useRoute();
  const { yourCurrentProgressdata, subjectWiseSubTopicInfos } = route.params;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [chapterList, setChapterList] = React.useState([]);
  const isTablet = Dimensions.get('window').width >= 600;


  React.useEffect(() => {
    setChapterList(yourCurrentProgressdata);
  }, [yourCurrentProgressdata]);

  const handleAccordionPress = (chapterId) => {
    const modList = chapterList.map((chapter) => {
      if (chapter.id === chapterId) {
        chapter.isOpen = !chapter.isOpen;
      }
      return chapter;
    });
    setChapterList(modList);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          Layout.paddingForFullScreen,
          isTablet && {
            paddingTop: '2%',
          },
        ]}
      >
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
                  { color: Colors.streakTextColor, marginLeft: '7%' },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={[
            styles.titleContainer,
            isTablet && {
              marginTop: moderateScale(15),
            },
          ]}
        >
          <Text style={styles.title}>Your Current Progress</Text>
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom: '25%' }}>
          <View>
            {chapterList.map((chap, i) => (
              <View
                key={i}
                style={[
                  Layout.fullWidth,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    borderRadius: 14,
                    marginTop: isTablet ? '2%' : '5%',
                    paddingVertical: isTablet ? '2%' : '5%',
                    paddingHorizontal: isTablet ? '1%' : '2%',
                  },
                ]}
              >
                <View>
                  <TouchableOpacity
                    style={{
                      marginBottom: chap.isOpen ? '5%' : '',
                      marginLeft: '2%',
                      flexDirection: 'row',
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                      gap: 5,
                      borderWidth: 1,
                      borderColor: 'transparent',
                    }}
                    onPress={() => handleAccordionPress(chap.id)}
                  >
                    <Text style={styles.chapterName}>
                      Ch{i + 1}: {chap.chapter}
                    </Text>
                    {chap.isOpen ? (
                      <Entypo name="chevron-up" color={'white'} size={20} />
                    ) : (
                      <Entypo name="chevron-down" color={'white'} size={20} />
                    )}
                  </TouchableOpacity>
                  {chap.isOpen ? (
                    <View>
                      {chap.topicsList?.map((ele) => (
                        <View
                          key={ele.topicId}
                          style={[Layout.row, { marginLeft: '2%', width: '90%' }]}
                        >
                          <View
                            style={{
                              width: 2,
                              height: '100%',
                              marginLeft: 11,
                              backgroundColor: ele.completedStatus === 2 ? '#3DD598' : '#4E4E58',
                              borderRadius: 10,
                            }}
                          ></View>

                          <View style={{ marginBottom: 0 }}>
                            <View
                              style={[
                                Layout.row,
                                {
                                  // justifyContent: "flex-start",
                                  gap: 10,
                                  right: 13,
                                },
                              ]}
                            >
                              <View
                                style={[
                                  styles.stepperBox,
                                  {
                                    borderColor:
                                      ele.completedStatus === 0 ? '#3DD598' : 'transparent',
                                    backgroundColor:
                                      ele.completedStatus === 2
                                        ? '#3DD598'
                                        : Colors.CardBackgroundColor,
                                  },
                                ]}
                              >
                                {ele.completedStatus == 2 ? (
                                  <AntDesign name="check" color={'black'} size={18} />
                                ) : ele.completedStatus === 1 ? (
                                  <Image
                                    source={Images.practiceJourney.stepperAnimatedIcon}
                                    style={[{ width: 60, height: 62 }]}
                                  />
                                ) : null}
                              </View>
                              <View style={{ width: '85%' }}>
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightTiny,
                                    { color: Colors.white },
                                  ]}
                                >
                                  {ele.displayNames[0].name}
                                </Text>
                              </View>
                            </View>
                            {ele?.subTopics?.map((item, i) => (
                              <View
                                key={item.displaySeq}
                                style={[
                                  Layout.rowHCenter,
                                  {
                                    justifyContent: 'flex-start',
                                    right: 4.5,
                                    marginTop: '6%',
                                    marginBottom: i === ele?.subTopics?.length - 1 ? '10%' : 0,
                                  },
                                ]}
                              >
                                <View
                                  style={{
                                    width: 7,
                                    height: 7,
                                    backgroundColor: '#3DD598',
                                    borderRadius: 999,
                                  }}
                                ></View>

                                <View style={[Layout.rowHCenter, { marginLeft: '8%' }]}>
                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightSmall,
                                      {
                                        color: item.completedStatus === 2 ? '#3DD598' : '#D5AA3D',
                                        marginTop: '2%',
                                      },
                                    ]}
                                  >
                                    {item?.displayNames[0].name}
                                  </Text>
                                  <View style={{ marginLeft: '2%', marginTop: '2%' }}>
                                    {item.strongArea ? (
                                      <AntDesign name="star" color={'#FFAB48'} size={14} />
                                    ) : null}
                                  </View>
                                </View>
                              </View>
                            ))}
                          </View>
                        </View>
                      ))}
                    </View>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default YourCurrentProgress;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  titleContainer: {
    marginTop: '5%',
  },
  title: {
    color: Colors.white,
    fontSize: 25,
    fontWeight: 'bold',
  },
  stepperBox: {
    width: 25,
    height: 25,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperBoxVerticalLine: {
    width: 1,
    height: 70,
    backgroundColor: '#3DD598',
  },
  chapterName: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
});
