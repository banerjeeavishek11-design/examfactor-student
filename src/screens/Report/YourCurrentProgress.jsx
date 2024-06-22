import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { moderateScale } from 'react-native-size-matters';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { notifyMessage } from '../../utils/error-toast-API';
import { neoChaptersListForProgressData } from '../../services/practiceService';

const YourCurrentProgress = () => {
  const route = useRoute();
  const { chaptersStatusInfoData, subjectWiseSubTopicInfos, subjectId } = route.params;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [chapterList, setChapterList] = useState([]);
  const [masterData, setMasterData] = useState([]);
  const [openChapters, setOpenChapters] = useState({});
  const [topics, setTopics] = useState({});
  // const [isLoading, setIsLoading] = useState(false);
  const isTablet = Dimensions.get('window').width >= 600;

  useEffect(() => {
    getChapterList(subjectId).catch(notifyMessage);
    setChapterList(chaptersStatusInfoData);
  }, [subjectId]);

  const getChapterList = async (subjectId) => {
    try {
      const res = await neoChaptersListForProgressData(subjectId);
      setMasterData(res.data.units || []);
    } catch (error) {
      notifyMessage('Something went wrong while fetching chapters');
      navigation.goBack();
    }
  };

  const handleAccordionPress = (unitId, chapterId) => {
    setOpenChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));

    if (!topics[chapterId]) {
      const unit = masterData.find((unit) => unit.unitId === unitId);
      const chapter = unit?.chapters.find((chapter) => chapter.chapterId === chapterId);
      if (chapter) {
        setTopics((prevTopics) => {
          const updatedTopics = { ...prevTopics, [chapterId]: chapter.topics };
          return updatedTopics;
        });
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={[Layout.paddingForFullScreen, isTablet && { paddingTop: '2%' }]}>
        <View style={[Layout.rowHCenter, Layout.justifyContentBetween]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View style={[Layout.row, Layout.alignItemsCenter]}>
              <Image
                style={styles.backArrow}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, styles.backText]}>
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={[styles.titleContainer, isTablet && { marginTop: moderateScale(15) }]}>
          <Text style={styles.title}>Your Current Progress</Text>
        </View>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          {chapterList.map((chap, i) => (
            <View
              key={i}
              style={[
                isTablet ? styles.chapterContainerTab : styles.chapterContainer,
                Layout.fullWidth,
                Layout.autoHeight,
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.accordionHeader,
                  { marginBottom: openChapters[chap.chapterId] ? '5%' : '' },
                ]}
                onPress={() => handleAccordionPress(chap.unitId, chap.chapterId)}
              >
                <Text style={styles.chapterName}>
                  Ch{i + 1}: {chap.chapter}
                </Text>
                <Entypo
                  name={openChapters[chap.chapterId] ? 'chevron-up' : 'chevron-down'}
                  color={'white'}
                  size={20}
                />
              </TouchableOpacity>
              {openChapters[chap.chapterId] && (
                <View>
                  {topics[chap.chapterId]?.map((ele) => (
                    <View key={ele.topicId} style={styles.topicContainer}>
                      <View
                        style={[
                          styles.topicIndicator,
                          {
                            // backgroundColor: ele.completedStatus === 2 ? '#3DD598' : '#4E4E58'
                            backgroundColor: '#3DD598',
                          },
                        ]}
                      />
                      <View>
                        <View style={styles.topicRow}>
                          <View
                            style={[
                              styles.stepperBox,
                              {
                                // borderColor: ele.completedStatus === 0 ? '#3DD598' : 'transparent',
                                borderColor: '#3DD598',
                                // backgroundColor:
                                //   ele.completedStatus === 2
                                //     ? '#3DD598'
                                //     : Colors.CardBackgroundColor,
                                backgroundColor: '#3DD598',
                              },
                            ]}
                          >
                            <AntDesign name="check" color={'black'} size={18} />
                            {/* {ele.completedStatus === 2 ? (
                              <AntDesign name="check" color={'black'} size={18} />
                            ) : ele.completedStatus === 1 ? (
                              <Image
                                source={Images.practiceJourney.stepperAnimatedIcon}
                                style={styles.stepperAnimatedIcon}
                              />
                            ) : null} */}
                          </View>
                          <Text
                            style={[Fonts.fontSizeSmall, Fonts.fontWeightTiny, styles.topicName]}
                          >
                            {ele.displayNames[0].name}
                          </Text>
                        </View>
                        {ele?.subTopics?.map((item, index) => {
                          const subTopicInfo = subjectWiseSubTopicInfos.find(
                            (info) => info.subTopicId === item.subTopicId
                          );

                          return (
                            <View
                              key={item.displaySeq}
                              style={[
                                styles.subTopicRow,
                                { marginBottom: index === ele?.subTopics?.length - 1 ? '10%' : 0 },
                              ]}
                            >
                              <View
                                style={{
                                  width: 7,
                                  height: 7,
                                  alignSelf: 'center',
                                  justifyContent: 'center',
                                  backgroundColor: '#3DD598',
                                  borderRadius: 999,
                                }}
                              ></View>

                              <View
                                style={[
                                  Layout.rowHCenter,
                                  {
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginLeft: '6%',
                                  },
                                ]}
                              >
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                  }}
                                >
                                  <Text
                                    style={[
                                      Fonts.fontSizeSmall,
                                      Fonts.fontWeightSmall,
                                      {
                                        marginRight: 5,
                                        color:
                                          subTopicInfo && subTopicInfo.completed
                                            ? '#3DD598'
                                            : '#D5AA3D',
                                      },
                                    ]}
                                  >
                                    {item?.displayNames[0].name}
                                  </Text>
                                  {subTopicInfo && !subTopicInfo.weak && (
                                    <AntDesign name="star" color={'#FFAB48'} size={14} />
                                  )}
                                </View>
                              </View>
                            </View>
                          );
                        })}
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}
        </ScrollView>
      </View>
      <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('HomeTab')}>
        <Text style={styles.bottomButtonText}>Go To Home</Text>
      </TouchableOpacity>
    </View>
  );
};

export default YourCurrentProgress;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  bottomButton: {
    position: 'absolute',
    bottom: 1,
    left: 0,
    right: 0,
    backgroundColor: Colors.buttonBackgroundColor,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  bottomButtonText: {
    color: '#31313F',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Poppins',
  },
  titleContainer: {
    marginTop: '5%',
  },
  title: {
    color: Colors.white,
    fontSize: 25,
    fontWeight: 'bold',
  },
  scrollViewContent: {
    paddingBottom: '45%',
  },
  chapterContainerTab: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: '2%',
    paddingVertical: '2%',
    paddingHorizontal: '1%',
  },
  chapterContainer: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: '5%',
    paddingVertical: '5%',
    paddingHorizontal: '2%',
  },
  accordionHeader: {
    width: '100%',
    marginLeft: '2%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chapterName: {
    maxWidth: '90%',
    color: Colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  topicContainer: {
    flexDirection: 'row',
    marginLeft: '2%',
    width: '90%',
  },
  topicIndicator: {
    width: 2,
    height: '100%',
    marginLeft: 11,
    borderRadius: 10,
  },
  topicRow: {
    flexDirection: 'row',
    gap: 10,
    right: 13,
  },
  stepperBox: {
    width: 25,
    height: 25,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperAnimatedIcon: {
    width: 60,
    height: 62,
  },
  topicName: {
    color: Colors.white,
  },
  subTopicRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: '6%',
    left: -4,
  },
  subTopicIndicator: {
    width: 7,
    height: 7,
    backgroundColor: '#3DD598',
    borderRadius: 999,
  },
  subTopicNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '8%',
  },
  backArrow: {
    width: 7,
    height: 11,
    top: -1,
    tintColor: Colors.streakTextColor,
  },
  backText: {
    color: Colors.streakTextColor,
    marginLeft: '7%',
  },
});
