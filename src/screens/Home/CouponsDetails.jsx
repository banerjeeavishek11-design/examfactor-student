import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { subjectType } from './SubjectDetails';
import { getCouponByCouponCode } from '../../services/couponService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import { notifyMessage } from '../../utils/error-toast-API';

const CouponsDetails = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { couponCode } = route.params;
  const [showCouponDetails, setShowCouponDetails] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getCouponByCode().catch(notifyMessage);
  }, []);

  useEffect(() => {
    // console.log("showCouponDetails", showCouponDetails);
    // console.log("Discount Value:", showCouponDetails.discountValue?.discountValue);
    // console.log("Minimum Cart Value:", showCouponDetails.discountValue?.minimumCartValue);
  }, [showCouponDetails]);

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const getCouponByCode = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getCouponByCouponCode(accessToken, couponCode)
      .then((res) => {
        setShowCouponDetails(res.data);
        setIsLoading(false);
      })
      .catch(async (error) => {
        console.log('coupon details error', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching coupons');
        }
      });
  };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={[Layout.paddingForFullScreen, { paddingBottom: '1%' }]}>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { display: 'flex' },
              ]}
            >
              <TouchableOpacity onPress={backToHomeScreen}>
                <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                  <Image
                    style={{ width: 7, height: 11, top: '-1%' }}
                    source={Images.header.backArrow}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: '10%' },
                    ]}
                  >
                    {showCouponDetails.code}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView>
            <View style={[Layout.paddingForFullScreen]}>
              <LinearGradient
                start={{ x: 0.0, y: 0 }}
                end={{ x: 1, y: 1 }}
                colors={['#FF575F', '#D63BB3', '#954BCF']}
                style={styles.offersCard}
              >
                <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                  <Image
                    source={require('../../theme/assets/images/percentage.png')}
                    style={{ width: 20, height: 20 }}
                  />
                  <View style={{ width: '85%' }}>
                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                      >
                        {showCouponDetails.code}
                      </Text>
                      <Image
                        source={require('../../theme/assets/images/copy.png')}
                        style={{ width: 20, height: 20 }}
                      />
                    </View>
                    <View style={{ width: '85%', marginTop: '2%' }}>
                      <Text
                        style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}
                      >
                        Get {showCouponDetails.discountValue?.discountValue}% on total payable bill
                        up to Rs. {showCouponDetails.discountValue?.minimumCartValue}
                      </Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>

              {subjectType.PRODUCT_PURCHASED.card.map((item, id) => (
                <TouchableOpacity key={item.id}>
                  <View style={styles.card}>
                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                      <View style={{ width: '60%' }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          {item.content}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor, marginTop: '5%' },
                          ]}
                        >
                          {item.duration}
                        </Text>
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.alignItemsCenter,
                            { marginTop: '5%' },
                          ]}
                        >
                          <Image
                            style={{ width: 14, height: 14, marginRight: '5%' }}
                            source={Images.header.coin}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.coinTextColor,
                                marginRight: '4%',
                                marginLeft: '-2%',
                              },
                            ]}
                          >
                            90
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white, marginRight: '4%' },
                            ]}
                          >
                            or
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.white,
                                marginRight: '4%',
                                marginLeft: 0,
                              },
                            ]}
                          >
                            ₹90
                          </Text>
                        </View>
                      </View>
                      <Image source={{ uri: item.image }} style={styles.image} />
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default CouponsDetails;

const styles = StyleSheet.create({
  offersCard: {
    width: '100%',
    height: 90,
    // backgroundColor: "#D63BB3",
    borderRadius: 16,
    marginHorizontal: 15,
    marginLeft: 0,
    // marginTop: '5%',
    padding: '4%',
    elevation: 5,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#222230',
    borderRadius: 16,
    marginLeft: 0,
    marginTop: 15,
    width: '100%',
    height: 'auto',
    padding: '4%',
    borderWidth: 1,
    elevation: 2,
  },
  description: {
    fontFamily: 'Poppins-Regular',
    marginTop: '3%',
    height: 90,
    width: '60%',
    flexWrap: 'wrap',
  },
  image: {
    width: 76,
    height: 66,
    borderRadius: 12,
    top: -5,
  },
});
