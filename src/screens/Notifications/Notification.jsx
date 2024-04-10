import {
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { ScrollView } from "react-native-gesture-handler";
import subjectlistwithAll from "../../data/subjectlistwithAll";
import todo from "../../data/todo";
import NotificationToDoTab from "../../navigators/TabNavigator/NotificationToDoTab";
import NotificationCompletedTab from "../../navigators/TabNavigator/NotificationCompletedTab";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

const Tab = createMaterialTopTabNavigator();
const S = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "black",
    alignItems: "center",
    marginTop: "5%",
    width: "100%",
  },
});

const Notification = (props) => {
  console.log("first", props);
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [selectedSubject, setSelectedSubject] = useState();
  const scrollViewRef = useRef(null);

  const [selectedTab, setSelectedTab] = useState("Home Work");

  useEffect(() => {
    if (selectedSubject?.subjectId) {
    }
  }, [selectedSubject]);

  const onSearchChapters = (search) => {
    setSearchText(search);
    const searchItem = todo.filter((val) =>
      val.chapter.toLowerCase().includes(search.toLowerCase())
    );
    const searchItemLocked = todo.filter((val) =>
      val.chapter.toLowerCase().includes(search.toLowerCase())
    );
    setChapterList(searchItem);
  };

  return (
    <View>
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.rowHCenter,
            Layout.justifyContentBetween,
            Layout.display,
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  top: -1,
                  tintColor: Colors.streakTextColor,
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
                Notifications
              </Text>
            </View>
          </TouchableOpacity>

          <Image
            style={{
              width: 20,
              height: 20,
              top: -1,
              tintColor: Colors.streakTextColor,
            }}
            source={Images.header.calender}
            resizeMode={"contain"}
          />
        </View>

        <ScrollView
          ref={scrollViewRef}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          <View
            style={{
              paddingBottom: "2%",
              marginTop: 10,
              marginBottom: 5,
              flexDirection: "row",
            }}
          >
            {subjectlistwithAll.map((ele, i) => (
              <TouchableOpacity
                key={ele.subjectId}
                style={[
                  styles.button,
                  {
                    borderColor: Colors.buttonBorderColor,
                    borderWidth: i === 0 ? 1 : 0,
                  },
                ]}
              >
                <Text
                  style={[
                    i === 0 ? styles.activeButton : styles.buttonText,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  {ele.subject}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <View
          style={{
            marginTop: "4%",
            paddingBottom: "4%",
          }}
        >
          {/* <Text style={{ color: "white", fontSize: 20, textAlign: "center" }}>
            Here Home Work and Class Work Tab
          </Text> */}
          <View style={[Layout.rowCenter, { alignSelf: "center" }]}>
            <Pressable
              style={{
                backgroundColor:
                  selectedTab == "Home Work" ? Colors.textGray400 : null,
                borderColor: Colors.textGray400,
                borderWidth: 1,
                padding: 7,
              }}
              onPress={() => {
                setSelectedTab("Home Work");
                console.log("CHANGED TO HOME WORK");
              }}
            >
              <Text
                style={[Fonts.fontSizeTiny,{
                  color:
                    selectedTab == "Home Work"
                      ? Colors.toptabbuttontextColor
                      : Colors.white,
                }]}
              >
                Home Work
              </Text>
            </Pressable>
            <Pressable
              style={{
                backgroundColor:
                  selectedTab == "Class Work" ? Colors.textGray400 : null,
                borderColor: Colors.textGray400,
                borderWidth: 1,
                padding: 7,
              }}
              onPress={() => {
                setSelectedTab("Class Work");
                console.log("CHANGED TO CLASS WORK");
              }}
            >
              <Text
                style={[Fonts.fontSizeTiny,{
                  color:
                    selectedTab == "Class Work"
                      ? Colors.toptabbuttontextColor
                      : Colors.white,
                }]}
              >
                Class Work
              </Text>
            </Pressable>
          </View>
        </View>

        {/* TopTabNavigatorCode */}
        <View
          style={{
            alignItems: "center",
          }}
        >
          <View style={[S.container]}>
            <Pressable
              style={[
                Layout.justifyContentCenter,
                Layout.alignItemsCenter,
                { width: "50%" },
                props.state.index !== 0 && {
                  borderBottomWidth: 4,
                  borderBottomColor: Colors.CardBackgroundColor,
                },
              ]}
              onPress={() => {
                props.navigation.jumpTo("NotificationToDoTab");
              }}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.textCenter,
                  {
                    fontWeight: props.state.index === 0 ? "700" : "500",
                    color:
                      props.state.index === 0
                        ? Colors.buttonBorderColor
                        : Colors.white,
                    lineHeight: 18,
                    borderBottomWidth: props.state.index === 0 ? 2 : 0,
                    borderBottomColor: Colors.buttonBorderColor,
                    width: "100%",
                    paddingBottom: 5,
                  },
                ]}
              >
                ToDo
              </Text>
            </Pressable>
            <Pressable
              style={[
                Layout.justifyContentCenter,
                Layout.alignItemsCenter,
                { width: "50%" },
                props.state.index !== 1 && {
                  borderBottomWidth: 4,
                  borderBottomColor: Colors.CardBackgroundColor,
                },
              ]}
              onPress={() => {
                props.navigation.jumpTo("NotificationCompletedTab");
              }}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.textCenter,
                  {
                    fontWeight: props.state.index === 1 ? "700" : "500",
                    color:
                      props.state.index === 1
                        ? Colors.buttonBorderColor
                        : Colors.white,
                    lineHeight: 18,
                    borderBottomWidth: props.state.index === 1 ? 2 : 0,
                    borderBottomColor: Colors.buttonBorderColor,
                    width: "100%",
                    paddingBottom: 5,
                  },
                ]}
              >
                Completed
              </Text>
            </Pressable>
          </View>
        </View>
        {/* TopTabNavigatorCode */}
      </View>
    </View>
  );
};

const NotificationTopTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <Notification {...props} />}
    >
      <Tab.Screen name="NotificationToDoTab" component={NotificationToDoTab} />
      <Tab.Screen
        name="NotificationCompletedTab"
        component={NotificationCompletedTab}
      />
    </Tab.Navigator>
  );
};

export default NotificationTopTabNavigator;

const styles = StyleSheet.create({
  loader: {
    marginTop: "50%",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    marginLeft: 0,
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  divider: {
    height: 1,
    backgroundColor: "#0B0B18",
  },
});
