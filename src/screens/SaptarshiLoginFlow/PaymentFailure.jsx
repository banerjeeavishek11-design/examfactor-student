import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import React from 'react';
import { useTheme } from '../../hooks';
import { PrimaryGradient } from '../../components';

const PaymentFailure = () => {
  const { Layout, Colors, Fonts, Images } = useTheme();

  return (
    <View style={Layout.container}>
      <View style={[Layout.paddingForFullScreen]}>
        <View style={[Layout.alignItemsCenter]}>
          <Image
            source={Images.payment.paymentFailed}
            style={[{ width: 80, height: 80, marginTop: '38%' }]}
          />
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
              Payment Failure!
            </Text>
          </View>
          <View style={[Layout.alignItemsCenter, { width: '70%', marginTop: '1%' }]}>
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
        </View>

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
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              To Pay
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              ₹ 2,199
            </Text>
          </View>
        </View>

        <View style={[Layout.alignItemsCenter]}>
          <View style={[Layout.alignItemsCenter, { marginTop: '2%', width: '90%' }]}>
            <View style={[Layout.alignItemsCenter, { marginTop: '1%' }]}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  Layout.textAlignCenter,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                In case your payment has been deducted please mail to support@examfactor.com
              </Text>
            </View>
          </View>
        </View>

        <View style={[Layout.alignItemsCenter, { marginTop: '3%' }]}>
          <TouchableOpacity onPress={() => {}}>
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
      </View>

      <View style={[Layout.paddingForFullScreen, styles.primaryGradientWrapper]}>
        <View style={{ flex: 1, justifyContent: 'flex-end', height: 100 }}>
          <View style={[]}>
            <TouchableOpacity style={{ width: '100%' }} onPress={() => {}}>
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
        </View>
      </View>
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
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderTopColor: 'white',
    marginTop: '45%',
  },
});
