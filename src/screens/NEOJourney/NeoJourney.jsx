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
  MakepaymentBottomSheet,
  PrimaryGradient,
  HeaderCoin,
  ProgressGamify,
} from '../../components';
import { Colors, Opacity } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useSelector } from 'react-redux';
import { neoChaptersList } from '../../services/practiceService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';
import {
  getDiagnosticsAttemptCount,
  getDiagnosticsDetails,
  getMyPurchasedProducts,
} from '../../services/studentService';
import { getProductsData } from '../../services/productService';
import Toast from 'react-native-toast-message';
import { subjectList, roadData, stepperData } from '../../data';

const NeoJourney = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const [activeButton, setActiveButton] = useState('button1');
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chapLoading, setChapLoading] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [topicList, setTopicList] = useState(stepperData);
  const [roadChapList, setRoadChapList] = useState(roadData);
  const [selectedTopic, setSelectedTopic] = useState();
  const [chapListIndex, setChapListIndex] = useState(0);
  const [chapList, setChapList] = useState([]);
  const [planOptions, setPlansOptions] = useState([]);
  const [isSubscribe, setIsSubscribe] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [isProgress, setIsProgress] = useState(false);

  const coinCount = useSelector((state) => state.coinStore.coinContainer);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  // const [selectedSubject, setSelectedSubject] = useState(
  //   selectedGoals[0]?.exams[0]?.subjects[0]
  // );
  const [selectedSubject, setSelectedSubject] = useState({
    subjectId: 1,
    subject: 'Physics',
  });

  useFocusEffect(
    React.useCallback(() => {
      // getProductsList();
      // getChapterList();
    }, [])
  );

  const handleButtonPress = (subject, index) => {
    setSelectedSubject(subject);
    const buttonWidth = 100; // Adjust this value as needed for your button width
    const scrollX = index * buttonWidth; // Calculate the position to scroll to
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
      if (index + 1 >= chapList.length) {
        setChapListIndex(0);
      } else {
        setChapListIndex((prev) => prev + 1);
      }
    } else {
      if (index - 1 < 0) {
        setChapListIndex(chapList.length - 1);
      } else {
        setChapListIndex((prev) => prev - 1);
      }
    }
  };

  // const handleStartNeoJourney = () => {
  //   if (attemptCount === 3 && !isSubscribe) {
  //     setmakePaymentBottomSheetVisible(true);
  //   } else {
  //     if (selectedTopic.status != 'INPROGRESS' && isProgress) {
  //       Toast.show({
  //         type: 'info',
  //         text1: '',
  //         text2: 'Please complete the started chapter',
  //         position: 'bottom',
  //       });
  //       return;
  //     }
  //     if (selectedTopic?.resumeId) {
  //       navigation.navigate('DiagnosTicsAssessment', {
  //         subjectId: selectedSubject.subjectId,
  //         chapterId: selectedTopic.chapterId,
  //         unitId: chapList[chapListIndex].unitId,
  //         resumeId: selectedTopic.resumeId ?? '',
  //         chapterName: selectedTopic?.displayNames[0]?.name,
  //       });
  //     } else {
  //       navigation.navigate('NEOJourneyInstructions', {
  //         topic: selectedTopic?.displayNames[0]?.name,
  //         minCountDiagnostic: selectedTopic?.minCountDiagnostic,
  //         maxCountDiagnostic: selectedTopic?.maxCountDiagnostic,
  //         subjectId: selectedSubject.subjectId,
  //         chapterId: selectedTopic.chapterId,
  //         unitId: chapList[chapListIndex].unitId,
  //         resumeId: selectedTopic.resumeId ?? '',
  //       });
  //     }
  //   }
  // };


  const handleStartNeoJourney = () => {
    navigation.navigate("NEOJourneyInstructions")
  };

  useEffect(() => {
    if (selectedSubject?.subjectId) {
      setChapList([]);
      // getChapterList();
      // getProductsList();
    }
  }, [selectedSubject]);

  useEffect(() => {
    // if (chapList[chapListIndex]?.unitId) {
    //   chapList[chapListIndex].chapters.sort(
    //     (a, b) => a.displaySeq - b.displaySeq
    //   );
    //   const tpList = chapList[chapListIndex]?.chapters.map((val) => {
    //     return {
    //       ...val,
    //       status: '',
    //       resumeId: '',
    //     };
    //   });
    //   setTopicList(tpList);
    //   setSelectedTopic({
    //     ...chapList[chapListIndex].chapters[0],
    //     status: '',
    //     resumeId: '',
    //   });
    //   const roadData = tpList.map((val, index) => ({
    //     id: val.chapterId,
    //     name: val.displayNames[0].name,
    //     completed: false,
    //     isStarted: index === 0 ? true : false,
    //   }));
    //   setRoadChapList(roadData);
    //   getDiagnosticsDetailsByUnitId(tpList);
    // }
  }, [chapList, chapListIndex]);

  const getProductsList = async () => {
    let isProductPurchased = false;
    setPayLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      const res = await getMyPurchasedProducts(accessToken);
      console.log('res from purchasedproduct', res.data);
      res?.data?.forEach((ele) => {
        if (ele.prop)
          ele.prop.product.serviceMapping.forEach((val) => {
            if (val.type === 'PRACTICE') {
              isProductPurchased = true;
              setIsSubscribe(true);
            }
          });
      });
      if (!isProductPurchased) {
        const plansRes = await getProductsData(accessToken, {
          active: true,
          catagoryCode: selectedGoals[0].categoryName,
          examId: selectedGoals[0].exams[0].examId,
          keyFeature: 'PRACTICE',
          state: 'PUBLISHED',
          sort: 'rowCreatedDate dsc',
        });
        const attemptRes = await getDiagnosticsAttemptCount(accessToken);
        const plan = plansRes.data.content
          .map((val) => {
            return {
              price: val.totalPriceAfterDiscount,
              productVisibility: val.productVisibility,
              months: val.studentTenure,
            };
          })
          .filter((ele) => ele.productVisibility === 'YES');

        setPlansOptions(plan);
        setAttemptCount(attemptRes.data.count);
        // setAttemptCount(1);
      }
      setPayLoading(false);
    } catch (error) {
      console.log('product list error', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        setPayLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching chapters');
        navigation.goBack();
      }
    }
  };

  const getChapterList = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');

    try {
      const res = await neoChaptersList(accessToken, selectedSubject.subjectId);
      console.log('res from neochapter', res.data);
      res.data.units.sort((a, b) => a.displaySeq - b.displaySeq);
      setChapList(res.data.units);
      setIsLoading(false);
    } catch (error) {
      console.log('chapter list error', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        setIsLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching chapters');
        navigation.goBack();
      }
    }
  };

  const getDiagnosticsDetailsByUnitId = async (tpList) => {
    setChapLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    let queryParams = {
      sort: [],
      subjectId: selectedSubject.subjectId,
      unitId: chapList[chapListIndex]?.unitId,
    };
    getDiagnosticsDetails(accessToken, queryParams)
      .then((res) => {
        // console.log('diagnostic data', res.data);
        if (res.data?.length) {
          const progressChap = res.data.find(
            (val) => val.unitId === chapList[chapListIndex].unitId
          );
          if (progressChap) {
            modifyChapList(progressChap, tpList);
          }
        }
        setChapLoading(false);
      })
      .catch((error) => {
        console.log('error From Diagnostics', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          setChapLoading(false);
          notifyMessage('Login required');
        } else {
          notifyMessage(
            'Something went wrong while fetching diagnostics details'
          );
        }
      });
  };

  const modifyChapList = (progressChap, tpList) => {
    console.log('progressChap', progressChap);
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
            const topicStatus = progress?.topics?.find(
              (pt) => pt.topicId === topic.topicId
            );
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
      console.log('tempList', tempList);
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
          <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              Layout.display,
            ]}
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { display: 'flex' },
                ]}
              >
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
          <ScrollView
            ref={scrollViewRef}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          >
            <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%' }]}>
              {subjectList.map((ele, i) => (
                <TouchableOpacity
                  key={ele.subject}
                  style={[
                    styles.button,
                    {
                      borderColor: Colors.buttonBorderColor,
                      borderWidth:
                        ele.subjectId === selectedSubject.subjectId ? 1 : 0,
                    },
                  ]}
                // onPress={() => {
                //   handleButtonPress(ele, i);
                // }}
                >
                  <Text
                    style={[
                      ele.subjectId === selectedSubject.subjectId
                        ? styles.activeButton
                        : styles.buttonText,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {ele.subject}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          {isLoading || payLoading ? null : (
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween]}>
              <TouchableOpacity
              // onPress={() => handleChapterChangePress('left')}
              // disabled={chapListIndex === 0}
              // style={{ opacity: chapListIndex === 0 ? 0.5 : 1 }}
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
                {/* Unit {chapListIndex + 1}:{' '}
                {chapList[chapListIndex]?.displayNames[0].name} */}
                Unit 1: Motion, Force and Work
              </Text>
              <TouchableOpacity
              // onPress={() => handleChapterChangePress('right')}
              // style={{
              //   opacity: chapListIndex === chapList.length - 1 ? 0.5 : 1,
              // }}
              // disabled={chapListIndex === chapList.length - 1}
              >
                <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {isLoading || chapLoading || payLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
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
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLargec,
                      { color: Colors.white },
                    ]}
                  >
                    {/* Ch {selectedTopic?.displaySeq}:{' '}
                    {selectedTopic?.displayNames[0]?.name} */}
                    Ch 3: Gravitation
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
                    {/* {selectedTopic?.chapterDesc} */}
                    Laws of Planetary Revolution
                  </Text>
                </View>
                <View>
                  <Circularprogressbar
                    // progress={Math.round(
                    //   selectedTopic?.completionPercentage ?? 0
                    // )}
                    progress={25}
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
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    Unit Progress
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.textGray },
                    ]}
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
                      {/* {selectedTopic?.maxCountDiagnostic} mins per chapter{' '} */}
                      10-30 mins per chapter
                    </Text>
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.textGray },
                      ]}
                    >
                      {selectedTopic?.minCountDiagnostic}-
                      {selectedTopic?.maxCountDiagnostic} mins per chapter{' '}
                    </Text>
                  )}
                </View>
                <View style={[Layout.row]}>
                  <TouchableOpacity
                    onPress={() => handleButtonClick('button1')}
                    style={[
                      styles.button1,
                      activeButton === 'button1' && styles.activeButton1,
                    ]}
                  >
                    <Image
                      source={Images.practiceJourney.roadStepper}
                      style={[
                        styles.buttonImage,
                        { width: 25, height: 25 },
                        activeButton === 'button1' && { tintColor: '#27D4FA' },
                        activeButton === 'button2' && {tintColor:'white'}
                      ]}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleButtonClick('button2')}
                    style={[
                      styles.button1,
                      activeButton === 'button2' && styles.activeButton1,
                    ]}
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
                    {roadChapList?.length ? (
                      <ProgressGamify chaptersList={roadChapList} />
                    ) : null}
                  </View>
                )}
                {activeButton === 'button2' && (
                  <View>
                    <UnitProgressChapterStepper
                      // list={topicList?.map((ele) => {
                      //   return {
                      //     id: ele.chapterId,
                      //     name: ele.displayNames[0].name,
                      //     description: ele.chapterDesc,
                      //     completedStatus: ele.status === 'COMPLETED' ? 1 : 0,
                      //     topics: ele.topics,
                      //     status: ele.status,
                      //   };
                      // })}
                      list={topicList}
                      handlePress={showSelectedTopic}
                    />
                  </View>
                )}
              </View>
            </View>
            {/* weak and strong areas */}
            {/* <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  height: 'auto',
                  borderRadius: 14,
                  marginTop: '4%',
                  paddingLeft: 0,
                  paddingRight: 0,
                },
              ]}
            >
              <View style={{ paddingLeft: '4%', paddingRight: '4%' }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Complete the Unit and unlock our custom Unit test feature:
                </Text>
              </View>
              <View
                style={[
                  styles.divider,
                  { marginTop: '3%', marginBottom: '3%' },
                ]}
              />
              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { paddingLeft: '4%', paddingRight: '4%' },
                ]}
                disabled={true}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightRegular,
                    { color: '#437681' },
                  ]}
                >
                  Spot weak areas
                </Text>
                <AntDesign
                  name="arrowright"
                  color={'#437681'}
                  size={20}
                  style={{ marginLeft: '6%' }}
                />
              </TouchableOpacity>
              <View
                style={[
                  styles.divider,
                  { marginTop: '3%', marginBottom: '3%' },
                ]}
              />
              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { paddingLeft: '4%', paddingRight: '4%' },
                ]}
                disabled={true}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightRegular,
                    { color: '#437681' },
                  ]}
                >
                  Enhance strong areas
                </Text>
                <AntDesign
                  name="arrowright"
                  color={'#437681'}
                  size={20}
                  style={{ marginLeft: '6%' }}
                />
              </TouchableOpacity>
            </View> */}

            {/* <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  height: 100,
                  borderRadius: 14,
                  marginTop: '4%',
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                You will earn
              </Text>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: '2%' },
                ]}
              >
                <Image
                  style={{ width: 16, height: 16 }}
                  source={Images.header.coin}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginLeft: '2%',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  20 coins on chapter completion
                </Text>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: '2%' },
                ]}
              >
                <Image
                  style={{ width: 16, height: 16 }}
                  source={Images.header.coin}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginLeft: '2%',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  50 coins on unit completion
                </Text>
              </View>
            </View> */}
          </View>
        </ScrollView>
      )}

      {/* {isLoading || chapLoading || payLoading ? null : isSubscribe ? null : (
        <View
          style={[
            styles.buttomView,
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            { backgroundColor: Colors.bottomTabBackgroundColor },
          ]}
        >
          <View
            style={[
              Layout.col,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Get unlimited access
            </Text>
            <View style={[Layout.rowCenter]}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                ₹ {planOptions[0]?.price}
              </Text>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                {' '}
                for {planOptions[0]?.months} months
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => setmakePaymentBottomSheetVisible(true)}
          >
            <PrimaryGradient
              styleProp={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
              ]}
            >
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>
                BUY NOW
              </Text>
            </PrimaryGradient>
          </TouchableOpacity>
        </View>
      )} */}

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
  activeButton: {
    borderColor: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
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

const chaptersList1 = [
  {
    id: 1,
    name: 'Electric flux',
    completed: false,
    isStarted: false,
  },
  {
    id: 2,
    name: 'Electric field',
    completed: false,
    isStarted: false,
  },
  {
    id: 3,
    name: 'Electric charges and their conservation',
    completed: false,
    isStarted: false,
  },
  {
    id: 4,
    name: 'Electric potential',
    completed: false,
    isStarted: false,
  },
];
const chaptersList2 = [
  {
    id: 1,
    name: 'Electric flux',
    completed: true,
    isStarted: false,
  },
  {
    id: 2,
    name: 'Electric field',
    completed: true,
    isStarted: false,
  },
  {
    id: 3,
    name: 'Electric charges and their conservation',
    completed: false,
    isStarted: true,
  },
  {
    id: 4,
    name: 'Electric potential',
    completed: false,
    isStarted: false,
  },
];
const chaptersList3 = [
  {
    id: 1,
    name: 'Electric flux',
    completed: true,
    isStarted: false,
  },
  {
    id: 2,
    name: 'Electric field',
    completed: true,
    isStarted: false,
  },
  {
    id: 3,
    name: 'Electric charges and their conservation',
    completed: true,
    isStarted: false,
  },
  {
    id: 4,
    name: 'Electric potential',
    completed: true,
    isStarted: false,
  },
];
const chaptersList4 = [
  {
    id: 1,
    name: 'Electric flux',
    completed: true,
    isStarted: false,
  },
  {
    id: 2,
    name: 'Electric field',
    completed: true,
    isStarted: false,
  },
];
