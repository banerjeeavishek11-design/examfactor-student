import React, { useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  TextInput,
  KeyboardAvoidingView,
  ActivityIndicator,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import PrimaryGradient from "../LinearGradient/PrimaryGradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { reportIndividualQuestions } from "../../services/reportQuestionService";
import ReportReviewBottomSheet from "./ReportReviewBottomSheet";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";
import Toast from "react-native-toast-message";
import { toastConfig } from "../../utils/toast.config";

const lessThanThreeStarOptions = [
  { id: 1, name: "Question confusing", isChecked: false },
  { id: 2, name: "Invalid information", isChecked: false },
  { id: 3, name: "Out of syllabus", isChecked: false },
  { id: 4, name: "Wrong option", isChecked: false },
  { id: 5, name: "Solution insufficient/confusing", isChecked: false },
  { id: 6, name: "Solution incorrect", isChecked: false },
];

const ReportQuestionBottomSheet = (props) => {
  const navigation = useNavigation();
  const {
    setOpenQuestionReportBottomSheetVisible,
    openQuestionReportBottomSheetVisible,
    assessmentId,
    type,
    questionIdForReportQuestion,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [comment, setComment] = useState("");
  const [selectedIssues, setSelectedIssues] = useState([]);
  const [reportReviewBottomSheet, setReportReviewBottomSheet] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleSelection = (name) => {
    if (selectedIssues.includes(name)) {
      // If the item is already selected, remove it
      setSelectedIssues((prevSelected) =>
        prevSelected.filter((item) => item !== name)
      );
    } else {
      // If the item is not selected, add it
      setSelectedIssues((prevSelected) => [...prevSelected, name]);
    }
  };

  const submitReport = async (values) => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    await reportIndividualQuestions(accessToken, values)
      .then((res) => {
        console.log("resultaftersubmit", res.data);
        setOpenQuestionReportBottomSheetVisible(false);
        setSelectedIssues([]);
        setReportReviewBottomSheet(true);
        setComment("");
        setIsLoading(false);
      })
      .catch((error) => {
        console.log("errorFromQuestionReport", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while report question");
          setIsLoading(false);
        }
      });
  };

  const handleSlideDown = () => {
    setOpenQuestionReportBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={openQuestionReportBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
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
                <Text>-</Text>
              </TouchableOpacity>
            </View>
            <View>
              <View style={{ marginTop: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Please select the type of issue?
                </Text>
              </View>

              <View style={{ marginTop: "8%" }}>
                <View
                  style={{
                    flexDirection: "column",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "center",
                      flexWrap: "wrap",
                      rowGap: 10,
                      columnGap: 10,
                      marginBottom: 10,
                    }}
                  >
                    {lessThanThreeStarOptions.map((ele) => (
                      <TouchableOpacity
                        key={ele.id}
                        style={{
                          backgroundColor: Colors.CardBackgroundColor,
                          // 48% to leave some space between buttons
                          height: 42,
                          paddingHorizontal: 12,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          borderRadius: 4,
                          borderWidth: 2,
                          borderColor: selectedIssues.includes(ele.name)
                            ? Colors.buttonBackgroundColor
                            : "transparent",
                        }}
                        onPress={() => toggleSelection(ele.name)}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            Layout.textAlignCenter,
                            {
                              color: selectedIssues.includes(ele.name)
                                ? Colors.buttonBackgroundColor
                                : "#7A7A82",
                            },
                          ]}
                        >
                          {ele.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    styles.inputField,
                    { paddingHorizontal: 10, marginTop: "5%", height: 90 },
                  ]}
                >
                  <TextInput
                    style={[
                      Layout.fullWidth,
                      Layout.justifyContentCenter,
                      Fonts.textCenter,
                      Fonts.fontSizeExtraSmall,
                      {
                        color: Colors.inputFieldTextColor,
                        textAlign: "left",
                        paddingLeft: "0%",
                        minHeight: 70,
                        verticalAlign: "top",
                      },
                    ]}
                    placeholder="Add Comment"
                    placeholderTextColor="#7A7A82"
                    multiline={true}
                    value={comment}
                    onChangeText={(text) => setComment(text)}
                  />
                </View>

                <TouchableOpacity
                  style={styles.buttonContainer}
                  // onPress={() =>
                  //   submitReport({
                  //     questionId: questionIdForReportQuestion,
                  //     functionPoint: type,
                  //     functionPointId: assessmentId,
                  //     reportReasonType: selectedIssues,
                  //     comment: comment,
                  //   })
                  // }
                  disabled={selectedIssues.length === 0}
                >
                  <PrimaryGradient
                    styleProp={[
                      styles.button,
                      { opacity: selectedIssues.length === 0 ? 0.5 : 1 },
                    ]}
                  >
                    {isLoading ? (
                      <ActivityIndicator size="large" color={Colors.black} />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        SUBMIT
                      </Text>
                    )}
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
        <Toast config={toastConfig} />
      </Modal>
      <ReportReviewBottomSheet
        reportReviewBottomSheet={reportReviewBottomSheet}
        setReportReviewBottomSheet={setReportReviewBottomSheet}
      />
    </View>
  );
};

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
    // height: 450,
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
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "5%",
  },
  text: {
    textAlign: "center",
    color: "white",
  },
  buttonContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    padding: 10,
    paddingTop: 11,
    width: "100%",
    borderRadius: 9,
    alignItems: "center",
    marginTop: "5%",
  },
  inputField: {
    height: 100,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
});

export default ReportQuestionBottomSheet;
