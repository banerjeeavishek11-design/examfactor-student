import { Alert } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import RazorpayCheckout from 'react-native-razorpay';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const PaymentGateway = () => {
  const { payment, navigationFrom } = useRoute().params;
  const navigation = useNavigation();

  const studentDetails = storage.getString('studentlogindetails');
  useEffect(() => {
    if (payment) {
      var options = {
        description: 'ExamFactor payment gateway',
        image:
          'data:image/jpeg;base64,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',
        currency: payment?.currency,
        key: payment?.keyId,
        amount: payment?.amount,
        name: 'ExamFactor',
        order_id: payment?.razorpayOrderId,
        prefill: {
          contact: studentDetails?.mobileNumber,
          name: studentDetails?.firstName,
          email: studentDetails?.emailId,
        },
        theme: { color: '#7AF4FC' },
      };
      RazorpayCheckout.open(options)
        .then((data) => {
          goToPaymentCompletedScreen(data?.razorpay_payment_id, 'SUCCESS', navigationFrom);
        })
        .catch((error) => {
          console.log('error from razorpay', error);
          if (error?.metadata?.payment_id) {
            goToPaymentCompletedScreen(error.metadata?.payment_id, 'FAILED', navigationFrom);
          } else {
            goToPaymentCompletedScreen('', 'FAILED', navigationFrom);
          }
          if (error.error?.description) {
            Alert.alert(`${error.error?.description}`);
          }
        });
    }
  }, [payment]);

  const goToPaymentCompletedScreen = (transactionId, orderStatus, navigationFrom) => {
    navigation.navigate('PaymentCompleted', {
      orderId: payment?.orderId,
      transactionId,
      orderStatus,
      navigationFrom,
    });
  };

  return (
    <>
      {/* {payment && (
        <View
          style={{
            backgroundColor: Colors.screenBackgroundColor,
            height: '100%',
            width: '100%',
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[
                Layout.row,
                Layout.alignItemsCenter,
                { display: 'flex', padding: 10 },
              ]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                }}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: 5 },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
          {loading && (
            <View style={styles.loader}>
              <ActivityIndicator
                size='large'
                color={Colors.buttonBackgroundColor}
              />
            </View>
          )}
          <WebView
            // scrollEnabled={false}
            startInLoadingState={true}
            onLoadStart={() => setLoading(true)}
            onLoad={() => setLoading(false)}
            source={{
              html: `
              <body
              style="background-color: #09070E"
              onload="document.forms[0].submit();"
              >
              <form
              name="myFormPost"
              method="POST"
              action="${payment.formUrl}"
              style="
              height: 100%;
              display: flex;
              justify-content: center;
              align-items: center;
              "
              >
              <input
              type="hidden"
              name="orderId"
              value=${payment.id}
              />
              <input
              type="hidden"
              name="access_code"
              value=${payment.accessCode}
              />
              <input
              type="hidden"
              name="encRequest"
              value=${payment.encRequest}
              />
              <button 
              
              style="
              background-color: #27D4FA;
              color: white;
              font-size: 40px;
              border-radius: 10px;
              padding: 20px;
              pointer-events: none;
              "
              type="submit">Loading...</button>
              </form>
              </body>
              `,
            }}
            onNavigationStateChange={(getUrl) => {
              checkUrlChange(getUrl);
            }}
          />
        </View>
      )} */}
    </>
  );
};

// const styles = StyleSheet.create({
//   loader: {
//     minHeight: '100%',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

export default PaymentGateway;
