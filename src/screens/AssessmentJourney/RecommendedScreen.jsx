import { StyleSheet, Text, View, Image, ScrollView, ActivityIndicator } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useEffect, useState, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useSelector } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import { getProductsData } from '../../services/productService';
import { getMyPurchasedProducts } from '../../services/studentService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';

const Assessments = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { item, tagName } = route.params || {};
  const scrollViewRef = useRef(null);
  const [filterData, setFilterData] = useState([]);
  const [filteredRecommendedProducts, setFilteredRecommendedProducts] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  useEffect(() => {
    // getData();

    const getData = async () => {
      try {
        setIsLoading(true);
        const accessToken = await AsyncStorage.getItem('accessToken');
        const params = {
          active: true,
          catagoryCode: selectedGoals[0].categoryName,
          examId: selectedGoals[0].exams[0].examId,
          keyFeature: 'ASSESSMENT',
          state: 'PUBLISHED',
          size: 30,
        };
        const [purchasedProductsResponse, allProductsResponse] = await Promise.all([
          getMyPurchasedProducts(accessToken),
          getProductsData(accessToken, params),
        ]);
        const purchasedProductsBeforeFilter = purchasedProductsResponse.data;
        const allProductsBeforeFilter = allProductsResponse.data?.content;
        const purchasedProductAfterFilter = purchasedProductsBeforeFilter.filter(
          (purchasedProduct) => purchasedProduct?.prop?.product?.keyFeature === 'ASSESSMENT'
        );
        const allProductsAfterFilter = allProductsBeforeFilter.filter(
          (product) =>
            (product?.productType === 'BASE' || product?.productType === 'HYBRID') &&
            product?.keyFeature === 'ASSESSMENT'
        );

        allProductsAfterFilter.sort(
          (a, b) => a.productTagDisplaySequence - b.productTagDisplaySequence
        );
        const notPurchasedProducts = allProductsAfterFilter.filter((product) => {
          return !purchasedProductAfterFilter.some(
            (purchasedProduct) => purchasedProduct.prop.product?.id === product.id
          );
        });

        const categorizedProducts = notPurchasedProducts
          .reduce((acc, product) => {
            const tag = product.productTag;
            const existingEntry = acc.find((entry) => entry.tag === tag);
            if (existingEntry) {
              existingEntry.products.push(product);
            } else {
              acc.push({
                tag: tag,
                products: [product],
              });
            }
            return acc;
          }, [])
          .find((val) => val.tag === tagName);
        if (categorizedProducts) {
          setFilteredRecommendedProducts(categorizedProducts);
        } else {
          setFilteredRecommendedProducts({ tag: 'Back', products: [] });
        }
        setIsLoading(false);
      } catch (error) {
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while showing product');
        }
        // console.error('Error fetching while purchased product:', error);
      }
    };
    if (tagName) {
      getData().catch(notifyMessage);
    } else {
      setFilteredRecommendedProducts({ ...item });
    }
  }, [tagName, item, getData, navigation, selectedGoals]);

  useEffect(() => {
    createFilterList();
  }, [selectedGoals, createFilterList]);

  const getData = async () => {
    try {
      setIsLoading(true);
      const accessToken = await AsyncStorage.getItem('accessToken');
      const params = {
        active: true,
        catagoryCode: selectedGoals[0].categoryName,
        examId: selectedGoals[0].exams[0].examId,
        keyFeature: 'ASSESSMENT',
        state: 'PUBLISHED',
        size: 30,
      };
      const [purchasedProductsResponse, allProductsResponse] = await Promise.all([
        getMyPurchasedProducts(accessToken),
        getProductsData(accessToken, params),
      ]);
      const purchasedProductsBeforeFilter = purchasedProductsResponse.data;
      const allProductsBeforeFilter = allProductsResponse.data?.content;
      const purchasedProductAfterFilter = purchasedProductsBeforeFilter.filter(
        (purchasedProduct) => purchasedProduct?.prop?.product?.keyFeature === 'ASSESSMENT'
      );
      const allProductsAfterFilter = allProductsBeforeFilter.filter(
        (product) =>
          (product?.productType === 'BASE' || product?.productType === 'HYBRID') &&
          product?.keyFeature === 'ASSESSMENT'
      );

      allProductsAfterFilter.sort(
        (a, b) => a.productTagDisplaySequence - b.productTagDisplaySequence
      );
      const notPurchasedProducts = allProductsAfterFilter.filter((product) => {
        return !purchasedProductAfterFilter.some(
          (purchasedProduct) => purchasedProduct.prop.product?.id === product.id
        );
      });

      const categorizedProducts = notPurchasedProducts
        .reduce((acc, product) => {
          const tag = product.productTag;
          const existingEntry = acc.find((entry) => entry.tag === tag);
          if (existingEntry) {
            existingEntry.products.push(product);
          } else {
            acc.push({
              tag: tag,
              products: [product],
            });
          }
          return acc;
        }, [])
        .find((val) => val.tag === tagName);
      if (categorizedProducts) {
        setFilteredRecommendedProducts(categorizedProducts);
      } else {
        setFilteredRecommendedProducts({ tag: 'Back', products: [] });
      }
      setIsLoading(false);
    } catch (error) {
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while showing product');
      }
      // console.error('Error fetching while purchased product:', error);
    }
  };

  const createFilterList = () => {
    let allSubjectList = selectedGoals[0].exams[0].subjects.map((ele) => {
      let obj = { ...ele, isChecked: false };
      return obj;
    });
    let filterTypeList = [{ subject: 'ALL', isChecked: true, subjectId: 'ALL' }, ...allSubjectList];
    setFilterData(filterTypeList);
  };

  const handleButtonPress = (index, element) => {
    const updatedData = [...filterData];
    updatedData.forEach((ele) => (ele.isChecked = false));
    updatedData[index].isChecked = true;
    setFilterData(updatedData);
    if (element.subjectId === 'ALL') {
      setFilteredRecommendedProducts(item);
    } else {
      const allProductOnSpecificCategory = item?.products;
      const filteredProducts = allProductOnSpecificCategory.filter((product) => {
        return product.productLineItems[0].subjects.some(
          (subject) => subject.id === element.subjectId
        );
      });
      let obj = { tag: item?.tag, products: [...filteredProducts] };
      setFilteredRecommendedProducts(obj);
    }
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const backToLandingAssessmentScreen = () => {
    navigation.goBack();
  };
  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate('ProductInfositeBeforeEnroll', { productId });
  };

  const transFormProductTagName = (originalTagName) => {
    let customName = '';
    if (originalTagName == 'AITS') {
      customName = 'ALL INDIA TEST SERIES';
    } else if (originalTagName == 'MAHAPACK') {
      customName = 'MAHAPACK';
    } else if (originalTagName == 'STEP_BY_STEP_TEST') {
      customName = 'STEP BY STEP TEST';
    }
    return customName;
  };

  const mapSubjectName = (subjectId) => {
    return subjectId.replace(/^CUET_/, '');
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View style={[Layout.paddingForFullScreen]}>
          <TouchableOpacity onPress={backToLandingAssessmentScreen}>
            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  // top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: '2%' },
                ]}
              >
                {transFormProductTagName(filteredRecommendedProducts?.tag)}
              </Text>
            </View>
          </TouchableOpacity>
          <ScrollView ref={scrollViewRef} horizontal={true} showsHorizontalScrollIndicator={false}>
            <View
              style={[
                Layout.row,
                {
                  marginVertical: '2%',
                },
              ]}
            >
              {filterData.map((ele, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.button,
                    {
                      borderColor: Colors.buttonBorderColor,
                      borderWidth: ele.isChecked == true ? 1 : 0,
                    },
                  ]}
                  onPress={() => {
                    handleButtonPress(i, ele);
                  }}
                >
                  <Text
                    style={[
                      ele.isChecked == true ? styles.activeButton : styles.buttonText,
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {ele.subject}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          <ScrollView contentContainerStyle={{ paddingBottom: '30%' }}>
            <View style={{}}>
              <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                {filteredRecommendedProducts?.product?.length ? (
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      Fonts.textUppercase,
                      { color: Colors.textGray },
                    ]}
                  >
                    {transFormProductTagName(filteredRecommendedProducts?.tag)}
                  </Text>
                ) : null}
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                {filteredRecommendedProducts?.products.length > 0 ? (
                  <>
                    {filteredRecommendedProducts?.products?.map((item, i) => {
                      return (
                        <View
                          key={i}
                          style={[
                            {
                              backgroundColor: Colors.CardBackgroundColor,
                              height: 'auto',
                              borderRadius: 14,
                              // width: '100%',
                              margin: 12,
                              marginLeft: 0,
                              marginTop: 14,
                              paddingBottom: '4%',
                            },
                          ]}
                        >
                          <View>
                            <Image source={{ uri: item?.imageUrl }} style={styles.image} />
                          </View>

                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.white,
                                marginLeft: '5%',
                                marginTop: '5%',
                              },
                            ]}
                            numberOfLines={2}
                            ellipsizeMode="tail"
                          >
                            {item?.productName}
                          </Text>

                          <View style={[Layout.rowHCenter, { width: '60%', marginLeft: '5%' }]}>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.streakTextColor,
                                  marginRight: '5%',
                                },
                              ]}
                            >
                              {item?.linkedAssessment?.length > 0
                                ? `${item?.linkedAssessment?.length} mocks`
                                : null}
                            </Text>

                            {item?.productLineItems[0]?.subjects?.length > 0 ? (
                              <>
                                <View
                                  style={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: 6,
                                    backgroundColor: Colors.streakTextColor,
                                  }}
                                />
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.streakTextColor,
                                      marginLeft: '5%',
                                    },
                                  ]}
                                >
                                  {item?.productLineItems[0]?.subjects?.length === 1 ? (
                                    <>
                                      {mapSubjectName(item?.productLineItems[0]?.subjects[0]?.id)}
                                    </>
                                  ) : (
                                    `${item?.productLineItems[0]?.subjects?.length} Subjects`
                                  )}
                                </Text>
                              </>
                            ) : (
                              <>
                                <View
                                  style={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: 6,
                                    backgroundColor: Colors.streakTextColor,
                                  }}
                                />
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.streakTextColor,
                                      marginLeft: '5%',
                                    },
                                  ]}
                                >
                                  {`${selectedGoals[0]?.exams[0]?.subjects?.length} Subjects`}
                                </Text>
                              </>
                            )}
                          </View>
                          <View
                            style={{
                              paddingLeft: '4%',
                              paddingRight: '4%',
                            }}
                          >
                            <View style={styles.horizontalLine} />
                          </View>
                          <View style={[Layout.rowHCenter, Layout.fullWidth]}>
                            <View
                              style={[
                                Layout.rowHCenter,
                                {
                                  marginTop: '4%',
                                  marginLeft: '5%',
                                  width: '60%',
                                },
                              ]}
                            >
                              {item?.totalPriceAfterDiscount != item?.totalPrice ? (
                                <View style={[Layout.rowHCenter]}>
                                  <Image
                                    style={{
                                      width: 18,
                                      height: 18,
                                      marginRight: '0%',
                                      marginLeft: '4%',
                                    }}
                                    source={Images.header.coin}
                                    resizeMode="contain"
                                  />
                                  <View style={styles.overlay} />
                                  <Text style={[styles.text, { left: 3, color: '#FEE98D' }]}>
                                    {Math.floor(item?.totalPrice)}
                                  </Text>
                                </View>
                              ) : null}

                              <View style={[Layout.rowHCenter]}>
                                <Image
                                  style={{
                                    width: 20,
                                    height: 20,
                                    // left: 10,
                                  }}
                                  source={Images.header.coin}
                                  resizeMode="contain"
                                />
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { left: 5, color: Colors.white },
                                  ]}
                                >
                                  {Math.floor(item?.totalPriceAfterDiscount)}
                                </Text>
                              </View>

                              <View style={[Layout.rowHCenter]}>
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.white,
                                      opacity: Opacity.opacity,
                                      top: 2,
                                      left: 10,
                                    },
                                  ]}
                                >
                                  or
                                </Text>
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { left: 15, color: Colors.white },
                                  ]}
                                >
                                  ₹{Math.floor(item?.totalPriceAfterDiscount)}
                                </Text>
                              </View>
                            </View>
                            {item?.flatDiscountPercent != 0 ? (
                              <View style={{ width: '50%' }}>
                                <View
                                  style={{
                                    width: 72,
                                    height: 21,
                                    backgroundColor: '#3DD598',
                                    borderRadius: 10,
                                    marginLeft: '18%',
                                  }}
                                >
                                  <Text
                                    style={[
                                      Fonts.fontSizeTiny,
                                      Fonts.fontWeightSmall,
                                      Layout.textAlignCenter,
                                      { color: Colors.white },
                                    ]}
                                  >
                                    {`${item?.flatDiscountPercent}% off`}
                                  </Text>
                                </View>
                              </View>
                            ) : null}
                          </View>
                          <View
                            style={{
                              paddingLeft: '4%',
                              paddingRight: '4%',
                              marginTop: '3%',
                            }}
                          >
                            <TouchableOpacity
                              style={[
                                Layout.fullWidth,
                                {
                                  height: 34,
                                  borderRadius: 8,
                                  borderWidth: 1,
                                  borderColor: Colors.buttonBorderColor,
                                  backgroundColor: '#09070E',
                                  justifyContent: 'center',
                                },
                              ]}
                              onPress={() => gotoProductInfositeBeforeEnrollScreen(item?.id)}
                            >
                              {/* {showButtonState(item?.state)} */}
                              <Text
                                style={[
                                  Fonts.fontSizeExtraSmall,
                                  Fonts.fontWeightLarge,
                                  Layout.textAlignCenter,
                                  {
                                    color: Colors.buttonBorderColor,
                                  },
                                ]}
                              >
                                Enroll Now
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      );
                    })}
                  </>
                ) : (
                  <Text
                    style={{
                      textAlign: 'center',
                      marginTop: '50%',
                      fontSize: 18,
                      fontWeight: '700',
                      color: 'white',
                    }}
                  >
                    Product not found
                  </Text>
                )}
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default Assessments;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    marginRight: 1,
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
    opacity: Opacity.opacity,
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'white',
    height: 1,
    width: '85%',
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    resizeMode: 'contain',
  },
  content: {
    padding: 20,
  },
  description: {
    fontFamily: 'Poppins-Regular',
    marginTop: '1%',
    width: '60%',
    flexWrap: 'wrap',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
