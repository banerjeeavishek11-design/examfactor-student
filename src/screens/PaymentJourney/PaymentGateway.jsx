import { StyleSheet, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../hooks';
import RazorpayCheckout from 'react-native-razorpay';

const PaymentGateway = () => {
  const { Layout, Images, Fonts } = useTheme();
  const { payment, productId } = useRoute().params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  // const checkUrlChange = (getUrl) => {
  //   console.log("getUrl", getUrl);
  //   // Regular expression to validate a URL
  //   const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/;
  //   if (getUrl && getUrl.url && getUrl.url.match(urlPattern)) {
  //     const match = getUrl.url.match(/[?&]oId=([^&]+)/);
  //     if (match) {
  //       navigation.navigate("PaymentCompleted", {
  //         orderId: match[1],
  //       });
  //     }
  //   }
  // };

  useEffect(() => {
    if (payment) {
      var options = {
        description: 'ExamFactor payment gateway',
        image: 'https://i.imgur.com/3g7nmJC.jpg',
        currency: payment.currency,
        key: payment.keyId,
        amount: payment.amount,
        name: 'ExamFactor',
        order_id: payment.razorpayOrderId,
        prefill: {
          contact: '9876543210',
          name: 'Twinkle Sharma',
          email: 'smtwinkle@gmail.com',
        },
        theme: { color: '#7AF4FC' },
      };
      RazorpayCheckout.open(options)
        .then((data) => {
          console.log('data from success payment', data);
          goToPaymentCompletedScreen(data?.razorpay_payment_id, 'SUCCESS');
        })
        .catch((error) => {
          console.log('error from razorpay', error);
          if (error?.metadata?.payment_id) {
            goToPaymentCompletedScreen(error.metadata?.payment_id, 'FAILED');
          } else {
            goToPaymentCompletedScreen('', 'FAILED');
          }
          if (error.error?.description) {
            Alert.alert(`${error.error?.description}`);
          }
        });
    }
  }, [payment]);

  const goToPaymentCompletedScreen = (transactionId, orderStatus) => {
    navigation.navigate('PaymentCompleted', {
      orderId: payment?.orderId,
      transactionId,
      orderStatus,
      productId: productId,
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

const styles = StyleSheet.create({
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PaymentGateway;
