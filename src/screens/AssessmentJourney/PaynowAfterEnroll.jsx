/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  StyleSheet,
  Text,
  View,
  Image,
  // TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getProductsByProductId } from '../../services/productService';
import { saveOrdersAfterPay } from '../../services/orderService';
import { notifyMessage } from '../../utils/error-toast-API';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const PaynowAfterEnroll = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const { subscriptionPrice } = useRoute().params;
  const [isChecked, setIsChecked] = useState(false);
  const [productInfo, setProductInfo] = useState([]);

  const [isLoading, setIsLoading] = useState(true);

  // const goToProductInfositeAfterEnrollment = async (productId) => {
  //   const accessToken = await AsyncStorage.getItem('accessToken');
  //   const selectedAddOn = addOn
  //     ?.filter((item) => item.selected)
  //     .map((item) => ({
  //       type: 'ADD-ON',
  //       id: item.id,
  //       quantity: 1,
  //     }));
  //   const orderDetails = {
  //     couponId: selectedCoupon?.id ? selectedCoupon.id : '',
  //     redeemCoin: usedCoin,
  //     orderItems: [
  //       {
  //         type: 'PRODUCT',
  //         id: productId,
  //         quantity: 1,
  //       },
  //       ...(selectedAddOn ?? []),
  //     ],
  //     paymentGateway: 'RAZORPAY',
  //   };
  //   saveOrdersAfterPay(accessToken, orderDetails)
  //     .then((res) => {
  //       handleOrderStatus(res.data.status, res.data);
  //     })
  //     .catch((error) => {
  //       if (error?.response?.status === 401 || error.code === 'invalid_grant') {
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: 'Login' }],
  //         });
  //         AsyncStorage.removeItem('accessToken');
  //         notifyMessage('Login required');
  //       } else {
  //         notifyMessage(error.response.data.message);
  //       }
  //     });
  // };

  // const handleOrderStatus = (status, data) => {
  //   switch (status) {
  //     case 'coin-success':
  //       navigation.navigate('PaymentCompleted', {
  //         orderId: data?.id,
  //         transactionId: '',
  //         orderStatus: status,
  //         productId: productId,
  //       });
  //       break;
  //     case 'zero-order':
  //       navigation.navigate('PaymentCompleted', {
  //         orderId: data?.id,
  //         transactionId: '',
  //         orderStatus: status,
  //         productId: productId,
  //       });
  //       break;
  //     case 'success':
  //       navigation.navigate('PaymentGateway', {
  //         payment: data,
  //         productId: productId,
  //       });
  //       break;
  //   }
  // };

  const handleBuyNow = () => {
    let orderDetails = {
      paymentGateway: 'RAZORPAY',
      gstPercentage: 18,
    };
    // await saveOrdersAfterPay(orderDetails)
    //   .then((res) => {
    //     console.log('savePurchasedProductAfterPay', res.data);
    //     // navigation.navigate('PaymentGateway', {
    //     //   payment: res.data,
    //     // });
    //   })
    //   .catch(async (error) => {
    //     console.log('saveOrdersAfterPay error', error);
    //     if (error?.response?.status === 401 || error.code === 'invalid_grant') {
    //       navigation.reset({
    //         index: 0,
    //         routes: [{ name: 'Login' }],
    //       });
    //       await AsyncStorage.removeItem('accessToken');
    //       notifyMessage('Login required');
    //     } else {
    //       notifyMessage('Something went wrong while Buy Now');
    //     }
    //   });
    saveOrdersAfterPay(orderDetails)
      .then((res) => {
        console.log('res after payment', res.data);
      })
      .catch((error) => {
        console.log('error from payment', error);
      });
  };

  return (
    <View style={[Layout.container]}>
      {!isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[Layout.paddingForFullScreen, { paddingBottom: 100 }]}
          >
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                  <Image
                    style={{
                      width: 7,
                      height: 11,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: '3%' },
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
                  marginTop: '5%',
                },
              ]}
            >
              YOUR PLAN
            </Text>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '3%',
                },
              ]}
            >
              <View style={[Layout.display, Layout.colHCenter, Layout.justifyContentBetween]}>
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      width: '85%',
                    },
                  ]}
                >
                  ₹ {subscriptionPrice}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      opacity: Opacity.opacity,
                      width: '85%',
                    },
                  ]}
                >
                  Student Package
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
                  marginTop: '5%',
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
                  padding: '4%',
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
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  Item total
                </Text>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  ₹ {Math.floor(subscriptionPrice)}
                </Text>
              </View>
              <View style={styles.horizontalLine} />

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { marginTop: '3%' },
                ]}
              >
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  Total
                </Text>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  ₹{subscriptionPrice}
                  .00
                </Text>
              </View>
            </View>
          </ScrollView>
          <View style={{ justifyContent: 'flex-end', flex: 1 }}>
            <View style={[styles.buttomView, { backgroundColor: '#1C1827' }]}>
              <TouchableOpacity
                style={[
                  styles.enrollBtn,
                  Layout.alignItemsCenter,
                  Layout.justifyContentCenter,
                  { backgroundColor: Colors.buttonBackgroundColor },
                ]}
                onPress={handleBuyNow}
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>PAY NOW</Text>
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
    paddingBottom: '5%',
    marginTop: '3%',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#FFFFFF',
    marginTop: '3%',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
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
    padding: '5%',
    marginTop: '10%',
  },
  enrollBtn: {
    width: '100%',
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
