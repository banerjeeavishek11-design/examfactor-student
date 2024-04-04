import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";

const ProgressBar = ({ percentage }) => {
  const { Layout, Images, Fonts } = useTheme();
  const progressWidth = `${percentage}%`;
  return (
    <View style={styles.progressBarContainer}>
      <View
        style={[
          Layout.display,
          Layout.row,
          Layout.justifyContentBetween,
          {
            position: "absolute",
            top: -25,
            width: "100%",
            // backgroundColor:'red',
          },
        ]}
      >
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightSmall,
            styles.progressText,
          ]}
        >
          Overall Progress
        </Text>
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightSmall,
            styles.progressText,
          ]}
        >{`${percentage}% Complete`}</Text>
      </View>

        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBar, { width: progressWidth }]} />
        </View>

    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  progressBarContainer: {
    width: "90%",
    height: 3,
    top: -70,
    backgroundColor: "#474752",
    // backgroundColor:'green',
    borderRadius: 5,
    position: "relative",
  },
  progressText: {
    color: Colors.white,
    fontFamily: "Poppins-Medium",
  },
  progressBarBackground: {
    flex: 1,
    borderRadius: 5,
    overflow: "hidden",
    // marginTop:-80
    // backgroundColor:'blue',
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#FF575F",

  },
});


