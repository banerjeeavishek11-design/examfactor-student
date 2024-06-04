/* eslint-disable @typescript-eslint/no-floating-promises */
import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import HTMLView from 'react-native-htmlview';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { getProductsData } from '../../services/productService';
import { setSelectedCoupon } from '../../store/coupons';
// import { showPlan } from '../../store/allSubscriptionPlan';
import { notifyMessage } from '../../utils/error-toast-API';
import WebEngage from 'react-native-webengage';
import { Dimensions } from 'react-native';

var webengage = new WebEngage();

const MakePaymentBottomSheet = (props) => {
  const navigation = useNavigation();
  const isTablet = Dimensions.get('window').width >= 600;
  const { setmakePaymentBottomSheetVisible, makePaymentBottomSheetVisible, keyFeature } = props;
  const { Layout, Fonts } = useTheme();
  const dispatch = useDispatch();
  const [selectedPlan, setSelectedPlan] = useState(-1);
  const [showPlanDetails, setShowPlanDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);
  // const coupon = useSelector((state) => state.coupon.couponDetails);
  const [planOptions, setPlansOptions] = useState([]);
  const [tableofContentsHtml, setTableofContentsHtml] = useState('');
  const htmlstyle = {
    div: { color: 'white' },
    p: { color: 'white' },
    h2: { color: 'white', fontSize: 26 },
    ul: { marginBottom: 10, color: 'white', marginTop: '-10%' },
    li: { fontSize: 12, fontWeight: 'bold', color: 'white' },
  };

  useEffect(() => {
    if (makePaymentBottomSheetVisible) {
      loadPlans();
    }
  }, [makePaymentBottomSheetVisible]);

  const loadPlans = async () => {
    setLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    try {
      const res = await getProductsData(accessToken, {
        active: true,
        catagoryCode: selectedGoals[0].categoryName,
        examId: selectedGoals[0].exams[0].examId,
        keyFeature,
        state: 'PUBLISHED',
        sort: 'rowCreatedDate dsc',
      });
      // console.log('product price', res.data);
      res.data.content.sort((a, b) => a.displayOrder - b.displayOrder);
      setPlansOptions(
        res.data.content.map((val) => {
          return {
            id: val.id,
            months: val.studentTenure,
            price: val.totalPriceAfterDiscount,
            summary: val.productDescription,
            coupons: val.coupons.sort((a, b) => a.displayOrder - b.displayOrder),
            productVisibility: val.productVisibility,
          };
        })
      );
      setLoading(false);
    } catch (error) {
      // console.log('product list error', error);
      setLoading(false);
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while fetching prices');
        setmakePaymentBottomSheetVisible(false);
      }
    }
  };

  const handleSlideDown = () => {
    setmakePaymentBottomSheetVisible(false);
  };

  const selectPlan = (index) => {
    setSelectedPlan(index);
    setShowPlanDetails(true);
    dispatch(setSelectedCoupon(null));
    webengage.track('select_plan', { cart_value: planOptions[index].price });
  };

  const handleMakePayment = () => {
    if (selectedPlan >= 0) {
      navigation.navigate('PayNowScreen', {
        keyFeature,
        coupons: planOptions[selectedPlan].coupons,
        price: planOptions[selectedPlan].price,
        productId: planOptions[selectedPlan].id,
        month: planOptions[selectedPlan].months,
      });
      handleSlideDown();
    }
  };

  useEffect(() => {
    if (showPlanDetails && planOptions.length) {
      const tableofContents = planOptions[selectedPlan].summary.replace(/\n|&nbsp;/g, '');
      // console.log('tableofContentsfromuseeffect', tableofContents);
      setTableofContentsHtml(tableofContents);
    }
  }, [showPlanDetails, planOptions]);

  return (
    <View style={styles.container}>
      <Modal visible={makePaymentBottomSheetVisible} animationType="slide" transparent={true}>
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              isTablet && {
                height: 'auto',
                width: '50%',
                alignSelf: 'center',
                justifyContent: 'center',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
              },
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            {loading ? (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                <ActivityIndicator size={'large'} color={Colors.buttonBackgroundColor} />
              </View>
            ) : !planOptions.length ? (
              <View
                style={{
                  height: '100%',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={[Fonts.poppinsMedium, Fonts.fontSizeRegular, { color: Colors.white }]}>
                  No plans available!
                </Text>
              </View>
            ) : (
              <>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingBottom: '10%' }}
                >
                  <View style={styles.center}>
                    <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                      <AntDesign name="minus" size={24} color="#2F2B3A" />
                    </TouchableOpacity>
                  </View>
                  <View style={{ marginTop: '5%', width: '70%' }}>
                    <Text
                      style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.white }]}
                    >
                      Get unlimited access to practice tools
                    </Text>
                  </View>

                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        marginTop: '3%',
                      },
                    ]}
                  >
                    SELECT PLAN
                  </Text>
                  <View>
                    {planOptions.map(
                      (option, index) =>
                        option.productVisibility === 'YES' && (
                          <TouchableOpacity
                            key={index}
                            style={[
                              styles.SectionStyle,
                              selectedPlan === index && {
                                borderColor: Colors.buttonBackgroundColor,
                              },
                            ]}
                            onPress={() => selectPlan(index)}
                          >
                            <View style={[Layout.row]}>
                              <Text
                                style={[
                                  Fonts.fontSizeTiny,
                                  Fonts.fontWeightSmall,
                                  { color: Colors.white, flex: 10 },
                                ]}
                              >
                                {/* {console.log(option.price)} */}₹ {option.price}{' '}
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.streakTextColor,
                                      opacity: Opacity.opacity,
                                    },
                                  ]}
                                >
                                  {option.months} -months plan
                                </Text>
                              </Text>
                            </View>
                          </TouchableOpacity>
                        )
                    )}
                  </View>
                  {showPlanDetails && planOptions?.length ? (
                    <View
                      style={[
                        Layout.fullWidth,
                        Layout.autoHeight,
                        Layout.paddingForCard,
                        {
                          backgroundColor: Colors.CardBackgroundColor,
                          borderRadius: 12,
                          marginTop: '4%',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: '#3DD598', paddingBottom: 10 },
                        ]}
                      >
                        {planOptions[selectedPlan].months}-Month Plan
                      </Text>
                      <HTMLView value={tableofContentsHtml} stylesheet={htmlstyle} />
                    </View>
                  ) : null}
                </ScrollView>
                {planOptions?.length ? (
                  <View
                    style={{
                      justifyContent: 'flex-end',
                    }}
                  >
                    <TouchableOpacity onPress={handleMakePayment}>
                      <PrimaryGradient styleProp={[styles.button]}>
                        <Text
                          style={[
                            Fonts.fontSizeExtraSmall,
                            Fonts.fontWeightLarge,
                            { color: Colors.homeScreenSmallBtnText },
                          ]}
                        >
                          MAKE PAYMENT
                        </Text>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                ) : null}
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    height: 600,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    borderRadius: 9,
    alignItems: 'center',
  },
  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    width: '100%',
    height: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingLeft: '4%',
    borderColor: '1px solid rgba(255, 255, 255, 0.2)',
  },
});

export default MakePaymentBottomSheet;
