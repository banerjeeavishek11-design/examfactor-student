import { StyleSheet, Text, View, Image } from "react-native";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { Header } from "../../components";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import BottomTabNavigator from "../../navigators/TabNavigator/BottomTabNavigator";
import LinearGradient from "react-native-linear-gradient";
import { ChangeYourCategoryBottomSheet } from "../../components";
import WebEngage from "react-native-webengage";
import { userActivity } from "../../utils/userActivity";
import analytics from "@react-native-firebase/analytics";

var webengage = new WebEngage();

const LandingPractice = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);

  useEffect(() => {
    // const tabPath = '/post-login/PracticeTab';
    // userActivity(tabPath);
  }, []);

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleStartChapterWise = () => {
    // await analytics().logEvent('practice_tools', {
    //   module_name: 'chapter wise',
    // });

    webengage.track("practice_tools", { module_name: "chapter wise" });
    navigation.navigate("ChapterWisePreparation");
  };

  const handleStartNeoJourney = () => {
    webengage.track("practice_tools", { module_name: "neo journey" });
    navigation.navigate("NEOJourney");
  };

  return (
    <View style={[Layout.container]}>
      <View style={{ backgroundColor: "#0D0D1B" }}>
        <Header
          openCategoryBottomSheet={openCategoryBottomSheet}
        />
      </View>
      <View style={[Layout.paddingForFullScreen]}>
        <ScrollView>
          {/* Practice */}
          <LinearGradient
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 0.0 }}
            colors={["#2E554E", "#22222D"]}
            style={[
              Layout.paddingForFullScreen,
              Layout.fullWidth,
              {
                height: "auto",
                borderRadius: 14,
                paddingLeft: 0,
                paddingRight: 0,
                paddingBottom: 0,
              },
            ]}
          >
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                { paddingLeft: "4%", paddingRight: "4%" },
              ]}
            >
              <Image
                style={{ width: 54, height: 54 }}
                source={Images.practiceJourney.chapterWise}
                resizeMode="contain"
              />
            </View>
            <View
              style={{ marginTop: "3%", paddingLeft: "4%", paddingRight: "4%" }}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Home Work
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    opacity: Opacity.opacity,
                  },
                ]}
              >
                Learning Paths : Step-by-step paths to mastery
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={1}
              style={[
                styles.enrollBtn,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                Layout.paddingForCard,
                { backgroundColor: Colors.CardBackgroundColor },
              ]}
              onPress={handleStartChapterWise}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonBackgroundColor },
                ]}
              >
                START HOME WORK
              </Text>
              <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
            </TouchableOpacity>
          </LinearGradient>

          {/* Neo Journey */}
          <LinearGradient
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 0.0 }}
            colors={["#2F406D", "#22222D"]}
            style={[
              Layout.paddingForFullScreen,
              Layout.fullWidth,
              {
                height: "auto",
                borderRadius: 14,
                paddingLeft: 0,
                paddingRight: 0,
                paddingBottom: 0,
                marginTop: 20,
              },
            ]}
          >
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                { paddingLeft: "4%", paddingRight: "4%" },
              ]}
            >
              <Image
                style={{ width: 78, height: 78 }}
                source={Images.practiceJourney.neoJourney}
                resizeMode="contain"
              />
              {/* <View style={{ alignItems: 'flex-end' }}>
                <View
                  style={[
                    {
                      justifyContent: 'center',
                      backgroundColor: '#4A4A5A',
                      width: 120,
                      height: 25,
                      borderRadius: 3,
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.white,
                        textAlign: 'center',
                        justifyContent: 'center',
                        top: 1,
                      },
                    ]}
                  >
                    CRASH COURSE
                  </Text>
                </View>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.progresJourneyCardBorderColor },
                  ]}
                >
                  Customized for exam due in May'23
                </Text>
              </View> */}
            </View>
            <View
              style={{ marginTop: "3%", paddingLeft: "4%", paddingRight: "4%" }}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Diagnostic buddy!
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Knowledge tracing AI tool to access your exam preparedness
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.enrollBtn,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                Layout.paddingForCard,
                { backgroundColor: Colors.CardBackgroundColor },
              ]}
              onPress={handleStartNeoJourney}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonBackgroundColor },
                ]}
              >
                START DIAGNOSTIC TEST
              </Text>
              <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      </View>
      <ChangeYourCategoryBottomSheet
        setchangeYourCategoryBottomsheetVisible={
          setchangeYourCategoryBottomsheetVisible
        }
        changeYourCategoryBottomsheetVisible={
          changeYourCategoryBottomsheetVisible
        }
      />
    </View>
  );
};

export default LandingPractice;

const styles = StyleSheet.create({
  enrollBtn: {
    width: "100%",
    height: 55,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    marginTop: "4%",
  },
});
