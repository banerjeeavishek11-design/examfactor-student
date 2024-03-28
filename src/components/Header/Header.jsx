import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCoin } from "../../services/coinService";
import { storeAllCoin } from "../../store/coinStore";
import { useDispatch } from "react-redux";
import { notifyMessage } from "../../utils/error-toast-API";

const Header = ({ goToCoinScreen, openCategoryBottomSheet, refresh }) => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const coinVal = useSelector((state) => state.coinStore.coinContainer);

  useEffect(() => {
    // getAllCoin();
  }, []);

  // useEffect(() => {
  //   if (refresh) {
  //     // getAllCoin();
  //   }
  // }, [refresh]);

  // const examName = selectedGoals[0].exams[0].exam;
  // const capitalizedExamName =
  //   examName?.charAt(0).toUpperCase() + examName?.slice(1).toLowerCase();

  const getAllCoin = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getCoin(accessToken)
      .then((res) => {
        const currentBalance = res.data.currentBalance;
        console.log("coin balance", currentBalance);
        dispatch(storeAllCoin(currentBalance));
      })
      .catch(async (error) => {
        console.log("errorfromCoin", error);
        if (error?.response?.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          await AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching prices");
        }
      });
  };

  const handleOpenDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const goToNotificationScreen = () => {
    navigation.navigate("NotificationTab");
  };

  return (
    <View style={[Layout.paddingForFullScreen]}>
      <View
        style={[
          Layout.rowHCenter,
          Layout.justifyContentBetween,
          Layout.display,
          { width: "100%" },
        ]}
      >
        <View>
          {/* <TouchableOpacity onPress={openCategoryBottomSheet}>
            <View style={[Layout.rowHCenter]}>
              {selectedGoals.length ? (
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightRegular,
                    {
                      color: Colors.white,
                      maxWidth: 200,
                      minWidth: 130,
                    },
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {selectedGoals[0].categoryName} {examName}
                </Text>
              ) : null}
              <Image
                style={{
                  width: 12,
                  height: 8,
                  top: -3,
                  marginLeft: 5,
                }}
                source={Images.loginScreenImage.dropdown}
                resizeMode={'contain'}
              />
            </View>
          </TouchableOpacity> */}
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightRegular,
              {
                color: Colors.white,
                maxWidth: 200,
                minWidth: 130,
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            CBSE Class IX
          </Text>
        </View>
        <View
          style={[
            Layout.rowHCenter,
            Layout.justifyContentBetween,
            Layout.display,
          ]}
        >
          <TouchableOpacity
            style={{ borderColor: "transparent", borderWidth: 1 }}
            onPress={goToNotificationScreen}
            // onPress={()=> Alert("Go to notifications")}
          >
            <View style={[styles.container]}>
              <View style={styles.badge}>
                {/* <Text style={styles.badgeText}>{coinVal}</Text> */}
              </View>
              <Image
                style={styles.icon}
                source={Images.header.notification}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleOpenDrawer()}>
            <Image
              style={{ width: 23, height: 22 }}
              source={Images.header.user}
              resizeMode={"contain"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: "#22222F",
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    borderWidth: 1,
    borderColor: "#22222F",
  },
  activeButton: {
    borderColor: "#27D4FA",
  },
  buttonText: {
    color: "#94939B",
  },
  activeButtonText: {
    color: "#27D4FA",
  },
  container: {
    flexDirection: "column",
    alignItems: "center",
  },
  icon: {
    width: 30,
    height: 30,
    marginTop: "-10%",
    marginRight: "5%",
  },
  badge: {
    backgroundColor: "#F63434",
    width: 8,
    height: 8,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    top: 10,
    left: 8,
    zIndex: 5,
    position: "relative",
  },
  badgeText: {
    fontSize: 5,
    fontWeight: "600",
    color: "white",
  },
});
