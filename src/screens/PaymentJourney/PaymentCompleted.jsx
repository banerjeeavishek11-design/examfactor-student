import { ActivityIndicator, Alert, Image, StyleSheet, Text, View } from 'react-native';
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
import WebEngage from 'react-native-webengage';
import { MMKV } from 'react-native-mmkv';
import { jwtDecode } from 'jwt-decode';
import { getStudentDetailsById } from '../../services/getStudentDetailsService';

var webengage = new WebEngage();
const storage = new MMKV();

const PaymentFailure = () => {
  const { Layout, Images, Fonts } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const { orderId, transactionId, orderStatus, navigationFrom } = useRoute().params;
  const [order, setOrder] = useState(null);
  const access_token = storage.getString('access_token');
  const decodedPayload = jwtDecode(access_token);

  useEffect(() => {
    savePurchasedProductAfterPay().catch(notifyMessage);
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
    let requiredBody = {
      transactionId: transactionId,
      orderStatus: orderStatus,
    };
    try {
      await savePurchaseProduct(orderId, requiredBody);
      await checkPaymentStatus();
    } catch (error) {
      notifyMessage('Something went wrong while fetching status update', error);
    }
  };

  const checkPaymentStatus = async () => {
    setIsLoading(true);
    try {
      const res = await paymentStatus(orderId);
      setOrder(res.data);
      setIsLoading(false);
      setTimeout(() => {
        getStudentDetails(decodedPayload.preferred_username);
      }, 1000);
    } catch (error) {
      notifyMessage('Something went wrong while fetching payment status');
    }
  };

  const getStudentDetails = (userName) => {
    getStudentDetailsById(userName)
      .then(() => {
        const studentLoginDetails = JSON.parse(storage.getString('studentlogindetails') || '{}');
        studentLoginDetails.individualPaymentStatus = 'ACTIVE';
        storage.set('studentlogindetails', JSON.stringify(studentLoginDetails));
        // storage.set('studentlogindetails', JSON.stringify(res.data));
        setIsLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        setIsLoading(false);
      });
  };

  const retryPayment = async (orderId) => {
    setIsLoading(true);
    try {
      let response = await retryPaymentByOrderId(orderId);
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
      notifyMessage('Something went wrong while fetching payment status');
    }
  };

  const formatDate = (inputDate) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const date = new Date(inputDate);
    return date.toLocaleDateString('en-US', options);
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
                      {order?.paymentStatus === 'FAILED' || order?.paymentStatus === 'ABORTED'
                        ? 'Payment Failure!'
                        : 'Payment successful!'}
                    </Text>
                  </View>
                  {order?.paymentStatus === 'FAILED' && (
                    <View style={[Layout.alignItemsCenter, { width: '70%', marginTop: '2%' }]}>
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
                    </View>
                  )}

                  <View style={[Layout.alignItemsCenter]}>
                    <View style={[Layout.alignItemsCenter, { width: '70%', marginTop: 10 }]}>
                      {order.paymentStatus === 'FAILED' ||
                        (order.paymentStatus === 'ABORTED' && (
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
                        ))}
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
                          ₹ {order.totalPrice}
                        </Text>
                      </View>
                    </View>

                    <View style={[Layout.alignItemsCenter]}>
                      <View style={[Layout.alignItemsCenter, { marginTop: 8 }]}>
                        <View style={[Layout.alignItemsCenter, { marginTop: 10, width: '90%' }]}>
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
                        ₹ {order.totalPrice}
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
                        {formatDate(order?.contractEndDate)}
                      </Text>
                    </View>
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
                ) : navigationFrom === 'PracticeTab' ? (
                  <View style={{}}>
                    <TouchableOpacity
                      style={{ width: '100%' }}
                      onPress={() => navigation.navigate('PracticeTab')}
                    >
                      <PrimaryGradient styleProp={[styles.previousAndNextBtn]}>
                        <Text
                          style={[
                            Fonts.fontSizeExtraSmall,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          GO TO PRACTICE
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
                          GO TO CLASS WORK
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
    // borderTopColor: 'white',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
