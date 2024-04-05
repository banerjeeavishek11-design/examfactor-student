import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "../../hooks";
import { Colors } from "../../theme/Variables";
import { useNavigation } from "@react-navigation/native";
import Concentrix from "../Concentrix/Concentrix";
import Progressbar from "../Progressbar/Progressbar";

const TestSubjectPreparednessCard = ({ item }) => {
  // console.log("item from card",item)
  const navigation = useNavigation();
  const { Layout, Images, Fonts } = useTheme();

  const handleImproveScore = (item) => {
    if(item?.enrolledProdCount === 0){
        navigation.navigate('AssessmentTab')
    }else if(item?.progressMockPercentage === 100){
        navigation.navigate('ReportTab')
    }else{
        navigation.navigate('AssessmentTab')
    }
  };
// console.log('item from test card',item)
  return (
    <View
      style={[
        styles.subjectAchieveScoreView,
        // Layout.fullWidth,
        { height: 240, width: "100%" },
      ]}
    >
      {/* <Text
        style={[
          Fonts.fontSizeLarge,
          Fonts.fontSizeExtraSmall,
          { color: Colors.white, marginTop: "5%" },
        ]}
      >
        {item ? item.subject : null}
      </Text> */}
      <View style={{ marginTop: "3%" }}>
        {/* <Concentrix scorePercentage={item ? item?.avgGivenMock.toFixed(2) : null} /> */}
        <Concentrix scorePercentage={75}/>

      </View>
      {/* <Progressbar percentage={item && item.progressMockPercentage !== undefined ? item.progressMockPercentage.toFixed(2) : "0"} /> */}
      <Progressbar percentage={60} />

      <TouchableOpacity style={{ top: "-22%" }} onPress={()=>handleImproveScore(item)}>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.buttonTextColor },
          ]}
        >
          {item?.progressMockPercentage === 100
            ? "VIEW REPORT"
            : item?.enrolledProdCount === 0
            ? "BUY MOCKS"
            : "ATTEMPT MOCKS"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TestSubjectPreparednessCard;

const styles = StyleSheet.create({
  subjectAchieveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    marginTop: "3%",
    alignItems: "center",
    paddingBottom: "4%",
  },
});
