import { StyleSheet, Text, View, Image } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { MakepaymentBottomSheet, HeaderCoin } from "../../components";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useSelector } from "react-redux";
import { saveOrdersAfterPay } from "../../services/orderService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { notifyMessage } from "../../utils/error-toast-API";

const PayNowScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [isChecked, setIsChecked] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [usedCoin, setUsedCoin] = useState(0);
  const [totalAmount, setTotalAmount] = useState([]);
  const { keyFeature, coupons, price, productId, month } = useRoute().params;
  const selectedCoupon = useSelector((state) => state.coupon.couponDetails);
  const coinCount = useSelector((state) => state.coinStore.coinContainer);
  const perMonthAmount = price / month;
  const monthlyAmount = Math.ceil(perMonthAmount * 100) / 100;

  useEffect(() => {
    if (selectedCoupon) {
      const discountedValue =
        price * (selectedCoupon.discountValue.discountValue / 100);
      const discount =
        discountedValue > selectedCoupon.discountValue.maximumDiscountedAmount
          ? selectedCoupon.discountValue.maximumDiscountedAmount
          : discountedValue;
      setCouponDiscount(discount);
    } else {
      setCouponDiscount(0);
    }
  }, [selectedCoupon]);

  useEffect(() => {
    setTotalAmount(price);
  }, []);

  useEffect(() => {
    let total = price;
    if (selectedCoupon && couponDiscount) {
      const temp = total - couponDiscount;
      total = temp > 0 ? temp : 0;
    }
    if (isChecked && coinCount) {
      if (coinCount > total) {
        setUsedCoin(total);
      } else {
        setUsedCoin(coinCount);
      }
      const temp = total - coinCount;
      total = temp > 0 ? temp : 0;
    } else {
      setUsedCoin(0);
    }
    setTotalAmount(total);
  }, [isChecked, couponDiscount]);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleToggle = () => {
    setIsChecked(!isChecked);
  };

  const handleSwitchPlan = () => {
    setPaymentModal(true);
  };

  const handleApplyCoupon = () => {
    navigation.navigate("CouponsScreen", {
      coupons,
      productId,
      productPrice: price,
    });
  };

  const handleBuyNow = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const orderDetails = {
      couponId: selectedCoupon?.id ? selectedCoupon.id : "",
      orderItems: [
        {
          type: "PRODUCT",
          id: productId,
          quantity: 1,
        },
      ],
      paymentGateway: "CCAVENUE",
      redeemCoin: usedCoin,
      redirectUrl: "examfactor://PaymentCompleted",
    };
    console.log("saveOrdersAfterPay", orderDetails);
    await saveOrdersAfterPay(accessToken, orderDetails)
      .then((res) => {
        console.log("savePurchasedProductAfterPay", res.data);
        navigation.navigate("PaymentGateway", {
          payment: res.data,
        });
      })
      .catch((error) => {
        console.log("saveOrdersAfterPay error", error);
        if (error?.response?.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while saving order");
        }
      });
  };

  return (
    <View style={[Layout.container]}>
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
                Make Payment
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "5%" },
          ]}
        >
          YOUR PLAN
        </Text>
        <View
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            Layout.justifyContentCenter,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              marginTop: "3%",
            },
          ]}
        >
          <View
            style={[
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
            ]}
          >
            <View>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                ₹ {price ? price : 0}
              </Text>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                {month ? month : 0} months (₹{monthlyAmount}/month)
              </Text>
            </View>

            <TouchableOpacity onPress={handleSwitchPlan}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor, marginRight: 5 },
                ]}
              >
                Switch Plan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "5%" },
          ]}
        >
          COUPON CODE
        </Text>
        <View
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            Layout.autoHeight,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              marginTop: "3%",
            },
          ]}
        >
          <TouchableOpacity activeOpacity={1} onPress={handleApplyCoupon}>
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <View style={[Layout.rowCenter]}>
                <Image
                  style={{ width: 16, height: 16 }}
                  source={Images.payment.couponDiscount}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, marginLeft: "5%" },
                  ]}
                >
                  APPLY COUPON
                </Text>
              </View>
              <AntDesign name="right" color={"white"} size={15} />
            </View>
          </TouchableOpacity>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, opacity: Opacity.opacity, marginTop: "5%" },
          ]}
        >
          BILL DETAILS
        </Text>
        <View
          style={[
            styles.totalNoOfChaptersCard,
            Layout.fullWidth,
            Layout.autoHeight,
            { backgroundColor: Colors.CardBackgroundColor, padding: "4%" },
          ]}
        >
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              {},
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Item total
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              ₹ {price ? price : 0}
            </Text>
          </View>
          <View style={styles.horizontalLine} />
          {selectedCoupon && (
            <>
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  {
                    marginTop: 10,
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  Applied Coupon - {selectedCoupon.code}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  ₹ {couponDiscount}
                </Text>
              </View>
              <View style={styles.horizontalLine} />
            </>
          )}
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "5%", marginBottom: "2%" },
            ]}
          >
            <View>
              {/* <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, }]}>Strong areas</Text> */}
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <TouchableOpacity
                  onPress={() => handleToggle()}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.checkbox,
                      isChecked && styles.checkboxChecked,
                    ]}
                  >
                    {isChecked && (
                      <Ionicons
                        name="checkmark-outline"
                        size={18}
                        color="black"
                      />
                    )}
                  </View>
                </TouchableOpacity>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, marginLeft: "8%" },
                  ]}
                >
                  Use Coins
                </Text>
              </View>
            </View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              {usedCoin}/{coinCount}
            </Text>
          </View>
          <View style={styles.horizontalLine} />
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "3%" },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Total
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              ₹ {totalAmount}
            </Text>
          </View>
        </View>
      </View>
      <MakepaymentBottomSheet
        setmakePaymentBottomSheetVisible={setPaymentModal}
        makePaymentBottomSheetVisible={paymentModal}
        keyFeature={keyFeature}
      />
      <View
        style={{
          justifyContent: "flex-end",
          flex: 1,
        }}
      >
        <View style={[styles.buttomView, { backgroundColor: "#1C1827" }]}>
          <TouchableOpacity
            onPress={handleBuyNow}
            style={[
              styles.enrollBtn,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
              { backgroundColor: Colors.buttonBackgroundColor },
            ]}
          >
            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
              BUY NOW
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default PayNowScreen;

const styles = StyleSheet.create({
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: "5%",
    marginTop: "3%",
  },
  horizontalLine: {
    width: "100%",
    height: 1,
    backgroundColor: "#FFFFFF",
    marginTop: "3%",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.white,
    borderWidth: 1,
  },
  checkboxChecked: {
    backgroundColor: Colors.white,
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    padding: "5%",
    marginTop: "10%",
  },
  enrollBtn: {
    width: "100%",
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
