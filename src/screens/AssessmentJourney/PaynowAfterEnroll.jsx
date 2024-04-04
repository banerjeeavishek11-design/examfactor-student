import {
  StyleSheet,
  Text,
  View,
  Image,
  // TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AntDesign from "react-native-vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getProductsByProductId } from "../../services/productService";
import {
  saveOrdersAfterPay,
  savePurchaseProduct,
} from "../../services/orderService";
import { notifyMessage } from "../../utils/error-toast-API";
import { HeaderCoin } from "../../components";

const PaynowAfterEnroll = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const { productId } = useRoute().params;
  console.log("productId from after enroll", productId);
  const [isChecked, setIsChecked] = useState(false);
  const [productInfo, setProductInfo] = useState([]);
  const [totalAmount, setTotalAmount] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [usedCoin, setUsedCoin] = useState(0);
  const [coupons, setCoupons] = useState([]);
  const [addOn, setAddOn] = useState([]);
  const selectedCoupon = useSelector((state) => state.coupon.couponDetails);
  const coinCount = useSelector((state) => state.coinStore.coinContainer);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  useEffect(() => {
    if (selectedCoupon) {
      const discountedValue =
        productInfo.totalPriceAfterDiscount *
        (selectedCoupon.discountValue.discountValue / 100);
      const discount =
        discountedValue > selectedCoupon.discountValue.maximumDiscountedAmount
          ? selectedCoupon.discountValue.maximumDiscountedAmount
          : discountedValue;
      setCouponDiscount(discount);
      console.log("selectedCoupon", selectedCoupon);
    } else {
      setCouponDiscount(0);
    }
  }, [selectedCoupon]);

  useEffect(() => {
    getProductById();
  }, []);

  useEffect(() => {
    const addOnTotal =
      addOn?.reduce((total, item) => {
        if (item.selected) {
          return total + item.price;
        }
        return total;
      }, 0) ?? 0;
    let total = productInfo.totalPriceAfterDiscount + addOnTotal;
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
  }, [isChecked, couponDiscount, addOn]);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleApplyCoupon = () => {
    // console.log(coupons);
    navigation.navigate("CouponsScreen", {
      coupons,
      productId,
      productPrice: productInfo.totalPriceAfterDiscount,
    });
  };

  const handleToggle = () => {
    setIsChecked(!isChecked);
  };

  const handleAddOn = (addOnId) => {
    const temp = addOn.map((val) => {
      if (val.id === addOnId) return { ...val, selected: !val.selected };
      else return { ...val };
    });
    setAddOn(temp);
  };

  const getProductById = async () => {
    getProductsByProductId(productId)
      .then((res) => {
        console.log("product details", res.data);
        setProductInfo(res.data);
        setTotalAmount(res.data.totalPriceAfterDiscount);
        setCoupons(res.data.coupons);
        const modAddOn = res.data?.addonProducts?.map((val) => {
          if (val.price > 0) return { ...val, selected: false };
          else return { ...val, selected: true };
        });
        console.log("modAddOn", modAddOn);
        setAddOn(modAddOn);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log("productError", error);
        if (error?.response?.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching product details");
        }
      });
  };

  const goToProductInfositeAfterEnrollment = async (productId) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const selectedAddOn = addOn
      ?.filter((item) => item.selected)
      .map((item) => ({
        type: "ADD-ON",
        id: item.id,
        quantity: 1,
      }));
    const orderDetails = {
      couponId: selectedCoupon?.id ? selectedCoupon.id : "",
      redeemCoin: usedCoin,
      orderItems: [
        {
          type: "PRODUCT",
          id: productId,
          quantity: 1,
        },
        ...(selectedAddOn ?? []),
      ],
      paymentGateway: "RAZORPAY",
    };
    saveOrdersAfterPay(accessToken, orderDetails)
      .then((res) => {
        handleOrderStatus(res.data.status, res.data);
      })
      .catch((error) => {
        console.log('saveOrdersAfterPay', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage(error.response.data.message);
        }
      });
  };

  const handleOrderStatus = (status, data) => {
    console.log("data", data);
    switch (status) {
      case "coin-success":
        navigation.navigate("PaymentCompleted", {
          orderId: data?.id,
          transactionId: "",
          orderStatus: status,
          productId: productId,
        });
        break;
      case "zero-order":
        navigation.navigate("PaymentCompleted", {
          orderId: data?.id,
          transactionId: "",
          orderStatus: status,
          productId: productId,
        });
        break;
      case "success":
        navigation.navigate("PaymentGateway", {
          payment: data,
          productId: productId,
        });
        break;
    }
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
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              Layout.paddingForFullScreen,
              { paddingBottom: 100 },
            ]}
          >
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
                // {backgroundColor:Colors.CardBackgroundColor }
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
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "5%",
                },
              ]}
            >
              YOUR PRODUCT
            </Text>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[
                  Layout.display,
                  Layout.rowCenter,
                  Layout.justifyContentBetween,
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      opacity: Opacity.opacity,
                      width: "85%",
                    },
                  ]}
                >
                  {productInfo?.productName}
                </Text>
                <Text
                  style={[
                    Fonts.fontWeightTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor, marginRight: 5 },
                  ]}
                >
                  ₹ {Math.floor(productInfo?.totalPriceAfterDiscount)}
                </Text>
              </View>
            </View>

            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "5%",
                },
              ]}
            >
              COUPON CODE
            </Text>
            <TouchableOpacity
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
              onPress={handleApplyCoupon}
            >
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
                    source={Images.profile.discountPercentage}
                    resizeMode={"contain"}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, marginLeft: "8%" },
                    ]}
                  >
                    APPLY COUPON
                  </Text>
                </View>
                <TouchableOpacity>
                  <AntDesign name="right" size={16} color="white" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>

            <View>
              {addOn?.length > 0 ? (
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      opacity: Opacity.opacity,
                      marginTop: "5%",
                      marginBottom: 10,
                    },
                  ]}
                >
                  ADD-ONS
                </Text>
              ) : null}
              {addOn?.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    Layout.paddingForCard,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 12,
                      marginBottom: addOn.length - 1 === index ? 0 : 10,
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.rowHCenter,
                      { justifyContent: "space-between" },
                    ]}
                  >
                    <View style={{ width: "80%" }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            // width: "80%",
                          },
                        ]}
                      >
                        {item?.name}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            // width: "80%",
                          },
                        ]}
                      >
                        Price : ₹{item.price}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => handleAddOn(item.id)}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.buttonTextColor },
                        ]}
                      >
                        {item.selected ? "Remove" : "ADD"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: "5%",
                },
              ]}
            >
              BILL DETAILS
            </Text>
            <View
              style={[
                styles.totalNoOfChaptersCard,
                Layout.fullWidth,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  padding: "4%",
                },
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
                  ₹ {Math.floor(productInfo?.totalPriceAfterDiscount)}
                </Text>
              </View>
              <View style={styles.horizontalLine} />
              {/* {selectedCoupon && ( */}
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
                      Applied Coupon - {selectedCoupon?.code}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {(Math.round(couponDiscount * 100) / 100).toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.horizontalLine} />
                </>
              )}

              {/* )} */}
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
                  {/* ₹ {getTotalAmount(productInfo?.totalPriceAfterDiscount)}.00 */}
                  ₹ {totalAmount}.00
                </Text>
              </View>
            </View>
            {/* {couponsDetails?.map((val, idx) => (
              <View
                key={val.code}
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  Layout.row,
                  Layout.justifyContentBetween,
                  {
                    borderRadius: 14,
                    backgroundColor: Colors.CardBackgroundColor,
                    marginTop: "4%",
                  },
                ]}
              >
                <View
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
                  <TouchableOpacity
                    onPress={() =>
                      isRemoveMode
                        ? handleRemoveCoupon(idx)
                        : handleSelectedCoupon(
                            idx,
                            val?.code,
                            val?.discountValue
                          )
                    }
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.buttonTextColor },
                      ]}
                    >
                      {isRemoveMode ? "REMOVE" : "APPLY"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))} */}
          </ScrollView>
          <View style={{ justifyContent: "flex-end", flex: 1 }}>
            <View style={[styles.buttomView, { backgroundColor: "#1C1827" }]}>
              <TouchableOpacity
                style={[
                  styles.enrollBtn,
                  Layout.alignItemsCenter,
                  Layout.justifyContentCenter,
                  { backgroundColor: Colors.buttonBackgroundColor },
                ]}
                onPress={() =>
                  goToProductInfositeAfterEnrollment(productInfo?.id)
                }
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  PAY NOW
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default PaynowAfterEnroll;

const styles = StyleSheet.create({
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: "5%",
    marginTop: "3%",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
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
