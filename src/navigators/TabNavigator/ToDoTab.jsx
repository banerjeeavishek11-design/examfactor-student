import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import AntDesign from "react-native-vector-icons/AntDesign";
import Fontisto from "react-native-vector-icons/Fontisto";
import { CommonButton } from "../../theme";
import { useTheme } from "../../hooks";
import todo from "../../data/todo";
import { Colors } from "../../theme/Variables";
import { useNavigation, useRoute } from "@react-navigation/native";


const ToDoTab = () => {
  const navigation = useNavigation();

  const { Layout, Images, Fonts, Common } = useTheme();
  const [chapterList, setChapterList] = useState(todo);

  const handleChapterSelect = (chaperDetails, chapterName) => {
    // navigation.navigate("CurrentChapters");
    navigation.navigate("CurrentChapters", {
      // chapterId: chapter.chapterid,
      chaperDetails,
      chapterName,
      // Add any other data you want to pass
    });
    //   webengage.track("assessment_initiated", {
    //     chapter_name: chapterName,
    //     course_name: chapter.subjectId,
    //     course_url: "",
    //     time: new Date(),
    //   });
  };

  return (
    <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: '10%' }}>
        <View>
          {chapterList.map((ele, i) => (
            <View
              key={ele.chapterid}
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  height: "auto",
                  borderRadius: 4,
                  backgroundColor: Colors.CardBackgroundColor,
                  marginTop: "2%",
                  paddingBottom: '4%',
                  marginBottom:'1%'
                  // backgroundColor:'red'
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "100%", },
                ]}
              >
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightRegular,
                      { color: Colors.white },
                    ]}
                  >{`C${i + 1}: ${ele.chapter}`}</Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >{`Estimate time:${ele.time}`}</Text>
                </View>

                <TouchableOpacity
                  onPress={() =>
                    handleChapterSelect(
                      ele.chapterchildren,
                      `C${i + 1}: ${ele.chapter}`
                    )
                  }
                >
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                </TouchableOpacity>
              </View>

              {ele.chapterchildren &&
                ele.chapterchildren.map((el, i) => {
                  let topicBackgroundColor;
                  switch (el.status) {
                    case "Recently Activated":
                      topicBackgroundColor = "#3DD598";
                      topicColor = "#09070E";
                      break;
                    case "Reminded":
                      topicBackgroundColor = "#D6872A";
                      topicColor = "#FFFFFF";
                      break;
                    case "Pending":
                      topicBackgroundColor = "#EB5E21";
                      topicColor = "#FFFFFF";
                      break;
                    default:
                      topicBackgroundColor = "#09070E";
                  }

                  return (
                    <View
                      key={el.topicid}
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        {
                          marginTop: "4%",
                          marginBottom: 8,
                          height: "auto",
                          borderRadius: 4,
                          backgroundColor: "#09070E",
                          position: "relative",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Topic: {el.topicname}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.streakTextColor },
                        ]}
                      >
                        {el.timestatus}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightRegular,
                          {
                            marginBottom: 4,
                            paddingHorizontal: 5,
                            borderRadius: 4,
                            backgroundColor: topicBackgroundColor,
                            color: topicColor,
                            position: "absolute",
                            top: -10,
                            left: 10,
                          },
                        ]}
                      >
                        {el.status}
                      </Text>
                    </View>
                  );
                })}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default ToDoTab;

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: "#0B0B18",
  },
});
