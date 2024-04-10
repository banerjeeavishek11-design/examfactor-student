import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect, useRef } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

const ProductPurchased = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const [filterData, setFilterData] = useState([]);
  const [filteredRecommendedProducts, setFilteredRecommendedProducts] = useState([]);

  const getPurchasedProductFromRedux = useSelector(
    (state) => state.purchasedProduct.purchasedProductContainer
  );
  let data = getPurchasedProductFromRedux.map((item) => item);
  const selectedGoals = useSelector((state) => state.myGoalData.chooseMyGoalDataContainer);

  useEffect(() => {
    setFilteredRecommendedProducts(data);
  }, []);

  useEffect(() => {
    createFilterList();
  }, [selectedGoals]);

  useEffect(() => {}, [filterData]);

  const createFilterList = () => {
    let allSubjectList = selectedGoals[0].exams[0].subjects.map((item) => {
      let obj = { ...item, isChecked: false };
      return obj;
    });
    let filterTypeList = [{ subject: 'ALL', isChecked: true, subjectId: 'ALL' }, ...allSubjectList];
    setFilterData(filterTypeList);
  };

  const handleButtonPress = (index, element) => {
    const updatedData = [...filterData];
    updatedData.forEach((item) => (item.isChecked = false));
    updatedData[index].isChecked = true;
    setFilterData(updatedData);
    if (element.subjectId === 'ALL') {
      setFilteredRecommendedProducts(data);
    } else {
      const filteredProducts = data.filter((purChasedProduct) => {
        return purChasedProduct.prop?.product?.productLineItems[0].subjects.some(
          (subject) => subject.id === element.subjectId
        );
      });
      setFilteredRecommendedProducts(filteredProducts);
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

  const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (productId) => {
    navigation.navigate('ProductInfositeAfterEnroll', { productId });
  };

  const showButtonState = (btnState) => {
    if (btnState === 'INPROGRESS') {
      return (
        <Text
          style={[
            Fonts.fontSizeExtraSmall,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.buttonBorderColor },
          ]}
        >
          Continue
        </Text>
      );
    } else if (btnState === 'COMPLETED') {
      return (
        <Text
          style={[
            Fonts.fontSizeExtraSmall,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.buttonBorderColor },
          ]}
        >
          Completed
        </Text>
      );
    } else {
      return (
        <Text
          style={[
            Fonts.fontSizeExtraSmall,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.buttonBorderColor },
          ]}
        >
          Start Now
        </Text>
      );
    }
  };

  const mapSubjectName = (subjectId) => {
    return subjectId
      .split('_')
      .filter((val, index) => index > 0)
      .join(' ');
  };

  return (
    <View style={styles.container}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '30%' }]}>
        <TouchableOpacity onPress={backToLandingAssessmentScreen}>
          <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
            <Image
              style={{
                width: 7,
                height: 11,
                tintColor: Colors.streakTextColor,
                top: -1,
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
              Product Purchased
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
            {filterData.map((item, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.button,
                  {
                    borderColor: Colors.buttonBorderColor,
                    borderWidth: item.isChecked == true ? 1 : 0,
                  },
                ]}
                onPress={() => {
                  handleButtonPress(i, item);
                }}
              >
                <Text
                  style={[
                    item.isChecked == true ? styles.activeButton : styles.buttonText,
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  {item.subject}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: '10%' }}
        >
          {filteredRecommendedProducts?.map((item) => {
            return (
              <View
                key={item?.id}
                style={[
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    height: 'auto',
                    borderRadius: 14,
                    // width: '100%',
                    margin: 12,
                    marginLeft: 0,
                    paddingBottom: '4%',
                  },
                ]}
              >
                <View>
                  <Image source={{ uri: item?.prop?.product.imageUrl }} style={styles.image} />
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
                  {item?.prop?.product?.productName}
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
                    {item?.prop?.product?.linkedAssessment?.length > 0
                      ? `${item?.prop?.product?.linkedAssessment?.length} mocks`
                      : null}
                  </Text>

                  {item?.prop?.product?.productLineItems[0]?.subjects?.length > 0 ? (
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
                        {item?.prop?.product?.productLineItems[0]?.subjects?.length === 1 ? (
                          <>
                            {mapSubjectName(
                              item?.prop?.product?.productLineItems[0]?.subjects[0]?.id
                            )}
                          </>
                        ) : (
                          `${item?.prop?.product?.productLineItems[0]?.subjects?.length} Subjects`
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
                <View style={{ paddingLeft: '4%', paddingRight: '4%' }}>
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
                    {item?.prop?.product?.totalPriceAfterDiscount == item?.totalPrice ? (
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
                          {Math.floor(item?.prop?.product?.totalPrice)}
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
                        {Math.floor(item?.prop?.product?.totalPriceAfterDiscount)}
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
                        ₹{Math.floor(item?.prop?.product?.totalPriceAfterDiscount)}
                      </Text>
                    </View>
                  </View>
                  {item?.prop?.product?.flatDiscountPercent != 0 ? (
                    <View style={{ width: '50%' }}>
                      <View
                        style={{
                          width: 72,
                          height: 21,
                          backgroundColor: '#3DD598',
                          borderRadius: 10,
                          marginLeft: '10%',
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
                          {`${item?.prop?.product?.flatDiscountPercent}% off`}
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
                    onPress={() =>
                      gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
                        item?.prop?.product?.id
                      )
                    }
                  >
                    {showButtonState(item?.state)}
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

export default ProductPurchased;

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
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 16,
    minHeight: 100,
    margin: 12,
    marginLeft: 0,
    padding: '6%',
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
});
