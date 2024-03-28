import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { Divider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AssessmentGeneralInstructions from "./AssessmentGeneralInstructionsBottomSheet";
import ScholarShipTestInstructionBottomSheet from "./ScholarShipTestInstructionBottomSheet";
import ReportQuestionBottomSheet from "./ReportQuestionBottomSheet";
import { bookmarkIndividualQuestions } from "../../services/bookmarkService";
import Toast from "react-native-toast-message";
import { toastConfig } from "../../utils/toast.config";

const BookmarkAndReportBottomSheet = (props) => {
  const {
    bookmarkAndReportbottomSheet,
    setbookmarkAndReportBottomSheet,
    visible,
    setVisible,
    questionIdForReportQuestion,
    type,
    assessmentId,
    scholarShipTestName,
    scholarShipTestSubjectId,
  } = props;
  // console.log('questionIdForReportQuestion from bookmarkbottomsheet',questionIdForReportQuestion)

  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [
    assessmentGeneralInstrucitionsBottomSheetVisible,
    setAssessmentGeneralInstrucitionsBottomSheetVisible,
  ] = useState(false);
  const [
    scholarShipTestInstructionBottomSheetVisible,
    setscholarShipTestInstructionBottomSheetVisible,
  ] = useState(false);
  const [
    openQuestionReportBottomSheetVisible,
    setOpenQuestionReportBottomSheetVisible,
  ] = useState(false);
  const [studentIdForBookmark, setStudentIdForBookmark] = useState(null);

  const handleSlideDown = () => {
    setbookmarkAndReportBottomSheet(false);
  };
  const oepnAssessmentInstructionsBottomSheet = () => {
    if (type === "ASSESSMENT") {
      setAssessmentGeneralInstrucitionsBottomSheetVisible(true);
    } else {
      console.log("first");
      // navigation.navigate('ScholarShipTestInstruction',{subjectId:scholarShipTestSubjectId})
      setscholarShipTestInstructionBottomSheetVisible(true);
    }
    setbookmarkAndReportBottomSheet(false);
  };
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkQuestionId, setBookmarkQuestionId] = useState();

  useEffect(() => {
    const fetchData = async () => {
      const id = await AsyncStorage.getItem("studentId");
      setStudentIdForBookmark(id);
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (isBookmarked) {
      Toast.show({
        type: "success",
        text1: "",
        text2: "Question Bookmarked",
        position: "top",
      });
    }
  }, [isBookmarked]);

  const questionBookmark = async (quesId) => {
    console.log('quesId',quesId.questionIds[0])
    if (quesId) {
      setBookmarkQuestionId(quesId);
    }
    const accessToken = await AsyncStorage.getItem("accessToken");
    await bookmarkIndividualQuestions(accessToken, quesId)
      .then((res) => {
        console.log("res after bookamrk", res.data);
        setIsBookmarked(true);
        setbookmarkAndReportBottomSheet(false);
        setTimeout(() => {
          setIsBookmarked(false);
        }, 1000);
      })
      .catch((error) => {
        if (error.code === "invalid_grant") {
          console.log("Question Bookmarked", error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while Bookmarked Question");
        }
      });
  };

  const openReportQuestionBottomSheet = () => {
    setOpenQuestionReportBottomSheetVisible(true);
    setbookmarkAndReportBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={bookmarkAndReportbottomSheet}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "8%",
                },
              ]}
              onPress={oepnAssessmentInstructionsBottomSheet}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.assessment.viewInstructions}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  View instructions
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
                  marginTop: "3%",
                },
              ]}
              // onPress={() =>
              //   questionBookmark({
              //     questionIds: [questionIdForReportQuestion],
              //     studentId: studentIdForBookmark,
              //   })
              // }
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                {!bookmarkQuestionId ||
                !bookmarkQuestionId.questionIds.includes(
                  questionIdForReportQuestion
                ) ? (
                  <FontAwesome
                    name="bookmark-o"
                    size={24}
                    color="white"
                    style={{ marginRight: "5%" }}
                  />
                ) : (
                  <FontAwesome
                    name="bookmark"
                    size={24}
                    color="white"
                    style={{ marginRight: "5%" }}
                  />
                )}

                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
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
                  marginTop: "3%",
                },
              ]}
              onPress={openReportQuestionBottomSheet}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <MaterialCommunityIcons
                  name="block-helper"
                  size={24}
                  color="white"
                  style={{ marginRight: "5%" }}
                />
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  Report this question
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <Toast config={toastConfig} />
      </Modal>
      {type === "ASSESSMENT" && (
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
        setOpenQuestionReportBottomSheetVisible={
          setOpenQuestionReportBottomSheetVisible
        }
        openQuestionReportBottomSheetVisible={
          openQuestionReportBottomSheetVisible
        }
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
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  bottomSheetContent: {
    height: 300,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: "#2F2B3A",
    borderRadius: 20,
    alignSelf: "center",
    // marginTop: '3%'
  },
  // line: {
  //     borderBottomWidth: 1,
  //     borderBottomColor: '#fff',
  //     marginVertical: 10,
  //   },
  line: {
    position: "absolute",
    top: "70%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: "white",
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
    alignItems: "center",
  },
});
