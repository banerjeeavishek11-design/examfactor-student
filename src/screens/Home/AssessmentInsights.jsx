import { StyleSheet, Text, View, Image } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import { assessmentInsights } from "./AssessmentInsightsDetails";
import { ScrollView } from "react-native-gesture-handler";
import { userActivity } from "../../utils/userActivity";

const AssessmentInsights = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();

  const newData = [
    {
      id: 1
    },
    {
      id: 2
    }
  ]
  // const { mySubjectInsight } = route.params;
  // console.log("mySubjectInsight", mySubjectInsight);
  // const assessmentType = mySubjectInsight.map((val) => val.productName);
  // const uniqueAssessmentType = Array.from(new Set(assessmentType));

  // useEffect(() => {
  //   const tabPath = `/post-login/HomeTab/SubjectInsights/TestInsights`;
  //   userActivity(tabPath);
  // }, []);

  // const newData = uniqueAssessmentType.map((val) => {
  //   const assessmentData = mySubjectInsight
  //     .filter((ele) => ele.productName === val)
  //     .map((res) => {
  //       return {
  //         assessmentName: res.assessmentName,
  //         subtitle: res.subtitle,
  //         content: res.content,
  //         percentage: res.percentage,
  //         score: res.score,
  //         fullMark: res.fullMark,
  //         id: res.id,
  //         assessmentId: res.assessmentId,
  //         testEndTimeStamp: res.testEndTimeStamp,
  //       };
  //     });
  //   return {
  //     assessmentType: val,
  //     assessmentData,
  //   };
  // });
  // console.log("newData", newData);

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const goToReportScreen = (sessionId, assessmentId, studentScore) => {
    console.log("studentScore", assessmentId, studentScore);
    if (sessionId) {
      navigation.navigate("ReportScreen", {
        sessionId,
        assessmentId,
        studentScore,
      });
    }
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "0%" }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex" },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: "3%" },
                ]}
              >
                School Work Insights (Physics)
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      {newData?.length ? (
        <ScrollView>
          <View style={[Layout.paddingForFullScreen, { paddingTop: "2%" }]}>
            {newData?.map((ele, i) => (
              <View key={ele.id} style={{ paddingTop: "2%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Science  -  Thermodynamics
                  {/* {ele?.assessmentType || "-"} */}
                </Text>
                {/* {ele.assessmentData?.map((item) => {

                  const timestamp = item?.testEndTimeStamp;

                  const date = new Date(timestamp);

                  const formattedDate = new Intl.DateTimeFormat("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",

                  }).format(date);


                  const hour = date.getHours();
                  const minute = date.getMinutes();
                  const second = date.getSeconds();

                  return (
                    <View
                      key={item.id}
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.autoHeight,
                        {
                          backgroundColor: Colors.black,
                          borderRadius: 12,
                          marginTop: "2%",
                        },
                      ]}
                    >
                      <View style={{ width: "95%" }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          {item?.assessmentName || "-"}
                        </Text>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginTop: "2%",
                            fontFamily: "Poppins-Italic",
                            opacity: Opacity.opacity,
                          },
                        ]}
                      >
                        Completed on {formattedDate || "-"}
                      </Text>

                      <View style={styles.box}>
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.justifyContentBetween,
                            { paddingHorizontal: 10, top: "4%" },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                           
                            Accuracy Percentage
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {Math.round(item?.percentage * 100) / 100 || "0.00"}
                            %
                          </Text>
                        </View>
                        <View style={styles.line} />
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.justifyContentBetween,
                            { paddingHorizontal: 10, top: "13%" },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Score
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightTiny,
                              { color: Colors.white },
                            ]}
                          >
                            {item?.score || "0"}/{item.fullMark || "-"}
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        onPress={() =>
                          goToReportScreen(
                            item?.id,
                            item?.assessmentId,
                            item?.score
                          )
                        }
                      >
                        <View
                          style={[
                            Layout.row,
                            Layout.alignItemsCenter,
                            { marginTop: "4%" },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              Layout.textAlignCenter,
                              { color: Colors.seeAllTextColor },
                            ]}
                          >
                            View Complete Report{" "}
                          </Text>
                          <Image
                            style={{ width: 7, height: 9 }}
                            source={Images.assessment.seeAllArrow}
                            resizeMode={"contain"}
                          />
                        </View>
                      </TouchableOpacity>
                    </View>
                  );
                })} */}
                <View
                  key={ele.id}
                  style={[
                    Layout.fullWidth,
                    Layout.paddingForCard,
                    Layout.autoHeight,
                    {
                      backgroundColor: Colors.black,
                      borderRadius: 12,
                      marginTop: "2%",
                    },
                  ]}
                >
                  <View style={{ width: "95%" }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      {/* {item?.assessmentName || "-"} */}
                      Assesment Name
                    </Text>
                  </View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        marginTop: "2%",
                        fontFamily: "Poppins-Italic",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    Completed on 25th Feb
                  </Text>

                  <View style={styles.box}>
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        { paddingHorizontal: 10, top: "4%" },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        {/* {item?.content || "Accuracy Percentage"} */}
                        Accuracy Percentage
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        {/* {Math.round(item?.percentage * 100) / 100 || "0.00"} */}
                        82 %
                      </Text>
                    </View>
                    <View style={styles.line} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        { paddingHorizontal: 10, top: "13%" },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Score
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        {/* {item?.score || "0"}/{item.fullMark || "-"} */}
                        82/100
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    // onPress={() =>
                    //   goToReportScreen(
                    //     item?.id,
                    //     item?.assessmentId,
                    //     item?.score
                    //   )
                    // }
                    onPress={() => navigation.navigate('ReportScreen')}
                  >
                    <View
                      style={[
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: "4%" },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          Layout.textAlignCenter,
                          { color: Colors.seeAllTextColor },
                        ]}
                      >
                        View Complete Report{" "}
                      </Text>
                      <Image
                        style={{ width: 7, height: 9 }}
                        source={Images.assessment.seeAllArrow}
                        resizeMode={"contain"}
                      />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.white, textAlign: "center" },
            ]}
          >
            No Data Available
          </Text>
        </View>
      )}
    </View>
  );
};

export default AssessmentInsights;

const styles = StyleSheet.create({
  box: {
    width: "100%",
    height: 100,
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 10,
    position: "relative",
    marginTop: "5%",
  },
  line: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    borderBottomColor: "white",
    marginHorizontal: -1,
  },
});
