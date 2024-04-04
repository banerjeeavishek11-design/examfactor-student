import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { HeaderCoin, PrimaryGradient } from "../../components";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCoupon } from "../../store/coupons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getActiveCoupon,
  getCouponByStudent,
} from "../../services/couponService";
import { notifyMessage } from "../../utils/error-toast-API";
import Toast from "react-native-toast-message";

const CouponsScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { coupons, productId, productPrice } = useRoute().params;
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [couponCode, setCouponCode] = useState("");
  const [isButtonDisabled, setButtonDisabled] = useState(true);
  const [couponList, setCouponList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const coinCount = useSelector((state) => state.coinStore.coinContainer);
  const selectedCoupon = useSelector((state) => state.coupon.couponDetails);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  useEffect(() => {
    getAllCoupons();
  }, []);

  useEffect(() => {
    if (couponList.length && selectedCoupon) {
      const index = couponList.findIndex(
        (val) => val.code === selectedCoupon.code
      );
      if (index !== -1) handleSelectedCoupon(index);
    }
  }, [couponList]);

  const getAllCoupons = async () => {
    setIsLoading(true);
    const studentId = await AsyncStorage.getItem("studentId");
    const accessToken = await AsyncStorage.getItem("accessToken");
    const categoryId = selectedGoals[0].categoryName;
    const examId = selectedGoals[0].exams[0].examId;

    const studentCouponParams = {
      studentId,
      productId,
      categoryId,
      examId,
      couponTypes: "SPECIFIC_DISCOUNT",
      couponTypes: "SCHOLARSHIP_DISCOUNT",
    };

    const activeCouponParams = {
      categoryId,
      examId,
      couponType: "GENERAL_DISCOUNT",
    };

    try {
      const studentCoupon = await getCouponByStudent(
        accessToken,
        studentCouponParams
      );
      const activeCoupon = await getActiveCoupon(
        accessToken,
        activeCouponParams
      );
      console.log("Student Coupon", studentCoupon.data);
      console.log("Active coupon", activeCoupon.data);
      setCouponList([...coupons, ...studentCoupon.data, ...activeCoupon.data]);
      setIsLoading(false);
    } catch (error) {
      console.log("coupons screen error", error);
      setIsLoading(false);
      if (error.code === "invalid_grant") {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while fetching coupon details");
      }
    }
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    const index = couponList.findIndex((val) => val.code === couponCode);
    if (index === -1) {
      Toast.show({
        type: "info",
        text1: `${couponCode} coupon not found`,
        position: "bottom",
      });
    } else if (
      productPrice < couponList[index].discountValue.minimumCartValue
    ) {
      Toast.show({
        type: "info",
        text1: `${couponCode} cannot apply`,
        text2: `Product price should be greater than ₹${couponList[index].discountValue.minimumCartValue}`,
        position: "bottom",
      });
    } else {
      Toast.show({
        type: "success",
        text1: `${couponCode} applied`,
        position: "bottom",
      });
      handleSelectedCoupon(index);
    }
  };

  const handleSelectedCoupon = (index) => {
    setSelectedIndex(index);
    dispatch(setSelectedCoupon(couponList[index]));
  };

  const handleRemoveCoupon = () => {
    setSelectedIndex(-1);
    dispatch(setSelectedCoupon(null));
  };

  const onTextChange = (val) => {
    setCouponCode(val);
    setButtonDisabled(val === "");
  };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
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
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { display: "flex" },
                ]}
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
                    { color: Colors.streakTextColor, marginLeft: "4%" },
                  ]}
                >
                  Coupon
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.alignItemsCenter,
              styles.inputField,
              {
                paddingLeft: 10,
                marginTop: 20,
              },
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
                  width: "72%",
                },
              ]}
              placeholder="Enter coupon code"
              placeholderTextColor="#94939B"
              onChangeText={onTextChange}
            />
            <TouchableOpacity
              style={[styles.button, { opacity: isButtonDisabled ? 0.5 : 1 }]}
              onPress={handleApplyCoupon}
              disabled={isButtonDisabled}
            >
              <PrimaryGradient styleProp={[styles.button]}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText, top: 1 },
                  ]}
                >
                  APPLY
                </Text>
              </PrimaryGradient>
            </TouchableOpacity>
          </View>
          {couponList.length > 0 && (
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "10%",
                },
              ]}
            >
              AVAILABLE COUPONS
            </Text>
          )}
          <ScrollView>
            {couponList.length === 0 ? (
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.textGray, marginTop: "50%" },
                ]}
              >
                No Available Coupons
              </Text>
            ) : (
              couponList.map((val, idx) => (
                <View
                  key={val.code}
                  style={[
                    Layout.fullWidth,
                    Layout.paddingForCard,
                    Layout.row,
                    Layout.justifyContentBetween,
                    {
                      // height: 86,
                      borderRadius: 14,
                      backgroundColor: Colors.CardBackgroundColor,
                      marginTop: "4%",
                      opacity:
                        productPrice >= val.discountValue.minimumCartValue
                          ? 1
                          : 0.5,
                    },
                  ]}
                >
                  <View
                  // style={{ width: "88%" }}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightTiny,
                        { color: Colors.white },
                      ]}
                    >
                      {val.code}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightTiny,
                        {
                          color: Colors.white,
                          marginTop: "4%",
                          opacity: Opacity.opacity,
                        },
                      ]}
                    >
                      {`Minimum cart value ${val?.discountValue?.minimumCartValue}`}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightTiny,
                        {
                          color: Colors.white,
                          marginTop: "4%",
                          opacity: Opacity.opacity,
                        },
                      ]}
                    >
                      {`Get flat ${val?.discountValue?.discountValue}% off up to ${val?.discountValue?.maximumDiscountedAmount}`}
                    </Text>
                  </View>
                  <View style={[Layout.justifyContentCenter]}>
                    {selectedIndex === idx ? (
                      <TouchableOpacity onPress={() => handleRemoveCoupon(idx)}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.buttonTextColor },
                          ]}
                        >
                          REMOVE
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        disabled={
                          productPrice < val.discountValue.minimumCartValue
                        }
                        onPress={() => handleSelectedCoupon(idx)}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.buttonTextColor },
                          ]}
                        >
                          APPLY
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default CouponsScreen;

const styles = StyleSheet.create({
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
  button: {
    height: 32,
    width: 86,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
