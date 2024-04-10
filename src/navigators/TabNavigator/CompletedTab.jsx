import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "../../hooks";

const CompletedTab = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  return (
    <View style={[Layout.paddingForFullScreen,{paddingTop:'0%'}]}>
      <Text style={{ color: "white" }}>CompletedTab</Text>
    </View>
  );
};

export default CompletedTab;

const styles = StyleSheet.create({});
