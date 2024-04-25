import React, { useEffect, useState } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  Text,
  ActivityIndicator,
  // TouchableOpacity,
  Image,
} from 'react-native';
import { TouchableOpacity, GestureHandlerRootView } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { practiceById, verifyAnswer } from '../../services/practiceService';
import { notifyMessage } from '../../utils/error-toast-API';
import ExperienceBottomSheet from './ExperienceBottomSheet';
import { getDiagnosticsResult } from '../../services/neoJourneyService';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();
const FinishDiagnosticsTestBottomSheet = (props) => {
  const {
    setFinishDiagnosticsTestBottomSheet,
    finishDiagnosticsTestBottomSheet,
    diagnosticsId,
    chapterId,
  } = props;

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
  const [showDiagnosticsResult, setShowDiagnosticsResult] = useState();
  // const [isFinishClicked, setIsFinishClicked]= useState(true);
  const handleSlideDown = () => {
    setfinishNEOJourneyBottomSheetVisible(false);
  };

  //   useEffect(() => {
  //     if (finishNEOJourneyBottomSheetVisible && status !== 'COMPLETED')
  //       finishStats();
  //   }, [finishNEOJourneyBottomSheetVisible, status]);

  //   useEffect(() => {
  //     if (status === 'COMPLETED' && ansStats?.answered) setStats({ ...ansStats });
  //   }, [status, ansStats]);

  // const finishPractice = () => {
  //   // navigation.navigate('ChapterWisePreparation');
  //   setfinishNEOJourneyBottomSheetVisible(false);
  // };

  const handleReAttempt = () => {
    setfinishNEOJourneyBottomSheetVisible(false);
    reAttempt();
  };
  //   console.log('diagnosticsId',diagnosticsId)
  useEffect(() => {
    // console.log('chapterId', chapterId);
    if (diagnosticsId && finishDiagnosticsTestBottomSheet) {
      getDiagnosticsResultById();
    }
  }, [diagnosticsId, finishDiagnosticsTestBottomSheet]);

  const handleResume = () => {
    setFinishDiagnosticsTestBottomSheet(false);
  };

  const finishStats = async () => {
    setLoader(true);
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');
    try {
      const res = await practiceById(accessToken, practiceId);
      // console.log('finish data', res.data);
      setStats(res.data);
      setLoader(false);
    } catch (error) {
      // console.log('finish answer error', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        setLoader(false);
        notifyMessage('Login required');
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const finishPractice = async () => {
    navigation.navigate('FinishNEOTestSuccess');
    setFinishDiagnosticsTestBottomSheet(false);
  };

  const getDiagnosticsResultById = async () => {
    setLoader(true);
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');
    try {
      let diagnosticsResult = await getDiagnosticsResult(accessToken, diagnosticsId);
      setShowDiagnosticsResult(
        diagnosticsResult.data.chapterDetailsDtos.find((chapId) => chapId.chapterId === chapterId)
      );
      console.log(
        'diagnosticsResult',
        diagnosticsResult.data.chapterDetailsDtos.find((chapId) => chapId.chapterId === chapterId)
      );
      setBtnLoader(false);
    } catch (error) {
      // console.log('finished', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        setBtnLoader(false);
        notifyMessage('Login required');
      } else {
        notifyMessage(error.response.data.message);
        // navigation.goBack();
      }
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={finishDiagnosticsTestBottomSheet}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <GestureHandlerRootView style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            {/* Add your bottom sheet content here */}
            {/* For example: */}
            {/* <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity> */}

            {/* {loader ? (
              <View
                style={{
                  width: "100%",
                  justifyContent: "center",
                  alignContent: "center",
                  height: "40%",
                }}
              >
                <ActivityIndicator
                  size={"large"}
                  color={Colors.buttonBackgroundColor}
                />
              </View>
            ) : ( */}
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
                  Finish this journey?
                </Text>
              </View>

              <View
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
                    resizeMode={'contain'}
                  />
                  <View style={{ width: '80%', marginLeft: '4%' }}>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      Hey! Only few questions left to complete this chapter.
                    </Text>
                  </View>
                </View>
              </View>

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
                    {showDiagnosticsResult?.answered}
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
                    {showDiagnosticsResult?.correctCount}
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
                    {showDiagnosticsResult?.incorrectCount}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  Layout.fullWidth,
                  { marginVertical: '10%', flex: 1, width: 335 },
                ]}
              >
                {/* {stats.reattemptedAllowed && (
                    <TouchableOpacity
                      style={[
                        styles.previousAndNextBtn,
                        { backgroundColor: Colors.CardBackgroundColor },
                      ]}
                      onPress={handleReAttempt}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightRegular,
                          {
                            marginLeft: "6%",
                            color: Colors.buttonBackgroundColor,
                          },
                        ]}
                      >
                        Reattempt
                      </Text>
                    </TouchableOpacity>
                  )} */}
                <TouchableOpacity
                  style={[
                    styles.previousAndNextBtn,
                    { backgroundColor: Colors.CardBackgroundColor, width: 176 },
                  ]}
                  onPress={handleResume}
                  disabled={btnLoader}
                >
                  {btnLoader ? (
                    <ActivityIndicator />
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightRegular,
                        {
                          // marginLeft: '6%',
                          color: Colors.buttonBackgroundColor,
                        },
                      ]}
                    >
                      Resume
                    </Text>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  // style={[
                  //   styles.previousAndNextBtn,
                  //   !stats.reattemptedAllowed && Layout.fullWidth,
                  //   {
                  //     backgroundColor: Colors.buttonBackgroundColor,
                  //     marginLeft: stats.reattemptedAllowed ? 10 : 0,
                  //   },
                  // ]}
                  style={[
                    styles.previousAndNextBtn,
                    {
                      backgroundColor: Colors.buttonBackgroundColor,
                      marginLeft: 10,
                      width: 176,
                    },
                  ]}
                  onPress={finishPractice}
                  disabled={btnLoader}
                >
                  {btnLoader ? (
                    <ActivityIndicator />
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightRegular,
                        { marginLeft: 0, color: '#31313F' },
                      ]}
                    >
                      Finish
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            </>
            {/* // )} */}
          </View>
        </GestureHandlerRootView>
      </Modal>
      <ExperienceBottomSheet
        setRateUsBottomsheet={setRateUsBottomsheet}
        rateUsBottomSheet={rateUsBottomSheet}
        // assessmentId={practiceId}
        // type={'PRACTICE'}
        // subjectId={subjectId}
      />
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
  },
  // progresJourneyView: {
  //     marginTop: '8%',
  //     borderWidth: 2,
  //     borderColor: Colors.earnAdisCountCOuponText,
  //     borderRadius: 16,
  //     backgroundColor: 'rgba(255, 171, 72, 0.2)',
  //     position: 'relative',
  // },
  // calloutArrow: {
  //     width: 0,
  //     height: 0,
  //     backgroundColor: 'transparent',
  //     borderStyle: 'solid',
  //     borderTopWidth: 0,
  //     borderRightWidth: 10,
  //     borderBottomWidth: 10,
  //     borderLeftWidth: 10,
  //     borderTopColor: 'transparent',
  //     borderRightColor: 'transparent',
  //     borderBottomColor: '#3E2906',
  //     borderLeftColor: 'transparent',
  //     position: 'absolute',
  //     top: -10,
  //     left: '55%',
  //     transform: [{ translateX: -5 }],
  // },
  // calloutArrow2: {
  //     width: 0,
  //     height: 0,
  //     backgroundColor: 'transparent',
  //     borderStyle: 'solid',
  //     borderTopWidth: 0,
  //     borderRightWidth: 10,
  //     borderBottomWidth: 10,i
  //     borderLeftWidth: 10,
  //     borderTopColor: 'transparent',
  //     borderRightColor: 'transparent',
  //     borderBottomColor: Colors.earnAdisCountCOuponText,
  //     borderLeftColor: 'transparent',
  //     position: 'absolute',
  //     top: -12,
  //     left: '55%',
  //     transform: [{ translateX: -5 }],
  // },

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

export default FinishDiagnosticsTestBottomSheet;
