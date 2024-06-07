/* eslint-disable indent */
import { StyleSheet, Text, View, Modal, TouchableOpacity, Image, Dimensions } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AssessmentGeneralInstructions from './AssessmentGeneralInstructionsBottomSheet';
import ScholarShipTestInstructionBottomSheet from './ScholarShipTestInstructionBottomSheet';
import ReportQuestionBottomSheet from './ReportQuestionBottomSheet';
import {
  bookMarkedQuestionsList,
  bookmarkIndividualQuestions,
  removeBookmarksQuestions,
} from '../../services/bookmarkService';
import Toast from 'react-native-toast-message';
import { toastConfig } from '../../utils/toast.config';
import { notifyInfoMessage, notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const BookmarkAndReportBottomSheet = (props) => {
  const {
    bookmarkAndReportbottomSheet,
    setbookmarkAndReportBottomSheet,
    // visible,
    // setVisible,
    questionIdForReportQuestion,
    type,
    assessmentId,
    scholarShipTestName,
    scholarShipTestSubjectId,
    subjectCode,
  } = props;
  const studentloginAlldetails = storage.getString('studentlogindetails');
  const studentAllDetails = studentloginAlldetails ? JSON.parse(studentloginAlldetails) : null;
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const [
    assessmentGeneralInstrucitionsBottomSheetVisible,
    setAssessmentGeneralInstrucitionsBottomSheetVisible,
  ] = useState(false);
  const [
    scholarShipTestInstructionBottomSheetVisible,
    setscholarShipTestInstructionBottomSheetVisible,
  ] = useState(false);
  const [openQuestionReportBottomSheetVisible, setOpenQuestionReportBottomSheetVisible] =
    useState(false);
  const [studentIdForBookmark, setStudentIdForBookmark] = useState(null);

  const handleSlideDown = () => {
    setbookmarkAndReportBottomSheet(false);
  };

  //  const oepnAssessmentInstructionsBottomSheet = () => {
  //   if (type === 'ASSESSMENT') {
  //     setAssessmentGeneralInstrucitionsBottomSheetVisible(true);
  //   } else {
  //     navigation.navigate('ScholarShipTestInstruction', { subjectId: scholarShipTestSubjectId });
  //     setscholarShipTestInstructionBottomSheetVisible(true);
  //   }
  //   setbookmarkAndReportBottomSheet(false);
  // };

  const [bookmarkQuestionIds, setBookmarkQuestionIds] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const id = await studentAllDetails?.id;
      setStudentIdForBookmark(id);
    };
    fetchData().catch(notifyMessage);
    getBookmarkedQuestions().catch(notifyInfoMessage);
  }, []);

  const questionBookmark = async (quesId) => {
    // const accessToken = storage.getString('access_token');
    const accessToken = storage.getString('access_token');
    await bookmarkIndividualQuestions(accessToken, quesId)
      .then(async () => {
        setbookmarkAndReportBottomSheet(false);
        notifyInfoMessage('Successfully bookmarked!');
        await getBookmarkedQuestions();
      })
      .catch((error) => {
        notifyMessage('Something went wrong while Bookmarked Question', error);
      });
  };

  const questionUnBookmark = async (quesId, activity_Type) => {
    // const accessToken = storage.getString('access_token');
    const accessToken = storage.getString('access_token');
    await removeBookmarksQuestions(accessToken, quesId, activity_Type)
      .then(async () => {
        setbookmarkAndReportBottomSheet(false);
        notifyInfoMessage('Successfully unbookmarked!');
        await getBookmarkedQuestions();
      })
      .catch((error) => {
        notifyMessage('Something went wrong while Un-bookmarking Question', error);
      });
  };

  const getBookmarkedQuestions = async () => {
    // const accessToken = storage.getString('access_token');
    const accessToken = storage.getString('access_token');
    await bookMarkedQuestionsList(accessToken, subjectCode)
      .then((res) => {
        let qIds = [];
        if (res.data?.content) {
          qIds = res.data.content.map((r) => r.questionId);
        }
        setBookmarkQuestionIds(qIds);
      })
      .catch((error) => {
        notifyMessage('Something went wrong while Bookmarking Question', error);
      });
  };

  const openReportQuestionBottomSheet = () => {
    setOpenQuestionReportBottomSheetVisible(true);
    setbookmarkAndReportBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal visible={bookmarkAndReportbottomSheet} animationType="slide" transparent={true}>
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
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
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>

            {/* <TouchableOpacity
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '8%',
                },
              ]}
              // onPress={oepnAssessmentInstructionsBottomSheet}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 20, height: 20, marginRight: '5%' }}
                  source={Images.assessment.viewInstructions}
                  resizeMode={'contain'}
                />
                <Text
                  style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white }]}
                >
                  View instructions
                </Text>
              </View>
            </TouchableOpacity> */}

            <TouchableOpacity
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '3%',
                },
              ]}
              onPress={() => {
                if (!bookmarkQuestionIds.includes(questionIdForReportQuestion)) {
                  questionBookmark({
                    questionIds: [questionIdForReportQuestion],
                    studentId: studentIdForBookmark,
                    activityType: type,
                  }).catch(notifyInfoMessage);
                } else {
                  questionUnBookmark(questionIdForReportQuestion, type).catch(notifyInfoMessage);
                }
              }}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                {!bookmarkQuestionIds ||
                !bookmarkQuestionIds.includes(questionIdForReportQuestion) ? (
                  <FontAwesome
                    name="bookmark-o"
                    size={24}
                    color="white"
                    style={{ marginRight: '5%' }}
                  />
                ) : (
                  <FontAwesome
                    name="bookmark"
                    size={24}
                    color="white"
                    style={{ marginRight: '5%' }}
                  />
                )}

                <Text
                  style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white }]}
                >
                  Bookmark this question
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '3%',
                  marginBottom: isTablet ? '2%' : '10%',
                },
              ]}
              onPress={openReportQuestionBottomSheet}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <MaterialCommunityIcons
                  name="block-helper"
                  size={24}
                  color="white"
                  style={{ marginRight: '5%' }}
                />
                <Text
                  style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white }]}
                >
                  Report this question
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <Toast config={toastConfig} />
      </Modal>
      {type === 'ASSESSMENT' && (
        <AssessmentGeneralInstructions
          setAssessmentGeneralInstrucitionsBottomSheetVisible={
            setAssessmentGeneralInstrucitionsBottomSheetVisible
          }
          assessmentGeneralInstrucitionsBottomSheetVisible={
            assessmentGeneralInstrucitionsBottomSheetVisible
          }
          assessmentId={assessmentId}
        />
      )}
      <ReportQuestionBottomSheet
        setOpenQuestionReportBottomSheetVisible={setOpenQuestionReportBottomSheetVisible}
        openQuestionReportBottomSheetVisible={openQuestionReportBottomSheetVisible}
        questionIdForReportQuestion={questionIdForReportQuestion}
        type={type}
        assessmentId={assessmentId}
      />
      {scholarShipTestName && (
        <ScholarShipTestInstructionBottomSheet
          setscholarShipTestInstructionBottomSheetVisible={
            setscholarShipTestInstructionBottomSheetVisible
          }
          scholarShipTestInstructionBottomSheetVisible={
            scholarShipTestInstructionBottomSheetVisible
          }
          subjectId={scholarShipTestSubjectId}
          scholarShipTestName={scholarShipTestName}
        />
      )}
    </View>
  );
};

export default BookmarkAndReportBottomSheet;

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
    // marginTop: '3%'
  },
  // line: {
  //     borderBottomWidth: 1,
  //     borderBottomColor: '#fff',
  //     marginVertical: 10,
  //   },
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  // smallBtn: {
  //     height: 32,
  //     borderRadius: 9,
  //     backgroundColor: Colors.buttonBackgroundColor,
  //     paddingLeft: 20,
  //     paddingRight: 20,
  //     alignItems: 'center',
  //     justifyContent: 'center',
  // },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
});
