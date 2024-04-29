/* eslint-disable prettier/prettier */
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import {
  Circularprogressbar,
  UnitProgressChapterStepper,
  MakepaymentBottomSheet, ProgressGamify
} from '../../components';
import { Colors, Opacity } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import { useSelector } from 'react-redux';
import { neoChaptersList, getDiagnosticsDetails, diagnosticworks } from '../../services/practiceService';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';
// import { subjectList, roadData, stepperData } from '../../data';
// import {selectedSubName} from '../../store/studentDetails'
import { MMKV } from 'react-native-mmkv';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

const storage = new MMKV();
const NeoJourney = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const [activeButton, setActiveButton] = useState('button1');
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chapLoading, setChapLoading] = useState(false);
  const [topicList, setTopicList] = useState([]);
  const [roadChapList, setRoadChapList] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState();
  const [chapListIndex, setChapListIndex] = useState(0);
  const [unitList, setUnitList] = useState([]);
  // const [ setPlansOptions] = useState([]);
  const [isSubscribe] = useState(false);
  // const [attemptCount, setAttemptCount] = useState(0);
  const [isProgress, setIsProgress] = useState(false);

  const showDetails = storage.getString('studentDetails');
  const subjectDetails = showDetails ? JSON.parse(showDetails) : null;

  const accessToken = storage.getString('access_token');
  // const [diagnosticworksSubIdData, setDiagnosticworksSubIdData] = useState([]);
  const [diagnosticworksUnitIdData, setDiagnosticworksUnitIdData] = useState([]);
  const [diagnosticworksData, setDiagnosticworksData] = useState([]);

  const [unitItem, setUnitItem] = useState([]);
  const [selectedSubject, setSelectedSubject] = React.useState(subjectDetails[0].subjectId);
  const [filteredUnits, setFilterUnits] = useState([]);
  const [tempData, setTempData] = useState()

  useFocusEffect(
    React.useCallback(() => {
      // getChapterList();
      if (selectedSubject) {
        handlediagnosticapicall();
      }
    }, [selectedSubject])
  );


  useEffect(() => {
    if (diagnosticworksData?.length && diagnosticworksUnitIdData?.length) {
      setUnitList([]);
      setChapListIndex(0);
      getChapterList();
    }
  }, [diagnosticworksUnitIdData]);

  const handleButtonPress = (subjectId, index) => {
    setSelectedSubject(subjectId);
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };



  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };

  const handleChapterChangePress = (type) => {
    const index = chapListIndex;
    if (type === 'right') {
      if (index + 1 >= filteredUnits.length) {
        setChapListIndex(0);
      } else {
        setChapListIndex((prev) => prev + 1);
      }
    } else {
      if (index - 1 < 0) {
        setChapListIndex(filteredUnits.length - 1);
      } else {
        setChapListIndex((prev) => prev - 1);
      }
    }
  };

  const handleStartNeoJourney = () => {
    // if (selectedTopic.state!= 'INPROGRESS' && isProgress) {
    //   Toast.show({
    //     type: 'info',
    //     text1: '',
    //     text2: 'Please complete the started chapter',
    //     position: 'bottom',
    //   });
    //   return;
    // }
    selectedTopic.resumeId = selectedTopic.id
    if (selectedTopic?.resumeId) {
      navigation.navigate('DiagnosTicsAssessment', {
        // subjectId: selectedSubject.subjectId,
        subjectId: selectedSubject,
        chapterId: selectedTopic.chapterId,
        unitId: unitList[chapListIndex].unitId,
        resumeId: selectedTopic.resumeId ?? '',
        chapterName: selectedTopic?.displayNames[0]?.name,
      });
    } else {
      navigation.navigate('NEOJourneyInstructions', {
        topic: selectedTopic?.displayNames[0]?.name,
        minCountDiagnostic: selectedTopic?.minCountDiagnostic,
        maxCountDiagnostic: selectedTopic?.maxCountDiagnostic,
        // subjectId: selectedSubject.subjectId,
        subjectId: selectedSubject,
        chapterId: selectedTopic.chapterId,
        unitId: unitList[chapListIndex].unitId,
        resumeId: selectedTopic.resumeId ?? '',
      });
    }
    // }
  };

  useEffect(() => {
    if (unitList[chapListIndex]?.unitId) {
      unitList[chapListIndex].chapters.sort(
        (a, b) => a.displaySeq - b.displaySeq
      );

      const _filteredUnits = []
      unitList.forEach(unit => {
        if (diagnosticworksData.find(dw => dw.unitId === unit.unitId && dw.subjectId === selectedSubject)) {
          _filteredUnits.push(unit)
        }
      })

      setFilterUnits(_filteredUnits);

      // console.log('filterUnits', JSON.stringify(_filteredUnits, 2, 4))

      const tpList = _filteredUnits[0]?.chapters?.map((val) => {
        return {
          ...val,
          status: '',
          resumeId: '',
        };
      });

      setTopicList(tpList);
      setSelectedTopic({
        ..._filteredUnits[chapListIndex]?.chapters[0],
        status: '',
        resumeId: '',
      });
      const roadData = tpList?.map((val, index) => ({
        id: val.chapterId,
        name: val.displayNames[0].name,
        completed: false,
        isStarted: index === 0 ? true : false,
      }));
      setRoadChapList(roadData);
      getDiagnosticsDetailsByUnitId(tpList).catch(notifyMessage);
    }

  }, [unitList, chapListIndex]);


  const getChapterList = () => {
    setIsLoading(true);
    const accessToken = storage.getString('access_token');
    neoChaptersList(accessToken, selectedSubject).then((res) => {
      // console.log('neoChaptersList', res.data)

      res.data.units.sort((a, b) => a.displaySeq - b.displaySeq);
      // console.log('chaplist', JSON.stringify(res.data?.units, 2, 4));
      setUnitList(res.data?.units || []);
      setIsLoading(false);
    }).catch((error) => {
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        // AsyncStorage.removeItem('accessToken');
        setIsLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching chapters');
        navigation.goBack();
      }
    })

  };

  const handlediagnosticapicall = () => {
    // setIsLoading(true)
    const accessToken = storage.getString('access_token');

    diagnosticworks(accessToken, selectedSubject)
      .then((res) => {
        // console.log('diagnosticworksdata res', res.data);
        const data = res.data;
        setDiagnosticworksData(res.data);
        // console.log('data', data[0].unitId);

        // const chaplistUnitIds = diagnosticworksdata.map((item) => item.unitId);
        const unitids = data.map(val => val.unitId);
        // const subids = data.map(val => val.subjectId);
        setDiagnosticworksUnitIdData(unitids);
        // setIsLoading(false);
      }).catch((error) => {
        console.log('diagnosticworks error', error)
        // if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        //   navigation.reset({
        //     index: 0,
        //     routes: [{ name: 'Login' }],
        //   });
        //   // AsyncStorage.removeItem('accessToken');
        //   setIsLoading(false);
        //   notifyMessage('Login required');
        // } else {
        //   notifyMessage('Something went wrong while fetching diagnosticworks');
        // // navigation.goBack();
        // }
        // setIsLoading(false)

      })
  }


  const getDiagnosticsDetailsByUnitId = async (tpList) => {
    // setChapLoading(true);
    const accessToken = storage.getString('access_token');

    let queryParams = {
      subjectId: selectedSubject,
      unitId: unitList[chapListIndex]?.unitId,
    };


    await getDiagnosticsDetails(accessToken, queryParams)
      .then((res) => {
        if (res.data?.length) {
          const progressChap = res.data.find(
            (val) => val.unitId === unitList[chapListIndex].unitId
          );
          if (progressChap) {
            modifyChapList(progressChap, tpList);
          }
        }
        setChapLoading(false);
      })
      .catch(async (error) => {
        console.log('error From Diagnostics', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          setChapLoading(false);
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching diagnostics details');
        }
      });
  };


  const modifyChapList = (progressChap, tpList) => {
    if (progressChap.currentChapterStatus === 'INPROGRESS') {
      setIsProgress(true);
    } else {
      setIsProgress(false);
    }
    if (tpList?.length) {
      const tempList = tpList?.map((val) => {
        const progress = progressChap?.chapterDetailsDtos?.find(
          (ele) => ele.chapterId === val.chapterId
        );
        if (progress) {
          const topics = val?.topics?.map((topic) => {
            const topicStatus = progress?.topics?.find((pt) => pt.topicId === topic.topicId);
            if (topicStatus?.state) {
              return {
                ...topic,
                state: topicStatus.state,
              };
            }
            return {
              ...topic,
            };
          });
          return {
            ...val,
            topics,
            resumeId: progress.status === 'COMPLETED' ? '' : progressChap.id,
            status: progress.status,
            completionPercentage: progress.completionPercentage,
          };
        }
        return {
          ...val,
        };
      });
      setTopicList(tempList);
      const selected = tempList?.find((val) => val.status === 'INPROGRESS');
      if (selected) {
        setSelectedTopic({ ...selected });
      } else {
        setSelectedTopic({ ...tempList[0] });
      }

      const road = tempList.map((val) => ({
        id: val.chapterId,
        name: val.displayNames[0].name,
        completed: val.status === 'COMPLETED',
        isStarted: val.status === 'INPROGRESS',
      }));

      setRoadChapList(road);
    }
  };

  const showSelectedTopic = (chapterId) => {
    const temp = topicList.find((ele) => ele.chapterId === chapterId);
    if (temp) {
      setSelectedTopic(temp);
    }
  };


  return (
    <View style={[Layout.container]}>
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <View style={[Layout.paddingForFullScreen]}>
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
                    { color: Colors.streakTextColor, marginLeft: '4%' },
                  ]}
                >
                  NEO Journey
                </Text>
              </View>
            </TouchableOpacity>
            {/* <HeaderCoin /> */}
          </View>
          <ScrollView ref={scrollViewRef} horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%' }]}>
              {subjectDetails && subjectDetails.map((subject, index) => (
                <TouchableOpacity
                  key={subject.subjectId}
                  style={[
                    styles.button,
                    {
                      borderColor: subject.subjectId === selectedSubject ? Colors.buttonTextColor : Colors.buttonBorderColor,
                      borderWidth: subject.subjectId === selectedSubject ? 1 : 0,
                    },
                  ]}
                  onPress={() => handleButtonPress(subject.subjectId, index)}
                >
                  <Text
                    style={[
                      subject.subjectId === selectedSubject ? styles.activeButton : styles.buttonText,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {subject.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

          </ScrollView>

          {filteredUnits.length === 0 ? (
            // <Text style={{ color: 'white', textAlign: 'center' }}>No data found</Text>
            null
          ) : (
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween]}>
              <TouchableOpacity
                onPress={() => handleChapterChangePress('left')}
                disabled={chapListIndex === 0}
                style={{ opacity: chapListIndex === 0 ? 0.5 : 1 }}
              >
                <AntDesign name="arrowleft" color={'#27D4FA'} size={20} />
              </TouchableOpacity>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.white, width: '80%' },
                ]}
              >
                Unit {chapListIndex + 1}: {filteredUnits[chapListIndex]?.displayNames[0]?.name}
              </Text>
              <TouchableOpacity
                onPress={() => handleChapterChangePress('right')}
                style={{ opacity: chapListIndex === filteredUnits.length - 1 ? 0.5 : 1 }}
                disabled={chapListIndex === filteredUnits.length - 1}
              >
                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
              </TouchableOpacity>
            </View>
          )}

        </View>
      </View>

      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : filteredUnits.length > 0 ? (
        <ScrollView>
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.fullWidth,
                {
                  height: 160,
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  paddingBottom: '5%',
                },
              ]}
            >
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  {
                    padding: '4%',

                  },
                ]}
              >
                <View style={{ width: '65%' }}>
                  <Text
                    numberOfLines={1}
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    Ch {selectedTopic?.displaySeq}:{' '}
                    {selectedTopic?.displayNames?.[0]?.name}

                  </Text>
                  <Text
                    numberOfLines={2}
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontSizeSmall,
                      {
                        color: Colors.white,
                        marginTop: '3%',
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    {selectedTopic?.chapterDesc}
                  </Text>
                </View>
                <View>
                  <Circularprogressbar
                    progress={Math.round(
                      selectedTopic?.completionPercentage ?? 0
                    )}
                  />
                </View>
              </View>
              <View style={styles.divider} />
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  {
                    paddingTop: '3%', paddingRight: '4%', paddingLeft: '4%',
                    // backgroundColor:'red',

                  },
                ]}
              >
                <View style={{ width: isSubscribe ? '100%' : 'auto' }}>
                  <TouchableOpacity
                    disabled={selectedTopic?.status === 'COMPLETED'}
                    onPress={handleStartNeoJourney}
                    style={{
                      opacity: selectedTopic?.status === 'COMPLETED' ? 0.5 : 1,
                      marginTop: 5,
                    }}
                  >
                    {/* <PrimaryGradient
                      styleProp={[
                        styles.enrollBtn,
                        Layout.alignItemsCenter,
                        Layout.justifyContentCenter,
                      ]}
                    >
                    </PrimaryGradient> */}
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        {
                          color: Colors.buttonBorderColor,
                        },
                      ]}
                    >
                      {/* {attemptCount === 3 && !isSubscribe
                        ? 'Buy Now'
                        : selectedTopic?.resumeId
                        ? 'RESUME JOURNEY'
                        : 'START YOUR JOURNEY'} */}
                      START YOUR JOURNEY
                    </Text>
                  </TouchableOpacity>
                </View>
                {/* {isSubscribe ? null : (
                  <View>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightLarge,
                        {
                          color: '#49E1FB',
                          textAlign: 'right',
                        },
                      ]}
                    >
                      {attemptCount}/3
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        {
                          color: Colors.white,
                          textAlign: 'right',
                          opacity: Opacity.opacity,
                        },
                      ]}
                    >
                      attempts remaining
                    </Text>
                  </View>
                )} */}
              </View>
            </View>

            <View style={styles.unitProgressCard}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  Layout.paddingForCard,
                ]}
              >
                <View>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    Unit Progress
                  </Text>
                  <Text
                    style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}
                  >
                    Estimated time:{' '}
                  </Text>

                  {selectedTopic?.minCountDiagnostic ===
                    selectedTopic?.maxCountDiagnostic ||
                    selectedTopic?.minCountDiagnostic === 0 ? (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.textGray },
                        ]}
                      >
                        {selectedTopic?.maxCountDiagnostic} mins per chapter{' '}

                      </Text>
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.textGray },
                        ]}
                      >
                        {selectedTopic?.minCountDiagnostic}-{selectedTopic?.maxCountDiagnostic} mins
                      per chapter{' '}
                      </Text>
                    )}
                </View>
                <View style={[Layout.row]}>
                  <TouchableOpacity
                    onPress={() => handleButtonClick('button1')}
                    style={[styles.button1, activeButton === 'button1' && styles.activeButton1]}
                  >
                    <Image
                      source={Images.practiceJourney.roadStepper}
                      style={[
                        styles.buttonImage,
                        { width: 25, height: 25 },
                        activeButton === 'button1' && { tintColor: '#27D4FA' },
                        activeButton === 'button2' && { tintColor: 'white' }
                      ]}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleButtonClick('button2')}
                    style={[styles.button1, activeButton === 'button2' && styles.activeButton1]}
                  >
                    <Image
                      source={Images.practiceJourney.menuStepper}
                      style={[
                        styles.buttonImage,
                        { width: 25, height: 25 },
                        activeButton === 'button2' && { tintColor: '#27D4FA' },
                      ]}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View>
                {activeButton === 'button1' && (
                  <View
                    style={{
                      color: 'white',
                    }}
                  >
                    {roadChapList?.length ? <ProgressGamify chaptersList={roadChapList} /> : null}
                  </View>
                )}
                {activeButton === 'button2' && (
                  <View>
                    <UnitProgressChapterStepper
                      list={topicList?.map((ele) => {
                        return {
                          id: ele.chapterId,
                          name: ele.displayNames[0].name,
                          description: ele.chapterDesc,
                          completedStatus: ele.status === 'COMPLETED' ? 1 : 0,
                          topics: ele.topics,
                          status: ele.status,
                        };
                      })}
                      handlePress={showSelectedTopic}
                    />
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={[Layout.paddingForFullScreen, Layout.center]}>
          <Text style={{ color: Colors.textGray, fontSize:20 }}>
            No data found
          </Text>
        </View>
      )
      }

      <MakepaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
        keyFeature={'PRACTICE'}
      />
    </View>
  );
};

export default NeoJourney;

const styles = StyleSheet.create({
  loader: {
    minHeight: '70%',
    display: 'flex',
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
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButtonText: {
    color: Colors.buttonBorderColor,
  },
  divider: {
    height: 1,
    backgroundColor: '#0B0B18',
    borderWidth: 1,
  },
  unitProgressCard: {
    width: '100%',
    height: 'auto',
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: '4%',
    paddingBottom: '6%',
  },

  button1: {
    borderColor: 'lightgray',
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  activeButton1: {
    borderColor: '#27D4FA',
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.white,
    padding: '5%',
  },
  enrollBtn: {
    height: 42,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
});

// const chaptersList1 = [
//   {
//     id: 1,
//     name: 'Electric flux',
//     completed: false,
//     isStarted: false,
//   },
//   {
//     id: 2,
//     name: 'Electric field',
//     completed: false,
//     isStarted: false,
//   },
//   {
//     id: 3,
//     name: 'Electric charges and their conservation',
//     completed: false,
//     isStarted: false,
//   },
//   {
//     id: 4,
//     name: 'Electric potential',
//     completed: false,
//     isStarted: false,
//   },
// ];
// const chaptersList2 = [
//   {
//     id: 1,
//     name: 'Electric flux',
//     completed: true,
//     isStarted: false,
//   },
//   {
//     id: 2,
//     name: 'Electric field',
//     completed: true,
//     isStarted: false,
//   },
//   {
//     id: 3,
//     name: 'Electric charges and their conservation',
//     completed: false,
//     isStarted: true,
//   },
//   {
//     id: 4,
//     name: 'Electric potential',
//     completed: false,
//     isStarted: false,
//   },
// ];
// const chaptersList3 = [
//   {
//     id: 1,
//     name: 'Electric flux',
//     completed: true,
//     isStarted: false,
//   },
//   {
//     id: 2,
//     name: 'Electric field',
//     completed: true,
//     isStarted: false,
//   },
//   {
//     id: 3,
//     name: 'Electric charges and their conservation',
//     completed: true,
//     isStarted: false,
//   },
//   {
//     id: 4,
//     name: 'Electric potential',
//     completed: true,
//     isStarted: false,
//   },
// ];
// const chaptersList4 = [
//   {
//     id: 1,
//     name: 'Electric flux',
//     completed: true,
//     isStarted: false,
//   },
//   {
//     id: 2,
//     name: 'Electric field',
//     completed: true,
//     isStarted: false,
//   },
// ];
