// import {
//   ActivityIndicator,
//   Image,
//   Linking,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";
// import React, { useState, useEffect } from "react";
// import { Colors, Opacity } from "../../theme/Variables";
// import { useTheme } from "../../hooks";
// import { Divider } from "react-native-paper";
// import { TouchableOpacity } from "react-native-gesture-handler";
// import { PrimaryGradient } from "../../components";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import {
//   paymentStatus,
//   retryPaymentByOrderId,
//   savePurchaseProduct,
// } from "../../services/orderService";
// import { notifyMessage } from "../../utils/error-toast-API";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import WebEngage from "react-native-webengage";
// import { showPurchasedProduct } from "../../store/purchasedProduct";
// import { useDispatch } from "react-redux";
// import { getMyPurchasedProducts } from "../../services/studentService";

// var webengage = new WebEngage();

// export default function PaymentCompleted() {
//   const { Layout, Images, Fonts } = useTheme();
//   const [isLoading, setIsLoading] = useState(false);
//   const navigation = useNavigation();
//   const dispatch = useDispatch();
//   const { orderId, transactionId, orderStatus, productId } = useRoute().params;
//   console.log("productId", productId);
//   const [order, setOrder] = useState(null);

//   useEffect(() => {
//     console.log(
//       "orderId from completed screen",
//       orderId,
//       transactionId,
//       orderStatus
//     );
//     if (orderStatus == "coin-success" || orderStatus == "zero-order") {
//       checkPaymentStatus();
//     } else {
//       savePurchasedProductAfterPay();
//     }
//   }, []);

//   useEffect(() => {
//     if (order) {
//       webengage.track("buy_now", {
//         dollar_spent: order.totalPrice,
//         coupon_discount: order.couponDiscount,
//         coins: order.redeemCoin,
//         payment_status: order.paymentStatus,
//       });
//     }
//   }, [order]);

//   const savePurchasedProductAfterPay = async (token) => {
//     let requiredBody = {
//       transactionId: transactionId,
//       orderStatus: orderStatus,
//     };
//     await savePurchaseProduct(token, orderId, requiredBody)
//       .then((response) => {
//         console.log("response", response.data);
//         checkPaymentStatus();
//       })
//       .catch((error) => {
//         console.log("savePurchasedProductAfterPay", error);
//         if (error?.response?.status === 401) {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//           AsyncStorage.removeItem("accessToken");
//         }
//       });
//   };

//   const checkPaymentStatus = async () => {
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     setIsLoading(true);
//     try {
//       const res = await paymentStatus(accessToken, orderId);
//       console.log("payment status", res.data);
//       setOrder(res.data);
//       setIsLoading(false);
//     } catch (error) {
//       console.log("payment status", error);
//       if (error?.response?.status === 401 || error.code === "invalid_grant") {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Login" }],
//         });
//         AsyncStorage.removeItem("accessToken");
//         notifyMessage("Login required");
//       } else {
//         notifyMessage("Something went wrong while fetching payment status");
//       }
//     }
//   };

//   const formatDate = (inputDate) => {
//     const options = { year: "numeric", month: "short", day: "numeric" };
//     const date = new Date(inputDate);
//     return date.toLocaleDateString("en-US", options);
//   };

//   const retryPayment = async (orderId) => {
//     setIsLoading(true);
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     try {
//       let response = await retryPaymentByOrderId(accessToken, orderId);
//       console.log("response from retry payment", response.data?.status);
//       if (response.data?.status === "success") {
//         navigation.navigate("PaymentGateway", {
//           payment: response.data,
//         });
//         setIsLoading(false);
//       } else {
//         alert(`${response.data?.message}`);
//       }
//     } catch (error) {
//       setIsLoading(false);
//       console.log("error from retry payment", error);
//       if (error?.response?.status === 401 || error.code === "invalid_grant") {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Login" }],
//         });
//         AsyncStorage.removeItem("accessToken");
//         notifyMessage("Login required");
//       } else {
//         notifyMessage("Something went wrong while fetching payment status");
//       }
//     }
//   };

//   const handleGoToProduct = async () => {
//     setIsLoading(true);
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     try {
//       let data = await getMyPurchasedProducts(accessToken);
//       console.log("data from purchaseproduct", data.data);
//       const purchasedProductAfterFilter = data.data.filter(
//         (purchasedProduct) =>
//           purchasedProduct?.prop?.product?.keyFeature === "ASSESSMENT"
//       );
//       dispatch(showPurchasedProduct(purchasedProductAfterFilter));
//       console.log("data from afterfilter", purchasedProductAfterFilter);
//       if (order.paymentStatus === "SUCCESS") {
//         navigation.navigate("ProductInfositeAfterEnroll", {
//           productId: productId,
//         });
//       } else {
//         navigation.navigate("ProductInfositeBeforeEnroll", {
//           productId: productId,
//         });
//       }
//     } catch (error) {
//       setIsLoading(false);
//       if (error?.response?.status === 401 || error?.code === "invalid_grant") {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Login" }],
//         });
//         AsyncStorage.removeItem("accessToken");
//         notifyMessage("Login required");
//       } else {
//         notifyMessage("Something went wrong while showing product");
//       }
//       console.error("Error fetching while purchased product:", error);
//     }
//   };

//   return (
//     <View style={[Layout.container]}>
//       {isLoading ? (
//         <View style={styles.loader}>
//           <ActivityIndicator
//             size="large"
//             color={Colors.buttonBackgroundColor}
//           />
//         </View>
//       ) : (
//         <>
//           {order && order.paymentStatus && (
//             <View style={[Layout.paddingForFullScreen, { flex: 1 }]}>
//               <View style={[Layout.alignItemsCenter]}>
//                 {order.paymentStatus === "FAILED" ||
//                 order.paymentStatus === "ABORTED" ? (
//                   <Image
//                     style={[{ width: 80, height: 80, marginTop: "20%" }]}
//                     source={Images.payment.paymentFailed}
//                     resizeMode={"contain"}
//                   />
//                 ) : (
//                   <Image
//                     style={[{ width: 80, height: 80, marginTop: "20%" }]}
//                     source={Images.assessment.finishTestTick}
//                     resizeMode={"contain"}
//                   />
//                 )}
//               </View>

//               <View style={[Layout.alignItemsCenter]}>
//                 <View
//                   style={[
//                     Layout.alignItemsCenter,
//                     { width: "60%", marginTop: "5%" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeExtraSmall,
//                       Fonts.fontWeightLarge,
//                       Layout.textAlignCenter,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     {order.paymentStatus === "FAILED" ||
//                     order.paymentStatus === "ABORTED"
//                       ? "Payment Failure!"
//                       : "Payment successful!"}
//                   </Text>
//                 </View>
//                 <View style={[Layout.alignItemsCenter]}>
//                   <View
//                     style={[
//                       Layout.alignItemsCenter,
//                       { width: "70%", marginTop: 10 },
//                     ]}
//                   >
//                     {order.paymentStatus === "FAILED" ||
//                     order.paymentStatus === "ABORTED" ? (
//                       <Text
//                         style={[
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightSmall,
//                           Layout.textAlignCenter,
//                           { color: Colors.white, opacity: Opacity.opacity },
//                         ]}
//                       >
//                         Please try again with a different mode of payment
//                       </Text>
//                     ) : (
//                       <Text
//                         style={[
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightSmall,
//                           Layout.textAlignCenter,
//                           { color: Colors.white, opacity: Opacity.opacity },
//                         ]}
//                       >
//                         Enjoy unlimited access to Chapter-wise journey
//                       </Text>
//                     )}
//                   </View>
//                 </View>
//               </View>

//               {order.paymentStatus === "FAILED" ||
//               order.paymentStatus === "ABORTED" ? (
//                 <>
//                   <View
//                     style={[
//                       Layout.fullWidth,
//                       Layout.paddingForCard,
//                       Layout.autoHeight,
//                       styles.statsContainer,
//                     ]}
//                   >
//                     <View
//                       style={[
//                         Layout.display,
//                         Layout.row,
//                         Layout.justifyContentBetween,
//                         Layout.alignItemsCenter,
//                       ]}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightSmall,
//                           { color: Colors.white },
//                         ]}
//                       >
//                         To Pay
//                       </Text>
//                       <Text
//                         style={[
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightSmall,
//                           { color: Colors.white },
//                         ]}
//                       >
//                         ₹{order.totalPrice}
//                       </Text>
//                     </View>
//                   </View>

//                   <View style={[Layout.alignItemsCenter]}>
//                     <View style={[Layout.alignItemsCenter, { marginTop: 15 }]}>
//                       <View
//                         style={[Layout.alignItemsCenter, { marginTop: 10 }]}
//                       >
//                         <Text
//                           style={[
//                             Fonts.fontSizeTiny,
//                             Fonts.fontWeightSmall,
//                             Layout.textAlignCenter,
//                             { color: Colors.white, opacity: Opacity.opacity },
//                           ]}
//                         >
//                           In case your payment has been deducted please mail to
//                           support@examfactor.com
//                         </Text>
//                       </View>
//                     </View>
//                   </View>
//                 </>
//               ) : (
//                 <View
//                   style={[
//                     Layout.fullWidth,
//                     Layout.paddingForCard,
//                     Layout.autoHeight,
//                     styles.statsContainer,
//                   ]}
//                 >
//                   <View
//                     style={[
//                       Layout.display,
//                       Layout.row,
//                       Layout.justifyContentBetween,
//                       Layout.alignItemsCenter,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightSmall,
//                         { color: Colors.white },
//                       ]}
//                     >
//                       Amount paid
//                     </Text>
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightSmall,
//                         { color: Colors.white },
//                       ]}
//                     >
//                       ₹{order.totalPrice}
//                     </Text>
//                   </View>
//                   <Divider style={{ marginVertical: 15 }} />
//                   <View
//                     style={[
//                       Layout.display,
//                       Layout.row,
//                       Layout.justifyContentBetween,
//                       Layout.alignItemsCenter,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightSmall,
//                         { color: Colors.white },
//                       ]}
//                     >
//                       Valid till
//                     </Text>
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightSmall,
//                         { color: Colors.white },
//                       ]}
//                     >
//                       {formatDate(order.orderItems[0].expiryDate)}
//                     </Text>
//                   </View>
//                 </View>
//               )}

//               {order?.paymentStatus === "FAILED" && (
//                 <View style={{ flex: 3, justifyContent: "flex-end" }}>
//                   <View style={[Layout.fullWidth]}>
//                     <TouchableOpacity onPress={() => retryPayment(order?.id)}>
//                       <PrimaryGradient styleProp={[styles.previousAndNextBtn]}>
//                         <Text
//                           style={[
//                             Fonts.fontSizeExtraSmall,
//                             Fonts.fontWeightRegular,
//                             { color: Colors.homeScreenSmallBtnText },
//                           ]}
//                         >
//                           Retry Payment
//                         </Text>
//                       </PrimaryGradient>
//                     </TouchableOpacity>
//                   </View>
//                 </View>
//               )}

//               <View style={{ flex: 1, justifyContent: "flex-end" }}>
//                 <View style={[Layout.fullWidth]}>
//                   <TouchableOpacity onPress={handleGoToProduct}>
//                     <PrimaryGradient styleProp={[styles.previousAndNextBtn]}>
//                       {isLoading ? (
//                         <ActivityIndicator
//                           size="small"
//                           color={Colors.homeScreenSmallBtnText}
//                         />
//                       ) : (
//                         <Text
//                           style={[
//                             Fonts.fontSizeExtraSmall,
//                             Fonts.fontWeightRegular,
//                             { color: Colors.homeScreenSmallBtnText },
//                           ]}
//                         >
//                           Go to product
//                         </Text>
//                       )}
//                     </PrimaryGradient>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             </View>
//           )}
//         </>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   previousAndNextBtn: {
//     height: 50,
//     borderRadius: 9,
//     justifyContent: "center",
//     alignItems: "center",
//     flexDirection: "row",
//   },
//   loader: {
//     minHeight: "100%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   statsContainer: {
//     backgroundColor: Colors.CardBackgroundColor,
//     borderRadius: 14,
//     marginTop: 30,
//   },
// });

import { ActivityIndicator, Alert, Image, Linking, StyleSheet, Text, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { Divider } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { PrimaryGradient } from '../../components';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  paymentStatus,
  retryPaymentByOrderId,
  savePurchaseProduct,
} from '../../services/orderService';
import { notifyMessage } from '../../utils/error-toast-API';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WebEngage from 'react-native-webengage';
import { showPurchasedProduct } from '../../store/purchasedProduct';
import { useDispatch } from 'react-redux';
import { getMyPurchasedProducts } from '../../services/studentService';

var webengage = new WebEngage();

const PaymentFailure = () => {
  const { Layout, Images, Fonts } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { orderId, transactionId, orderStatus, productId } = useRoute().params;
  console.log('productId', productId);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    console.log('orderId from completed screen', orderId, transactionId, orderStatus);
    if (orderStatus == 'coin-success' || orderStatus == 'zero-order') {
      checkPaymentStatus().catch(notifyMessage);
    } else {
      savePurchasedProductAfterPay().catch(notifyMessage);
    }
  }, []);

  useEffect(() => {
    if (order) {
      webengage.track('buy_now', {
        dollar_spent: order.totalPrice,
        coupon_discount: order.couponDiscount,
        coins: order.redeemCoin,
        payment_status: order.paymentStatus,
      });
    }
  }, [order]);

  const savePurchasedProductAfterPay = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    let requiredBody = {
      transactionId: transactionId,
      orderStatus: orderStatus,
    };
    await savePurchaseProduct(accessToken, orderId, requiredBody)
      .then(async (response) => {
        console.log('response', response.data);
        await checkPaymentStatus();
      })
      .catch(async (error) => {
        console.log('save Purchased Product AfterPay', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching status update');
        }
      });
  };

  const checkPaymentStatus = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    setIsLoading(true);
    try {
      const res = await paymentStatus(accessToken, orderId);
      console.log('payment status', res.data);
      setOrder(res.data);
      setIsLoading(false);
    } catch (error) {
      console.log('payment status', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching payment status');
      }
    }
  };

  const formatDate = (inputDate) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const date = new Date(inputDate);
    return date.toLocaleDateString('en-US', options);
  };

  const retryPayment = async (orderId) => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      let response = await retryPaymentByOrderId(accessToken, orderId);
      console.log('response from retry payment', response.data?.status);
      if (response.data?.status === 'success') {
        navigation.navigate('PaymentGateway', {
          payment: response.data,
        });
        setIsLoading(false);
      } else {
        Alert.alert(`${response.data?.message}`);
      }
    } catch (error) {
      setIsLoading(false);
      console.log('error from retry payment', error);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching payment status');
      }
    }
  };

  const handleGoToProduct = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      let data = await getMyPurchasedProducts(accessToken);
      console.log('data from purchaseproduct', data.data);
      const purchasedProductAfterFilter = data.data.filter(
        (purchasedProduct) => purchasedProduct?.prop?.product?.keyFeature === 'ASSESSMENT'
      );
      dispatch(showPurchasedProduct(purchasedProductAfterFilter));
      console.log('data from afterfilter', purchasedProductAfterFilter);
      if (order.paymentStatus === 'SUCCESS') {
        navigation.navigate('ProductInfositeAfterEnroll', {
          productId: productId,
        });
      } else {
        navigation.navigate('ProductInfositeBeforeEnroll', {
          productId: productId,
        });
      }
    } catch (error) {
      setIsLoading(false);
      if (error?.response?.status === 401 || error?.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while showing product');
      }
      console.error('Error fetching while purchased product:', error);
    }
  };

  return (
    <View style={Layout.container}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <>
          {order && order.paymentStatus && (
            <View
              style={{
                height: '100%',
                justifyContent: 'space-between',
              }}
            >
              <View style={[Layout.paddingForFullScreen]}>
                <View style={[Layout.alignItemsCenter]}>
                  {order.paymentStatus === 'FAILED' || order.paymentStatus === 'ABORTED' ? (
                    <Image
                      style={[{ width: 80, height: 80, marginTop: '20%' }]}
                      source={Images.payment.paymentFailed}
                      resizeMode={'contain'}
                    />
                  ) : (
                    <Image
                      style={[{ width: 80, height: 80, marginTop: '20%' }]}
                      source={Images.assessment.finishTestTick}
                      resizeMode={'contain'}
                    />
                  )}
                </View>
                <View style={[Layout.alignItemsCenter]}>
                  <View style={[Layout.alignItemsCenter, { width: '60%', marginTop: '5%' }]}>
                    <Text
                      style={[
                        Fonts.fontSizeExtraSmall,
                        Fonts.fontWeightLarge,
                        Layout.textAlignCenter,
                        { color: Colors.white },
                      ]}
                    >
                      {order.paymentStatus === 'FAILED' || order.paymentStatus === 'ABORTED'
                        ? 'Payment Failure!'
                        : 'Payment successful!'}
                    </Text>
                  </View>
                  <View style={[Layout.alignItemsCenter]}>
                    <View style={[Layout.alignItemsCenter, { width: '70%', marginTop: 10 }]}>
                      {order.paymentStatus === 'FAILED' || order.paymentStatus === 'ABORTED' ? (
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            Layout.textAlignCenter,
                            { color: Colors.white, opacity: Opacity.opacity },
                          ]}
                        >
                          Please try again with a different mode of payment
                        </Text>
                      ) : (
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            Layout.textAlignCenter,
                            { color: Colors.white, opacity: Opacity.opacity },
                          ]}
                        >
                          Enjoy unlimited access to Chapter-wise journey
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
                {order.paymentStatus === 'FAILED' || order.paymentStatus === 'ABORTED' ? (
                  <>
                    <View
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.autoHeight,
                        styles.statsContainer,
                      ]}
                    >
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.justifyContentBetween,
                          Layout.alignItemsCenter,
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.white },
                          ]}
                        >
                          To Pay
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.white },
                          ]}
                        >
                          ₹{order.totalPrice}
                        </Text>
                      </View>
                    </View>

                    <View style={[Layout.alignItemsCenter]}>
                      <View style={[Layout.alignItemsCenter, { marginTop: 15 }]}>
                        <View style={[Layout.alignItemsCenter, { marginTop: 10 }]}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              Layout.textAlignCenter,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            In case your payment has been deducted please mail to
                            support@examfactor.com
                          </Text>
                        </View>
                      </View>
                    </View>
                  </>
                ) : (
                  <View
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      Layout.autoHeight,
                      styles.statsContainer,
                    ]}
                  >
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                      ]}
                    >
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                      >
                        Amount paid
                      </Text>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                      >
                        ₹{order.totalPrice}
                      </Text>
                    </View>
                    <Divider style={{ marginVertical: 15 }} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                      ]}
                    >
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                      >
                        Valid till
                      </Text>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                      >
                        {formatDate(order.orderItems[0].expiryDate)}
                      </Text>
                    </View>
                  </View>
                )}
                {/* {order?.paymentStatus === 'FAILED' && (
                  <View style={{ flex: 3, justifyContent: 'flex-end' }}>
                    <View style={[Layout.fullWidth]}>
                      <TouchableOpacity onPress={() => retryPayment(order?.id)}>
                        <PrimaryGradient
                          styleProp={[styles.previousAndNextBtn]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeExtraSmall,
                              Fonts.fontWeightRegular,
                              { color: Colors.homeScreenSmallBtnText },
                            ]}
                          >
                            Retry Payment
                          </Text>
                        </PrimaryGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                )} */}

                {order?.paymentStatus === 'FAILED' && (
                  <View style={[Layout.alignItemsCenter, { marginTop: '3%' }]}>
                    <TouchableOpacity
                      onPress={() => {
                        handleGoToProduct().catch(notifyMessage);
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightRegular,
                          {
                            color: Colors.buttonTextColor,
                          },
                        ]}
                      >
                        Explore Products
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <View style={[Layout.paddingForFullScreen, styles.primaryGradientWrapper]}>
                {order?.paymentStatus === 'FAILED' ? (
                  <View>
                    <TouchableOpacity
                      style={{ width: '100%' }}
                      onPress={() => {
                        retryPayment(order?.id).catch(notifyMessage);
                      }}
                    >
                      <PrimaryGradient styleProp={[styles.previousAndNextBtn]}>
                        <Text
                          style={[
                            Fonts.fontSizeExtraSmall,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          RETRY PAYMENT
                        </Text>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={{}}>
                    <TouchableOpacity
                      style={{ width: '100%' }}
                      onPress={() => navigation.navigate('AssessmentTab')}
                    >
                      <PrimaryGradient styleProp={[styles.previousAndNextBtn]}>
                        <Text
                          style={[
                            Fonts.fontSizeExtraSmall,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          GO TO TEST
                        </Text>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default PaymentFailure;

const styles = StyleSheet.create({
  statsContainer: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: '12%',
  },
  previousAndNextBtn: {
    height: 50,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  primaryGradientWrapper: {
    backgroundColor: Colors.CardBackgroundColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderTopColor: 'white',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
