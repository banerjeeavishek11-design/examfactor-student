/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import {
  // TouchableOpacity,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { practiceById, verifyAnswer } from '../../services/practiceService';
import { notifyMessage } from '../../utils/error-toast-API';
/* import ExperienceBottomSheet from './ExperienceBottomSheet'; */
import { MMKV } from 'react-native-mmkv';
import { Dimensions } from 'react-native';

const storage = new MMKV();

const FinishNEOJourneyBottomSheet = (props) => {
  const {
    setfinishNEOJourneyBottomSheetVisible,
    finishNEOJourneyBottomSheetVisible,
    reAttempt,
    nextQuestion,
    ansStats,
    reattemptedAllowed,
    practiceId,
    status,
    subjectId,
    gradeId,
    sectionId,
    duration,
    getDuration,
    nextQuestionData,
  } = props;
  const isTablet = Dimensions.get('window').width >= 600;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [loader, setLoader] = useState(false);
  const [btnLoader, setBtnLoader] = useState(false);
  const [stats, setStats] = useState({
    answered: 0,
    correctCount: 0,
    incorrectCount: 0,
    reattemptedAllowed: true,
    skippedCount: 0,
  });
  const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);
  useEffect(() => {
    if (finishNEOJourneyBottomSheetVisible && status !== 'COMPLETED')
      finishStats().catch(notifyMessage);
  }, [finishNEOJourneyBottomSheetVisible, status]);

  useEffect(() => {
    if ((status === 'COMPLETED' || !nextQuestionData) && ansStats?.answered)
      setStats({ ...ansStats });
  }, [status, ansStats]);

  // const handleFinish = () => {
  //   navigation.navigate("ChapterWisePreparation");
  //   setfinishNEOJourneyBottomSheetVisible(false);
  // };

  const handleReAttempt = () => {
    setfinishNEOJourneyBottomSheetVisible(false);
    reAttempt();
  };

  const handleResume = () => {
    setfinishNEOJourneyBottomSheetVisible(false);
    if (status !== 'COMPLETED' && nextQuestionData) {
      nextQuestion();
    } else {
      finishPractice().catch(notifyMessage);
    }
  };

  const finishStats = async () => {
    setLoader(true);
    const accessToken = storage.getString('access_token');
    try {
      const res = await practiceById(accessToken, practiceId);
      setStats(res.data);
      setLoader(false);
    } catch (error) {
      notifyMessage('Cannot get data', error);
      navigation.goBack();
    }
  };

  const finishPractice = async () => {
    setBtnLoader(true);
    const accessToken = storage.getString('access_token');
    try {
      const res = await verifyAnswer(accessToken, practiceId, 'finish', {
        duration: getDuration ? getDuration() : duration,
        timeSpent: getDuration ? getDuration() : duration,
      });

      navigation.replace('ChapterWiseFinish', { subjectId, gradeId });
      setfinishNEOJourneyBottomSheetVisible(false);
      // setRateUsBottomsheet(true);
      setBtnLoader(false);
      /* navigation.replace('FinishTestSuccess', {
        // totalTime,
        // timeSpentForEachQuestion,
        // scholarShipTestName,
      }); */
    } catch (error) {
      notifyMessage(error.response.data.message);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={finishNEOJourneyBottomSheetVisible}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <GestureHandlerRootView style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              isTablet && {
                height: 'auto',
                width: '50%',
                alignSelf: 'center',
                justifyContent: 'center',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
              },
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            {/* Add your bottom sheet content here */}
            {/* For example: */}
            {/* <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity> */}

            {loader ? (
              <View
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  alignContent: 'center',
                  height: '40%',
                }}
              >
                <ActivityIndicator size={'large'} color={Colors.buttonBackgroundColor} />
              </View>
            ) : (
              <>
                <View style={styles.center}>
                  <TouchableOpacity
                    style={styles.slideIndicator}
                    // onPress={handleSlideDown}
                  >
                    <AntDesign name="minus" size={24} color="#2F2B3A" />
                  </TouchableOpacity>
                </View>
                <View style={{ marginTop: '5%' }}>
                  <Text
                    style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}
                  >
                    {reattemptedAllowed ? 'Reattempt this exercise?' : ' Finish this journey?'}
                  </Text>
                </View>

                {/* <View
                style={[
                  styles.progresJourneyView,
                  Layout.justifyContentCenter,
                  Layout.fullWidth,
                  Layout.paddingForCard,
                ]}
              >
                <View style={styles.calloutArrow2} />
                <View style={styles.calloutArrow} />
                <View style={[Layout.row]}>
                  <Image
                    style={{ width: 40, height: 40 }}
                    source={Images.homeScreen.smile}
                    resizeMode={"contain"}
                  />
                  <View style={{ width: "80%", marginLeft: "4%" }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      Hey Viney! Only few questions left to complete a topic /
                      subtopic / chapter.
                    </Text>
                  </View>
                </View>
              </View> */}

                <View
                  style={[
                    Layout.fullWidth,
                    Layout.paddingForCard,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 14,
                      marginTop: '5%',
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Answered
                    </Text>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {stats.answered}
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Correct
                    </Text>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {stats.correctCount}
                    </Text>
                  </View>
                  <Divider style={{ marginTop: '4%' }} />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      Layout.alignItemsCenter,
                      { marginTop: '4%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Incorrect
                    </Text>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      {stats.incorrectCount}
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                    Layout.fullWidth,
                    {
                      marginVertical: '10%',
                      flex: 1,
                      width: '100%',
                      gap: 10,
                    },
                  ]}
                >
                  {reattemptedAllowed ? (
                    <TouchableOpacity
                      style={[
                        styles.previousAndNextBtn,
                        { backgroundColor: Colors.buttonBackgroundColor },
                      ]}
                      onPress={handleReAttempt}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          {
                            marginLeft: '6%',
                            color: Colors.black,
                          },
                        ]}
                      >
                        Reattempt
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightRegular,
                        {
                          marginLeft: '6%',
                          color: Colors.black,
                        },
                      ]}
                      onPress={() => {
                        finishPractice().catch(notifyMessage);
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          {
                            color: Colors.buttonBackgroundColor,
                          },
                        ]}
                      >
                        Finish
                      </Text>
                    </TouchableOpacity>
                  )}
                  {status !== 'COMPLETED' && nextQuestionData && (
                    <TouchableOpacity
                      style={[
                        styles.previousAndNextBtn,
                        { backgroundColor: Colors.CardBackgroundColor },
                      ]}
                      onPress={handleResume}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          {
                            color: Colors.buttonBackgroundColor,
                          },
                        ]}
                      >
                        Resume
                      </Text>
                    </TouchableOpacity>
                  )}
                  {/* nextQuestionData && (
                    <TouchableOpacity
                      style={[
                        styles.previousAndNextBtn,
                        { backgroundColor: Colors.CardBackgroundColor },
                      ]}
                      onPress={() => {
                        finishPractice().catch(notifyMessage);
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          {
                            color: Colors.buttonBackgroundColor,
                          },
                        ]}
                      >
                        Finish
                      </Text>
                    </TouchableOpacity>
                  ) */}
                </View>
              </>
            )}
          </View>
        </GestureHandlerRootView>
      </Modal>
      {/* <ExperienceBottomSheet
        setRateUsBottomsheet={setRateUsBottomsheet}
        rateUsBottomSheet={rateUsBottomSheet}
        assessmentId={practiceId}
        type={'PRACTICE'}
        subjectId={subjectId}
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 'auto',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    paddingBottom: '10%',
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  previousAndNextBtn: {
    // flex: 1,
    height: 48,
    borderRadius: 9,
    marginTop: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: '48%',
  },

  progresJourneyView: {
    marginTop: '8%',
    borderWidth: 2,
    borderColor: Colors.earnAdisCountCOuponText,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 171, 72, 0.2)',
    position: 'relative',
  },
  calloutArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 10, // Change to 10
    borderRightWidth: 10,
    borderBottomWidth: 0, // Change to 0
    borderLeftWidth: 10,
    borderTopColor: '#3E2906', // Change to '#3E2906'
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent', // Change to 'transparent'
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -10, // Change to negative value
    left: '55%',
    transform: [{ translateX: -5 }],
  },
  calloutArrow2: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 0,
    borderLeftWidth: 10,
    borderTopColor: Colors.earnAdisCountCOuponText,
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -12, // Change to negative value
    left: '55%',
    transform: [{ translateX: -5 }],
  },

  calloutText: {
    color: 'white',
    fontSize: 16,
  },
});

export default FinishNEOJourneyBottomSheet;
