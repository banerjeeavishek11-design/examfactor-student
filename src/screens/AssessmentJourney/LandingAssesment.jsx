// import {
//   StyleSheet,
//   Text,
//   View,
//   StatusBar,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
//   RefreshControl,
//   Pressable,
// } from 'react-native';
// import React, { useState, useEffect, useRef } from 'react';
// import { useFocusEffect } from '@react-navigation/native';
// import { Colors, Opacity } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import {
//   ChangeYourCategoryBottomSheet,
//   ReferandearnBottomsheet,
//   Header,
// } from '../../components';
// import { useNavigation } from '@react-navigation/native';
// import { useSelector } from 'react-redux';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useDispatch } from 'react-redux';
// import { getProductsData } from '../../services/productService';
// import { showProductsData } from '../../store/productData';
// import { getMyPurchasedProducts } from '../../services/studentService';
// import { showPurchasedProduct } from '../../store/purchasedProduct';
// import { notifyMessage } from '../../utils/error-toast-API';
// import { userActivity } from '../../utils/userActivity';
// import moment from 'moment';
// import LinearGradient from 'react-native-linear-gradient';
// import { color } from 'react-native-elements/dist/helpers';

// const LandingAssesment = () => {
//   const { Layout, Images, Fonts } = useTheme();
//   const navigation = useNavigation();
//   const scrollViewRef = useRef(null);
//   const productScrollRef = useRef(null);
//   const dispatch = useDispatch();
//   const selectedGoals = useSelector(
//     (state) => state.myGoalData.chooseMyGoalDataContainer
//   );
//   const [
//     changeYourCategoryBottomsheetVisible,
//     setchangeYourCategoryBottomsheetVisible,
//   ] = React.useState(false);
//   const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
//     React.useState(false);
//   const [allProduct, setAllProduct] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [filterData, setFilterData] = useState([]);
//   const [refreshing, setRefreshing] = React.useState(false);
//   const [showProductInCategorized, setShowProductInCategorized] = useState([]);
//   const [studentPurchasedProduct, setStudentPurchasedProduct] = useState([]);
//   const [allPurchaseProduct, setAllPurchaseProduct] = useState([]);
//   const [allCategorizedProduct, setAllCategorizedProduct] = useState([]);

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);

//   const goToProductPurchasedScreen = () => {
//     navigation.navigate('ProductPurchased');
//   };
//   const goToRecommendedScreen = (item) => {
//     navigation.navigate('Recommended', { item, tagName: '' });
//   };

//   const goToCoinScreen = () => {
//     navigation.navigate('Coins');
//   };

//   const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (
//     productId
//   ) => {
//     navigation.navigate('ProductInfositeAfterEnroll', { productId });
//   };

//   const gotoProductInfositeBeforeEnrollScreen = (productId) => {
//     navigation.navigate('ProductInfositeBeforeEnroll', { productId });
//   };

//   const openCategoryBottomSheet = () => {
//     setchangeYourCategoryBottomsheetVisible(true);
//   };

//   useFocusEffect(
//     React.useCallback(() => {
//       const tabPath = '/post-login/AssessmentTab';
//       userActivity(tabPath);
//       getData();
//       createFilterList();
//     }, [selectedGoals])
//   );

//   useEffect(() => {
//     getData();
//     createFilterList();
//     const tabPath = '/post-login/AssessmentTab';
//     userActivity(tabPath);
//   }, [selectedGoals]);

//   useEffect(() => {
//     dispatch(showPurchasedProduct(studentPurchasedProduct));
//   }, [studentPurchasedProduct]);

//   const getData = async () => {
//     try {
//       setIsLoading(true);
//       const accessToken = await AsyncStorage.getItem('accessToken');
//       const params = {
//         active: true,
//         catagoryCode: selectedGoals[0].categoryName,
//         examId: selectedGoals[0].exams[0].examId,
//         keyFeature: 'ASSESSMENT',
//         state: 'PUBLISHED',
//         size: 30,
//       };
//       const [purchasedProductsResponse, allProductsResponse] =
//         await Promise.all([
//           getMyPurchasedProducts(accessToken),
//           getProductsData(accessToken, params),
//         ]);
//       const purchasedProductsBeforeFilter = purchasedProductsResponse.data;
//       const allProductsBeforeFilter = allProductsResponse.data?.content;
//       const purchasedProductAfterFilter = purchasedProductsBeforeFilter.filter(
//         (purchasedProduct) =>
//           purchasedProduct?.prop?.product?.keyFeature === 'ASSESSMENT'
//       );
//       const allProductsAfterFilter = allProductsBeforeFilter.filter(
//         (product) =>
//           (product?.productType === 'BASE' ||
//             product?.productType === 'HYBRID') &&
//           product?.keyFeature === 'ASSESSMENT'
//       );

//       allProductsAfterFilter.sort(
//         (a, b) => a.productTagDisplaySequence - b.productTagDisplaySequence
//       );

//       setStudentPurchasedProduct(purchasedProductAfterFilter);
//       setAllPurchaseProduct(purchasedProductAfterFilter);
//       const notPurchasedProducts = allProductsAfterFilter.filter((product) => {
//         return !purchasedProductAfterFilter.some(
//           (purchasedProduct) => purchasedProduct.prop.product?.id === product.id
//         );
//       });

//       const categorizedProducts = notPurchasedProducts.reduce(
//         (acc, product) => {
//           const tag = product.productTag;
//           const existingEntry = acc.find((entry) => entry.tag === tag);
//           if (existingEntry) {
//             existingEntry.products.push(product);
//           } else {
//             acc.push({
//               tag: tag,
//               products: [product],
//             });
//           }
//           return acc;
//         },
//         []
//       );
//       setShowProductInCategorized(categorizedProducts);
//       setAllCategorizedProduct(categorizedProducts);
//       dispatch(showProductsData(categorizedProducts));
//       setIsLoading(false);
//     } catch (error) {
//       if (error?.response?.status === 401 || error?.code === 'invalid_grant') {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: 'Login' }],
//         });
//         AsyncStorage.removeItem('accessToken');
//         notifyMessage('Login required');
//       } else {
//         notifyMessage('Something went wrong while showing product');
//       }
//       console.error('Error fetching while purchased product:', error);
//       setIsLoading(false);
//     }
//   };

//   const transFormProductTagName = (originalTagName) => {
//     let customName = '';
//     if (originalTagName == 'AITS') {
//       customName = 'ALL INDIA TEST SERIES';
//     } else if (originalTagName == 'MAHAPACK') {
//       customName = 'MAHAPACK';
//     } else if (originalTagName == 'STEP_BY_STEP_TEST') {
//       customName = 'STEP BY STEP TEST';
//     }
//     return customName;
//   };

//   const createFilterList = () => {
//     let allSubjectList = selectedGoals[0].exams[0].subjects.map((ele) => {
//       let obj = { ...ele, isChecked: false };
//       return obj;
//     });
//     let filterTypeList = [
//       { subject: 'ALL', isChecked: true, subjectId: 'ALL' },
//       ...allSubjectList,
//     ];
//     setFilterData(filterTypeList);
//   };

//   const handleButtonPress = (index, element) => {
//     const updatedData = [...filterData];
//     updatedData.forEach((ele) => (ele.isChecked = false));
//     updatedData[index].isChecked = true;
//     setFilterData(updatedData);
//     if (element.subjectId === 'ALL') {
//       setStudentPurchasedProduct(allPurchaseProduct);
//       setShowProductInCategorized(allCategorizedProduct);
//     } else {
//       const filteredPurchasedProducts = allPurchaseProduct.filter((product) => {
//         return product?.prop?.product?.productLineItems[0].subjects.some(
//           (subject) => subject.id === element.subjectId
//         );
//       });
//       setStudentPurchasedProduct(filteredPurchasedProducts);
//       const filteredCategorizedProduct = allCategorizedProduct.map((ele) => {
//         let matchProductBySubject = ele?.products?.filter((product) => {
//           if (
//             product?.productLineItems[0]?.subjects?.findIndex(
//               (subject) => subject.id === element.subjectId
//             ) != -1
//           ) {
//             return product;
//           }
//         });
//         let obj = { tag: ele.tag, products: matchProductBySubject };
//         return obj;
//       });
//       setShowProductInCategorized(filteredCategorizedProduct);
//     }
//     const buttonWidth = 100;
//     const scrollX = index * buttonWidth;
//     if (scrollViewRef.current) {
//       scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
//     }
//     if (productScrollRef.current) {
//       productScrollRef.current?.scrollTo({ x: 0, animated: true });
//     }
//   };

//   const showButtonState = (btnState) => {
//     if (btnState === 'INPROGRESS') {
//       return (
//         <Text
//           style={[
//             Fonts.fontSizeExtraSmall,
//             Fonts.fontWeightLarge,
//             Layout.textAlignCenter,
//             { color: Colors.buttonBorderColor },
//           ]}
//         >
//           Continue
//         </Text>
//       );
//     } else if (btnState === 'COMPLETED') {
//       return (
//         <Text
//           style={[
//             Fonts.fontSizeExtraSmall,
//             Fonts.fontWeightLarge,
//             Layout.textAlignCenter,
//             { color: Colors.buttonBorderColor },
//           ]}
//         >
//           Completed
//         </Text>
//       );
//     } else {
//       return (
//         <Text
//           style={[
//             Fonts.fontSizeExtraSmall,
//             Fonts.fontWeightLarge,
//             Layout.textAlignCenter,
//             { color: Colors.buttonBorderColor },
//           ]}
//         >
//           Start Now
//         </Text>
//       );
//     }
//   };

//   // const mapSubjectName = (subjectId) => {
//   //   switch (subjectId) {
//   //     case 'CUET_MATH':
//   //       return 'Mathematics';
//   //     case 'CUET_GT':
//   //       return 'General Test';
//   //       case 'CUET_GT':
//   //       return 'General Test';
//   //     default:
//   //       return subjectId;
//   //   }
//   // };

//   const mapSubjectName = (subjectId) => {
//     return subjectId.replace(/^CUET_/, '');
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor='#0D0D1B' barStyle='light-content' />
//       {isLoading ? (
//         <View style={styles.loader}>
//           <ActivityIndicator
//             size='large'
//             color={Colors.buttonBackgroundColor}
//           />
//         </View>
//       ) : (
//         <View>
//           <View style={{ backgroundColor: '#0D0D1B', paddingBottom: '1%' }}>
//             <Header
//               goToCoinScreen={goToCoinScreen}
//               openCategoryBottomSheet={openCategoryBottomSheet}
//             />
//             <ScrollView
//               ref={scrollViewRef}
//               horizontal={true}
//               showsHorizontalScrollIndicator={false}
//             >
//               <View
//                 style={[
//                   Layout.row,
//                   {
//                     marginVertical: '0%',
//                   },
//                 ]}
//               >
//                 {filterData.map((ele, i) => (
//                   <TouchableOpacity
//                     key={i}
//                     style={[
//                       styles.button,
//                       {
//                         borderColor: Colors.buttonBorderColor,
//                         borderWidth: ele.isChecked == true ? 2 : 0,
//                       },
//                     ]}
//                     onPress={() => {
//                       handleButtonPress(i, ele);
//                     }}
//                   >
//                     <Text
//                       style={[
//                         ele.isChecked == true
//                           ? styles.activeButton
//                           : styles.buttonText,
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                       ]}
//                     >
//                       {ele.subject}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>
//             </ScrollView>
//           </View>

//           <ScrollView
//             refreshControl={
//               <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//             }
//             contentContainerStyle={{ paddingBottom: '50%' }}
//           >
//             <ScrollView>
//               <View
//                 style={[Layout.paddingForFullScreen, { paddingBottom: '10%' }]}
//               >
//                 {studentPurchasedProduct?.length > 0 ? (
//                   <View
//                     style={[
//                       Layout.display,
//                       Layout.row,
//                       Layout.justifyContentBetween,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                         Fonts.textUppercase,
//                         { color: Colors.textGray },
//                       ]}
//                     >
//                       PRODUCT PURCHASED
//                     </Text>
//                     <TouchableOpacity onPress={goToProductPurchasedScreen}>
//                       <View
//                         style={[
//                           Layout.display,
//                           Layout.row,
//                           Layout.alignItemsCenter,
//                         ]}
//                       >
//                         <Text
//                           style={[
//                             Fonts.fontWeightTiny,
//                             Fonts.fontWeightLarge,
//                             {
//                               color: Colors.buttonTextColor,
//                               marginRight: 5,
//                             },
//                           ]}
//                         >
//                           SEE ALL
//                         </Text>
//                         <Image
//                           style={{ width: 7, height: 11, top: -1 }}
//                           source={Images.assessment.seeAllArrow}
//                           resizeMode='contain'
//                         />
//                       </View>
//                     </TouchableOpacity>
//                   </View>
//                 ) : null}

//                 {/* <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                   {studentPurchasedProduct?.map((item, i) => {
//                     const studentTenure = item.prop.product?.studentTenure;
//                     const tenureInDays = studentTenure
//                       ? studentTenure * 30
//                       : null;
//                     const endDate = item?.endDate;
//                     const remainingDays = moment(endDate).diff(
//                       moment(),
//                       'days'
//                     );
//                     return (
//                       <TouchableOpacity
//                         key={i}
//                         onPress={() =>
//                           gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
//                             item.productId
//                           )
//                         }
//                         style={[
//                           Layout.fullHeight,
//                           {
//                             backgroundColor: Colors.CardBackgroundColor,
//                             height: 100,
//                             borderRadius: 14,
//                             width: 241,
//                             margin: 12,
//                             marginTop: 6,
//                             paddingBottom: '4%',
//                             marginBottom: 5,
//                             marginLeft: 0,
//                           },
//                         ]}
//                       >
//                         <View style={[Layout.row]}>
//                           <View style={[{ width: '60%' }]}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 {
//                                   color: Colors.white,
//                                   marginLeft: '8%',
//                                   marginTop: '5%',
//                                 },
//                               ]}
//                               numberOfLines={2}
//                               ellipsizeMode='tail'
//                             >
//                               {item?.prop?.product?.productName}
//                             </Text>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeSmall,
//                                 Fonts.fontWeightSmall,
//                                 {
//                                   color: Colors.streakTextColor,
//                                   top: 5,
//                                   marginLeft: '8%',
//                                 },
//                               ]}
//                             >
//                               Expiring in {remainingDays + 1} days
//                             </Text>
//                           </View>
//                           <View
//                             style={[
//                               Layout.alignItemsEnd,
//                               { width: '36%', marginTop: '5%' },
//                             ]}
//                           >
//                             <Image
//                               source={{ uri: item?.prop?.product?.imageUrl }}
//                               style={styles.image}
//                             />
//                           </View>
//                         </View>
//                       </TouchableOpacity>
//                     );
//                   })}
//                 </ScrollView> */}

//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                   {studentPurchasedProduct?.map((item, i) => {
//                     // console.log('item',item)
//                     const studentTenure = item.prop.product?.studentTenure;
//                     const tenureInDays = studentTenure
//                       ? studentTenure * 30
//                       : null;
//                     const endDate = item?.endDate;
//                     const remainingDays = moment(endDate).diff(
//                       moment(),
//                       'days'
//                     );
//                     return (
//                       <Pressable
//                         key={i}
//                         onPress={() =>
//                           gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
//                             item.productId
//                           )
//                         }
//                         style={[
//                           {
//                             backgroundColor: Colors.CardBackgroundColor,
//                             height: 318,
//                             borderRadius: 14,
//                             width: 272,
//                             margin: 12,
//                             // marginTop: 6,
//                             // paddingBottom: "4%",
//                             // marginBottom: 5,
//                             marginLeft: 0,
//                           },
//                         ]}
//                       >
//                         <View>
//                           <Image
//                             source={{ uri: item?.prop?.product?.imageUrl }}
//                             style={styles.image}
//                           />
//                         </View>

//                         <Text
//                           style={[
//                             Fonts.fontSizeTiny,
//                             Fonts.fontWeightLarge,
//                             {
//                               color: Colors.white,
//                               marginLeft: '5%',
//                               marginTop: '5%',
//                             },
//                           ]}
//                           numberOfLines={2}
//                           ellipsizeMode='tail'
//                         >
//                           {item?.prop?.product?.productName}
//                         </Text>

//                         <View
//                           style={[
//                             Layout.rowHCenter,
//                             { width: '60%', marginLeft: '5%' },
//                           ]}
//                         >
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightSmall,
//                               {
//                                 color: Colors.streakTextColor,
//                                 marginRight: '5%',
//                               },
//                             ]}
//                           >
//                             {item?.prop?.product?.linkedAssessment?.length > 0
//                               ? `${item?.prop?.product?.linkedAssessment?.length} mocks`
//                               : null}
//                           </Text>

//                           {item?.prop?.product?.productLineItems[0]?.subjects
//                             ?.length > 0 ? (
//                             <>
//                               <View
//                                 style={{
//                                   width: 6,
//                                   height: 6,
//                                   borderRadius: 6,
//                                   backgroundColor: Colors.streakTextColor,
//                                 }}
//                               />
//                               <Text
//                                 style={[
//                                   Fonts.fontSizeSmall,
//                                   Fonts.fontWeightSmall,
//                                   {
//                                     color: Colors.streakTextColor,
//                                     marginLeft: '5%',
//                                   },
//                                 ]}
//                               >
//                                 {item?.prop?.product?.productLineItems[0]
//                                   ?.subjects?.length === 1 ? (
//                                   <>
//                                     {mapSubjectName(
//                                       item?.prop?.product?.productLineItems[0]
//                                         ?.subjects[0]?.id
//                                     )}
//                                   </>
//                                 ) : (
//                                   `${item?.prop?.product?.productLineItems[0]?.subjects?.length} Subjects`
//                                 )}
//                               </Text>
//                             </>
//                           ) : (
//                             <>
//                               <View
//                                 style={{
//                                   width: 6,
//                                   height: 6,
//                                   borderRadius: 6,
//                                   backgroundColor: Colors.streakTextColor,
//                                 }}
//                               />
//                               <Text
//                                 style={[
//                                   Fonts.fontSizeSmall,
//                                   Fonts.fontWeightSmall,
//                                   {
//                                     color: Colors.streakTextColor,
//                                     marginLeft: '5%',
//                                   },
//                                 ]}
//                               >
//                                 {`${selectedGoals[0]?.exams[0]?.subjects?.length} Subjects`}
//                               </Text>
//                             </>
//                           )}
//                         </View>
//                         <View style={{ paddingLeft: '4%', paddingRight: '4%' }}>
//                           <View style={styles.horizontalLine} />
//                         </View>
//                         <View style={[Layout.rowHCenter, Layout.fullWidth]}>
//                           <View
//                             style={[
//                               Layout.rowHCenter,
//                               {
//                                 marginTop: '4%',
//                                 marginLeft: '5%',
//                                 width: '60%',
//                               },
//                             ]}
//                           >
//                             {item?.prop?.product?.totalPriceAfterDiscount ==
//                             item?.prop?.product?.totalPrice ? (
//                               <View style={[Layout.rowHCenter]}>
//                                 <Image
//                                   style={{
//                                     width: 18,
//                                     height: 18,
//                                     marginRight: '0%',
//                                     marginLeft: '4%',
//                                   }}
//                                   source={Images.header.coin}
//                                   resizeMode='contain'
//                                 />
//                                 <View style={styles.overlay} />
//                                 <Text
//                                   style={[
//                                     styles.text,
//                                     { left: 3, color: '#FEE98D' },
//                                   ]}
//                                 >
//                                   {Math.floor(item?.prop?.product?.totalPrice)}
//                                 </Text>
//                               </View>
//                             ) : null}

//                             <View style={[Layout.rowHCenter]}>
//                               <Image
//                                 style={{
//                                   width: 20,
//                                   height: 20,
//                                   // left: 10,
//                                 }}
//                                 source={Images.header.coin}
//                                 resizeMode='contain'
//                               />
//                               <Text
//                                 style={[
//                                   Fonts.fontSizeTiny,
//                                   Fonts.fontWeightLarge,
//                                   { left: 5, color: Colors.white },
//                                 ]}
//                               >
//                                 {Math.floor(
//                                   item?.prop?.product?.totalPriceAfterDiscount
//                                 )}
//                               </Text>
//                             </View>

//                             <View style={[Layout.rowHCenter]}>
//                               <Text
//                                 style={[
//                                   Fonts.fontSizeSmall,
//                                   Fonts.fontWeightSmall,
//                                   {
//                                     color: Colors.white,
//                                     opacity: Opacity.opacity,
//                                     top: 2,
//                                     left: 10,
//                                   },
//                                 ]}
//                               >
//                                 or
//                               </Text>
//                               <Text
//                                 style={[
//                                   Fonts.fontSizeTiny,
//                                   Fonts.fontWeightLarge,
//                                   { left: 15, color: Colors.white },
//                                 ]}
//                               >
//                                 ₹
//                                 {Math.floor(
//                                   item?.prop?.product?.totalPriceAfterDiscount
//                                 )}
//                               </Text>
//                             </View>
//                           </View>
//                           {item?.prop?.product?.flatDiscountPercent != 0 ? (
//                             <View style={{ width: '50%' }}>
//                               <View
//                                 style={{
//                                   width: 72,
//                                   height: 21,
//                                   backgroundColor: '#3DD598',
//                                   borderRadius: 10,
//                                   marginLeft: '10%',
//                                 }}
//                               >
//                                 <Text
//                                   style={[
//                                     Fonts.fontSizeTiny,
//                                     Fonts.fontWeightSmall,
//                                     Layout.textAlignCenter,
//                                     { color: Colors.white },
//                                   ]}
//                                 >
//                                   {`${item?.prop?.product?.flatDiscountPercent}% off`}
//                                 </Text>
//                               </View>
//                             </View>
//                           ) : null}
//                         </View>
//                         <View
//                           style={{
//                             paddingLeft: '4%',
//                             paddingRight: '4%',
//                             marginTop: '3%',
//                           }}
//                         >
//                           <TouchableOpacity
//                             style={[
//                               Layout.fullWidth,
//                               {
//                                 height: 34,
//                                 borderRadius: 8,
//                                 borderWidth: 1,
//                                 borderColor: Colors.buttonBorderColor,
//                                 backgroundColor: '#09070E',
//                                 justifyContent: 'center',
//                               },
//                             ]}
//                             onPress={() =>
//                               gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
//                                 item?.productId
//                               )
//                             }
//                           >
//                             {showButtonState(item?.state)}
//                           </TouchableOpacity>
//                         </View>
//                       </Pressable>
//                     );
//                   })}
//                 </ScrollView>

//                 <View style={[{ marginTop: '3%' }]}>
//                   <TouchableOpacity
//                     onPress={() => setreferAndEarnBottomsheetVisible(true)}
//                   >
//                     <LinearGradient
//                       start={{ x: 0.0, y: 0.0 }}
//                       end={{ x: 1.0, y: 0.0 }}
//                       colors={['#F0C654', '#F3D678', '#D6BDA6']}
//                       style={[
//                         Layout.fullWidth,
//                         Layout.paddingForCard,
//                         {
//                           borderRadius: 16,
//                           height: 67,
//                           paddingTop: '2%',
//                         },
//                       ]}
//                     >
//                       <View
//                         style={[
//                           Layout.row,
//                           Layout.alignItemsCenter,
//                           Layout.justifyContentBetween,
//                         ]}
//                       >
//                         <Text
//                           style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}
//                         >
//                           Refer & Earn 100 coins
//                         </Text>
//                         <Image
//                           style={{ width: 23, height: 12 }}
//                           source={Images.homeScreen.referRightArrow}
//                           resizeMode={'contain'}
//                         />
//                       </View>
//                       <Text
//                         style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}
//                       >
//                         Invite your friends today!
//                       </Text>
//                     </LinearGradient>
//                   </TouchableOpacity>
//                 </View>

//                 {showProductInCategorized?.length === 0 ? (
//                   <Text
//                     style={{
//                       textAlign: 'center',
//                       marginTop: '50%',
//                       fontSize: 18,
//                       fontWeight: '700',
//                       color: 'white',
//                     }}
//                   >
//                     Product not found
//                   </Text>
//                 ) : (
//                   <>
//                     {showProductInCategorized.map((item, i) => (
//                       <View style={{ marginTop: '1%' }} key={i}>
//                         {item?.products?.length > 0 ? (
//                           <View
//                             style={[
//                               Layout.display,
//                               Layout.rowHCenter,
//                               Layout.justifyContentBetween,
//                               { marginTop: '2%' },
//                             ]}
//                           >
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 Fonts.textUppercase,
//                                 { color: Colors.textGray },
//                               ]}
//                             >
//                               {transFormProductTagName(item.tag)}
//                             </Text>

//                             <TouchableOpacity
//                               onPress={() => goToRecommendedScreen(item)}
//                             >
//                               <View
//                                 style={[
//                                   Layout.display,
//                                   Layout.row,
//                                   Layout.alignItemsCenter,
//                                 ]}
//                               >
//                                 <Text
//                                   style={[
//                                     Fonts.fontWeightTiny,
//                                     Fonts.fontWeightLarge,
//                                     {
//                                       color: Colors.buttonTextColor,
//                                       marginRight: 5,
//                                     },
//                                   ]}
//                                 >
//                                   SEE ALL
//                                 </Text>
//                                 <Image
//                                   style={{ width: 7, height: 11 }}
//                                   source={Images.assessment.seeAllArrow}
//                                   resizeMode='contain'
//                                 />
//                               </View>
//                             </TouchableOpacity>
//                           </View>
//                         ) : null}

//                         <ScrollView
//                           horizontal
//                           showsHorizontalScrollIndicator={false}
//                           ref={productScrollRef}
//                         >
//                           {item?.products?.map((item) => {
//                             return (
//                               <Pressable
//                                 key={item?.id}
//                                 style={[
//                                   {
//                                     backgroundColor: Colors.CardBackgroundColor,
//                                     height: 318,
//                                     borderRadius: 14,
//                                     width: 272,
//                                     margin: 12,
//                                     marginLeft: 0,
//                                     marginTop: 14,
//                                   },
//                                 ]}
//                                 onPress={() =>
//                                   gotoProductInfositeBeforeEnrollScreen(
//                                     item?.id
//                                   )
//                                 }
//                               >
//                                 <View>
//                                   <Image
//                                     source={{ uri: item?.imageUrl }}
//                                     style={styles.image}
//                                   />
//                                 </View>

//                                 <Text
//                                   style={[
//                                     Fonts.fontSizeTiny,
//                                     Fonts.fontWeightLarge,
//                                     {
//                                       color: Colors.white,
//                                       marginLeft: '5%',
//                                       marginTop: '5%',
//                                     },
//                                   ]}
//                                   numberOfLines={2}
//                                   ellipsizeMode='tail'
//                                 >
//                                   {item?.productName}
//                                 </Text>

//                                 <View
//                                   style={[
//                                     Layout.rowHCenter,
//                                     { width: '60%', marginLeft: '5%' },
//                                   ]}
//                                 >
//                                   <Text
//                                     style={[
//                                       Fonts.fontSizeSmall,
//                                       Fonts.fontWeightSmall,
//                                       {
//                                         color: Colors.streakTextColor,
//                                         marginRight: '5%',
//                                       },
//                                     ]}
//                                   >
//                                     {item?.linkedAssessment?.length > 0
//                                       ? `${item?.linkedAssessment?.length} mocks`
//                                       : null}
//                                   </Text>

//                                   {item?.productLineItems[0]?.subjects?.length >
//                                   0 ? (
//                                     <>
//                                       <View
//                                         style={{
//                                           width: 6,
//                                           height: 6,
//                                           borderRadius: 6,
//                                           backgroundColor:
//                                             Colors.streakTextColor,
//                                         }}
//                                       />
//                                       <Text
//                                         style={[
//                                           Fonts.fontSizeSmall,
//                                           Fonts.fontWeightSmall,
//                                           {
//                                             color: Colors.streakTextColor,
//                                             marginLeft: '5%',
//                                           },
//                                         ]}
//                                       >
//                                         {item?.productLineItems[0]?.subjects
//                                           ?.length === 1 ? (
//                                           <>
//                                             {mapSubjectName(
//                                               item?.productLineItems[0]
//                                                 ?.subjects[0]?.id
//                                             )}
//                                           </>
//                                         ) : (
//                                           `${item?.productLineItems[0]?.subjects?.length} Subjects`
//                                         )}
//                                       </Text>
//                                     </>
//                                   ) : (
//                                     <>
//                                       <View
//                                         style={{
//                                           width: 6,
//                                           height: 6,
//                                           borderRadius: 6,
//                                           backgroundColor:
//                                             Colors.streakTextColor,
//                                         }}
//                                       />
//                                       <Text
//                                         style={[
//                                           Fonts.fontSizeSmall,
//                                           Fonts.fontWeightSmall,
//                                           {
//                                             color: Colors.streakTextColor,
//                                             marginLeft: '5%',
//                                           },
//                                         ]}
//                                       >
//                                         {`${selectedGoals[0]?.exams[0]?.subjects?.length} Subjects`}
//                                       </Text>
//                                     </>
//                                   )}
//                                 </View>
//                                 <View
//                                   style={{
//                                     paddingLeft: '4%',
//                                     paddingRight: '4%',
//                                   }}
//                                 >
//                                   <View style={styles.horizontalLine} />
//                                 </View>
//                                 <View
//                                   style={[Layout.rowHCenter, Layout.fullWidth]}
//                                 >
//                                   <View
//                                     style={[
//                                       Layout.rowHCenter,
//                                       {
//                                         marginTop: '4%',
//                                         marginLeft: '5%',
//                                         width: '60%',
//                                       },
//                                     ]}
//                                   >
//                                     {item?.totalPriceAfterDiscount !=
//                                     item?.totalPrice ? (
//                                       <View
//                                         style={[
//                                           Layout.rowHCenter,
//                                           {
//                                             position: 'relative',
//                                           },
//                                         ]}
//                                       >
//                                         <Image
//                                           style={{
//                                             width: 18,
//                                             height: 18,
//                                           }}
//                                           source={Images.header.coin}
//                                           resizeMode='contain'
//                                         />
//                                         <View style={styles.overlay} />
//                                         <Text
//                                           style={[
//                                             styles.text,
//                                             { color: '#FEE98D' },
//                                           ]}
//                                         >
//                                           {Math.floor(item?.totalPrice)}
//                                         </Text>
//                                       </View>
//                                     ) : null}

//                                     <View
//                                       style={[
//                                         Layout.rowHCenter,
//                                         { marginLeft: 3 },
//                                       ]}
//                                     >
//                                       <Image
//                                         style={{
//                                           width: 20,
//                                           height: 20,
//                                         }}
//                                         source={Images.header.coin}
//                                         resizeMode='contain'
//                                       />
//                                       <Text
//                                         style={[
//                                           Fonts.fontSizeTiny,
//                                           Fonts.fontWeightLarge,
//                                           { color: Colors.white },
//                                         ]}
//                                       >
//                                         {Math.floor(
//                                           item?.totalPriceAfterDiscount
//                                         )}
//                                       </Text>
//                                     </View>

//                                     <View style={[Layout.rowHCenter]}>
//                                       <Text
//                                         style={[
//                                           Fonts.fontSizeSmall,
//                                           Fonts.fontWeightSmall,
//                                           {
//                                             color: Colors.white,
//                                             opacity: Opacity.opacity,
//                                             top: 2,
//                                             paddingHorizontal: 5,
//                                           },
//                                         ]}
//                                       >
//                                         or
//                                       </Text>
//                                       <Text
//                                         style={[
//                                           Fonts.fontSizeTiny,
//                                           Fonts.fontWeightLarge,
//                                           { color: Colors.white },
//                                         ]}
//                                       >
//                                         ₹
//                                         {Math.floor(
//                                           item?.totalPriceAfterDiscount
//                                         )}
//                                       </Text>
//                                     </View>
//                                   </View>
//                                   {item?.flatDiscountPercent != 0 ? (
//                                     <View style={{ width: '50%' }}>
//                                       <View
//                                         style={{
//                                           width: 72,
//                                           height: 21,
//                                           backgroundColor: '#3DD598',
//                                           borderRadius: 10,
//                                           marginLeft: '10%',
//                                         }}
//                                       >
//                                         <Text
//                                           style={[
//                                             Fonts.fontSizeTiny,
//                                             Fonts.fontWeightSmall,
//                                             Layout.textAlignCenter,
//                                             { color: Colors.white },
//                                           ]}
//                                         >
//                                           {`${item?.flatDiscountPercent}% off`}
//                                         </Text>
//                                       </View>
//                                     </View>
//                                   ) : null}
//                                 </View>
//                                 <View
//                                   style={{
//                                     paddingLeft: '4%',
//                                     paddingRight: '4%',
//                                     marginTop: '3%',
//                                   }}
//                                 >
//                                   <TouchableOpacity
//                                     style={[
//                                       Layout.fullWidth,
//                                       {
//                                         height: 34,
//                                         borderRadius: 8,
//                                         borderWidth: 1,
//                                         borderColor: Colors.buttonBorderColor,
//                                         backgroundColor: '#09070E',
//                                         justifyContent: 'center',
//                                       },
//                                     ]}
//                                     onPress={() =>
//                                       gotoProductInfositeBeforeEnrollScreen(
//                                         item?.id
//                                       )
//                                     }
//                                   >
//                                     {/* {showButtonState(item?.state)} */}
//                                     <Text
//                                       style={[
//                                         Fonts.fontSizeExtraSmall,
//                                         Fonts.fontWeightLarge,
//                                         Layout.textAlignCenter,
//                                         {
//                                           color: Colors.buttonBorderColor,
//                                         },
//                                       ]}
//                                     >
//                                       Enroll Now
//                                     </Text>
//                                   </TouchableOpacity>
//                                 </View>
//                               </Pressable>
//                             );
//                           })}
//                         </ScrollView>
//                       </View>
//                     ))}
//                   </>
//                 )}
//               </View>
//             </ScrollView>
//           </ScrollView>
//         </View>
//       )}

//       <ChangeYourCategoryBottomSheet
//         setchangeYourCategoryBottomsheetVisible={
//           setchangeYourCategoryBottomsheetVisible
//         }
//         changeYourCategoryBottomsheetVisible={
//           changeYourCategoryBottomsheetVisible
//         }
//       />
//       <ReferandearnBottomsheet
//         setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
//         referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
//       />
//     </View>
//   );
// };
// export default LandingAssesment;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.screenBackgroundColor,
//   },
//   loader: {
//     minHeight: '100%',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   indicatorText: {
//     fontSize: 18,
//     marginTop: 12,
//     color: 'white',
//   },
//   examTypeText: {
//     fontSize: 22,
//     color: '#31569A',
//     fontStyle: 'normal',
//     lineHeight: 33,
//     fontWeight: 500,
//   },
//   viewAllText: {
//     fontSize: 14,
//     color: '#F26D0C',
//     fontStyle: 'normal',
//     lineHeight: 21,
//     fontWeight: 400,
//     textDecorationLine: 'underline',
//   },
//   card: {
//     backgroundColor: Colors.CardBackgroundColor,
//     width: 241,
//     borderRadius: 16,
//     height: 124,
//     margin: 12,
//     marginLeft: 0,
//     // padding: "6%",
//   },
//   getRewardView: {
//     width: 'auto',
//     height: 20,
//     borderRadius: 3,
//     justifyContent: 'center',
//     padding: '1%',
//     paddingLeft: '1%',
//     backgroundColor: Colors.getRewardCardBackgroundColor,
//     position: 'absolute',
//     top: -10,
//     left: 12,
//   },
//   image: {
//     width: 272,
//     height: 155,
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: 12,
//     resizeMode: 'contain',
//   },
//   content: {
//     padding: 20,
//   },
//   title: {
//     fontSize: 18,
//     marginBottom: 10,
//     fontFamily: 'Poppins-Regular',
//     lineHeight: 27,
//     color: '#0A1F44',
//   },
//   subtitle: {
//     fontFamily: 'Poppins-Regular',
//     fontSize: 12,
//     fontWeight: '400',
//     lineHeight: 18,
//     color: '#69788C',
//     fontStyle: 'normal',
//     marginLeft: '2%',
//   },
//   description: {
//     fontFamily: 'Poppins-Regular',
//     marginTop: '0%',
//     height: 90,
//     width: '60%',
//     flexWrap: 'wrap',
//   },
//   verticalwidth: {
//     backgroundColor: 'white',
//     borderRadius: 5,
//     marginTop: '3%',
//     width: '100%',
//     borderColor: '#E2E2E2',
//     borderWidth: 1,
//     elevation: 2,
//   },
//   button: {
//     height: 45,
//     borderRadius: 12,
//     backgroundColor: Colors.CardBackgroundColor,
//     paddingLeft: 22,
//     paddingRight: 22,
//     alignItems: 'center',
//     justifyContent: 'center',
//     margin: 6,
//     marginRight: 1,
//     marginTop: 0,
//   },
//   activeButton: {
//     color: Colors.buttonBorderColor,
//   },
//   buttonText: {
//     color: Colors.streakTextColor,
//     opacity: Opacity.opacity,
//   },
//   overlay: {
//     position: 'absolute',
//     backgroundColor: 'white',
//     height: 1,
//     left: 2,
//     width: '96%',
//   },
//   text: {
//     fontSize: 11,
//     fontWeight: '400',
//   },
//   horizontalLine: {
//     width: '100%',
//     height: 1,
//     backgroundColor: '#373746',
//     marginTop: '3%',
//   },
// });

import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Header } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { MMKV } from 'react-native-mmkv';
import { notifyMessage } from '../../utils/error-toast-API';
import { getClassWork } from '../../services/getClassWorkService';
import { ActivityIndicator } from 'react-native';

const storage = new MMKV();

const ClassWork = () => {
  const { Layout, Images, Fonts } = useTheme();
  const scrollViewRef = useRef(null);
  const navigation = useNavigation();
  const [selectedSubject, setSelectedSubject] = useState();
  const [subjectListData, setSubjectListData] = useState([
    { displaySeq: '0', active: true, name: 'All', subjectId: '' },
  ]);
  const [loading, setLoading] = useState(false);
  const [gradeId, setGradeId] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [currentlyLiveData, setCurrentlyLiveData] = useState([]);
  const [completedData, setCompletedData] = useState([]);
  const [missedData, setMissedData] = useState([]);

  useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const subjectDetails = showDetails ? JSON.parse(showDetails) : null;
    console.log('SubSUbsub', subjectDetails);
    setGradeId(subjectDetails?.gradeId);
    setSectionId(subjectDetails?.partnerSectionId);

    setSubjectListData([
      { displaySeq: '0', active: true, name: 'All', subjectId: '' },
      ...(subjectDetails && subjectDetails.subjectList ? subjectDetails.subjectList : []),
    ]);
    // setSubjectListData(subjectDetails?.subjectList);
    // setSubjectList(subjectDetails?.subjectList);
    setSelectedSubject('All');
    getChapter('');
  }, []);

  useEffect(() => {
    console.log('subjectListData', subjectListData);
  }, [subjectListData]);

  const getChapter = (subjectId) => {
    const accessToken = storage.getString('access_token');
    setLoading(true);
    let parameters = {
      subjectId: subjectId,
      gradeId: gradeId,
      sectionId: sectionId,
    };
    console.log('parameters', parameters);
    getClassWork(accessToken, parameters)
      .then((res) => {
        console.log('classWorkResponse', res.data);

        // Filter data based on groupTag
        const currentlyLive = res.data.filter((item) => item.groupTag === 'CURRENTLY LIVE');
        const completed = res.data.filter((item) => item.groupTag === 'COMPLETED');
        const missed = res.data.filter(
          (item) => item.groupTag !== 'CURRENTLY LIVE' && item.groupTag !== 'COMPLETED'
        );
        setCurrentlyLiveData(currentlyLive);
        setCompletedData(completed);
        setMissedData(missed);

        setLoading(false);
      })
      .catch((error) => {
        // console.log('error', error);
        notifyMessage('Something Went Wrong', error);
      });
  };

  return (
    <View>
      <View style={{ backgroundColor: '#0D0D1B' }}>
        <Header />
      </View>
      <ScrollView contentContainerStyle={[Layout.paddingForFullScreen, { paddingBottom: '30%' }]}>
        <Image source={Images.assessment.SchoolImage} style={{ width: '100%', height: 140 }} />
        <View style={{ marginTop: '2%' }}>
          <ScrollView ref={scrollViewRef} horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%' }]}>
              {subjectListData.map((ele) => (
                <TouchableOpacity
                  key={ele.subjectId}
                  style={[
                    styles.button,
                    {
                      borderColor: Colors.buttonBorderColor,
                      borderWidth: ele.name === selectedSubject ? 1 : 0,
                    },
                  ]}
                  // onPress={() => {
                  //   handleButtonPress(ele, i);
                  // }}
                  onPress={() => {
                    getChapter(ele?.subjectId);
                    setSelectedSubject(ele?.name);
                  }}
                >
                  <Text
                    style={[
                      ele.name === selectedSubject ? styles.activeButtonText : styles.buttonText,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {ele.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {currentlyLiveData?.length > 0 && (
          <View style={{}}>
            <Text
              style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.streakTextColor }]}
            >
              CURRENTLY LIVE
            </Text>
            <View>
              {loading ? (
                <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
              ) : (
                currentlyLiveData.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.rowHCenter,
                        Layout.justifyContentBetween,
                        {
                          backgroundColor: Colors.CardBackgroundColor,
                          borderRadius: 14,
                          marginTop: '3%',
                          marginBottom: '2%',
                        },
                      ]}
                      onPress={() =>
                        navigation.navigate('Instructions', { assessmentId: item?.assessmentId })
                      }
                    >
                      <View>
                        <Text
                          style={[
                            Fonts.fontWeightLarge,
                            Fonts.fontSizeTiny,
                            { color: Colors.white },
                          ]}
                        >
                          {item.assessmentName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              opacity: Opacity.opacity,
                              marginTop: '2%',
                            },
                          ]}
                        >
                          {item.totalQuestions} Questions {item.totalTime} mins
                        </Text>
                      </View>
                      <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          </View>
        )}

        {completedData > 0 && (
          <View style={{ marginTop: '5%' }}>
            <Text
              style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.streakTextColor }]}
            >
              COMPLETED
            </Text>
            <View>
              {completedData.map((item) => {
                return (
                  <View
                    key={item.id}
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        marginTop: '3%',
                        marginBottom: '2%',
                      },
                    ]}
                  >
                    <Text
                      style={[Fonts.fontWeightLarge, Fonts.fontSizeTiny, { color: Colors.white }]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        {
                          color: Colors.streakTextColor,
                          marginVertical: '3%',
                          fontStyle: 'italic',
                        },
                      ]}
                    >
                      Completed on {item.completeOn}
                    </Text>
                    <TouchableOpacity style={[Layout.rowHCenter, { gap: 6 }]}>
                      <Text
                        style={[
                          Fonts.fontWeightSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.buttonBackgroundColor },
                        ]}
                      >
                        View Report
                      </Text>
                      <AntDesign name="right" color={'#27D4FA'} size={12} />
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {missedData > 0 && (
          <View style={{ marginTop: '5%' }}>
            <Text
              style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.streakTextColor }]}
            >
              MISSED CLASS WORK
            </Text>
            <View>
              {missedData.map((item) => {
                return (
                  <View
                    key={item.id}
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        marginTop: '3%',
                        marginBottom: '2%',
                      },
                    ]}
                  >
                    <Text
                      style={[Fonts.fontWeightLarge, Fonts.fontSizeTiny, { color: Colors.white }]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        {
                          color: Colors.streakTextColor,
                          marginVertical: '3%',
                          fontStyle: 'italic',
                        },
                      ]}
                    >
                      Completed on {item.completeOn}
                    </Text>
                    <TouchableOpacity style={[Layout.row, Layout.itemsCenter, { gap: 6 }]}>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.buttonBackgroundColor },
                        ]}
                      >
                        View Report
                      </Text>
                      <AntDesign name="right" color={'#27D4FA'} size={12} />
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default ClassWork;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  activeButtonText: {
    color: Colors.buttonBorderColor,
  },
});
