/* eslint-disable prettier/prettier */
/* eslint-disable indent */
// import React, { useState } from "react";
// import {
//   View,
//   Button,
//   Modal,
//   StyleSheet,
//   TouchableOpacity,
//   Text,
//   Image,
//   ScrollView,
// } from "react-native";
// import { Colors, Opacity } from "../../theme/Variables";
// import { useTheme } from "../../hooks";
// import AntDesign from "react-native-vector-icons/AntDesign";
// import { sampleQuestion } from "../Modal/SampleQuestions";
// import { useSelector, useDispatch } from "react-redux";
// import { storeCurrentQuestionIndex } from "mobile-app-rn/src/store/questionGridBottomSheetData";

// const QuestionGridBottmsheet = (props) => {
//   const {
//     setQuestionGridBottomSheet,
//     questionGridBottomSheet,
//     sectionQustions,
//     currentQuestionIndex,
//     currentQuestionIndexFromSolution,
//     getSectionIndex,
//     getCurrentQuestionIndex,
//     openFrom,
//     allANswersAfterSubmit,
//     assessmentInstruction,
//     scholarShipName,
//   } = props;
//   const { Layout, Images, Fonts } = useTheme();

//   // const getQuestionGridDataFromRedux = useSelector(
//   //   (state) => state.questionGridBottomSheetData.allQuestionsGridContainer
//   // );
//   // const getCurrentIndex = useSelector(
//   //   (state) => state.questionGridBottomSheetData.currentQuestionIndex
//   // );
//   // const getSaveAndMarkedForReviewDataFromRedux = useSelector(
//   //   (state) => state.questionGridBottomSheetData.saveAndnextMarkedForreviewData
//   // );

//   const handleSlideDown = () => {
//     setQuestionGridBottomSheet(false);
//   };

//   return (
//     <View style={styles.container}>
//       <Modal
//         visible={questionGridBottomSheet}
//         animationType="slide"
//         transparent={true}

//         // onRequestClose={closeBottomSheet}
//       >
//         <View style={styles.modalContainer}>
//           {/* Content of the bottom sheet */}
//           <View
//             style={[
//               styles.bottomSheetContent,
//               Layout.paddingForCard,
//               { backgroundColor: Colors.bottomTabBackgroundColor },
//             ]}
//           >
//             <TouchableOpacity
//               onPress={handleSlideDown}
//               style={{ position: "absolute", top: -35, left: "98%" }}
//             >
//               <AntDesign name="close" size={24} color="gray" />
//             </TouchableOpacity>
//             <View style={styles.center}>
//               <TouchableOpacity
//                 style={styles.slideIndicator}
//                 onPress={handleSlideDown}
//               >
//                 <AntDesign name="minus" size={24} color="#2F2B3A" />
//               </TouchableOpacity>
//             </View>
//             <ScrollView
//               contentContainerStyle={styles.scrollContentContainer}
//               showsVerticalScrollIndicator={false}
//             >
//               <View
//                 style={[
//                   Layout.fullWidth,
//                   Layout.paddingForCard,
//                   Layout.autoHeight,
//                   {
//                     backgroundColor: Colors.CardBackgroundColor,
//                     borderRadius: 12,
//                     marginTop: "5%",
//                   },
//                 ]}
//               >
//                 {openFrom === "assessment" ? (
//                   <View>
//                     <View
//                       style={[
//                         Layout.row,
//                         Layout.justifyContentBetween,
//                         { paddingLeft: "3%", paddingRight: "3%" },
//                       ]}
//                     >
//                       <View>
//                         <View style={[Layout.rowHCenter]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.notAnswered}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Not answered
//                           </Text>
//                         </View>
//                         <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.notVisited}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Not visited
//                           </Text>
//                         </View>
//                         <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.current}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Current
//                           </Text>
//                         </View>
//                       </View>
//                       <View>
//                         <View style={[Layout.rowHCenter]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.attempted}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Correct Answered
//                           </Text>
//                         </View>
//                         <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.markedAndAnswered}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Marked & answered
//                           </Text>
//                         </View>
//                         <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.marked}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Marked for review
//                           </Text>
//                         </View>
//                       </View>
//                     </View>
//                   </View>
//                 ) : (
//                   <View>
//                     <View
//                       style={[
//                         Layout.row,
//                         Layout.justifyContentBetween,
//                         { paddingLeft: "3%", paddingRight: "3%" },
//                       ]}
//                     >
//                       <View>
//                         <View style={[Layout.rowHCenter]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.notAnswered}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Incorrect answered
//                           </Text>
//                         </View>
//                         <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.current}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Current
//                           </Text>
//                         </View>
//                       </View>
//                       <View>
//                         <View style={[Layout.rowHCenter]}>
//                           <Image
//                             style={{ width: 20, height: 20, marginRight: "5%" }}
//                             source={Images.instructions.attempted}
//                             resizeMode={"contain"}
//                           />
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightTiny,
//                               { color: Colors.white, opacity: Opacity.opacity },
//                             ]}
//                           >
//                             Correct Answered
//                           </Text>
//                         </View>
//                       </View>
//                     </View>
//                   </View>
//                 )}
//               </View>
//               {assessmentInstruction?.map((ele, i) => (
//                 <View key={i}>
//                   {scholarShipName === "Scholarship Test" ? (
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                         {
//                           color: Colors.white,
//                           marginTop: "6%",
//                           opacity: Opacity.opacity,
//                         },
//                       ]}
//                     >
//                       {ele.sectionName}
//                     </Text>
//                   ) : (
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                         {
//                           color: Colors.white,
//                           marginTop: "6%",
//                           opacity: Opacity.opacity,
//                         },
//                       ]}
//                     >
//                       {ele.sectionName}
//                     </Text>
//                   )}
//                 </View>
//               ))}

//               <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
//                 {openFrom === "assessment"
//                   ? sectionQustions?.map((ele, index) => (
//                       <View
//                         key={index}
//                         style={{
//                           flexDirection: "row",
//                           marginRight: "2.5%",
//                           // flexWrap:'wrap',
//                           marginBottom: "3%",
//                           marginTop: "5%",
//                         }}
//                       >
//                         <TouchableOpacity
//                           onPress={() => {
//                             getSectionIndex(index);
//                           }}
//                           style={[
//                             styles.questionsGridBox,
//                             {
//                               borderColor:
//                                 currentQuestionIndex === index
//                                   ? "#6696E0"
//                                   : ele.status === "SAVE_AND_MARK_FOR_REVIEW"
//                                   ? "#B98A23"
//                                   : ele.status === "MARK_FOR_REVIEW_AND_NEXT"
//                                   ? "#B98A23"
//                                   : ele.status === "SAVE_AND_NEXT"
//                                   ? "#007A4B"
//                                   : ele.status === "NOt_Answered"
//                                   ? "red"
//                                   : "#69788C",
//                             },
//                           ]}
//                         >
//                           <Text
//                             style={{
//                               color: "#fff",
//                               fontSize: 14,
//                               fontWeight: "700",
//                               textAlign: "center",
//                             }}
//                           >
//                             {index + 1}
//                           </Text>
//                           {currentQuestionIndex === index ? (
//                             <Image
//                               style={[
//                                 {
//                                   width: 20,
//                                   height: 20,
//                                   position: "absolute",
//                                   top: -9,
//                                   left: 28,
//                                 },
//                               ]}
//                               source={Images.instructions.current}
//                               resizeMode="contain"
//                             />
//                           ) : ele.status === "SAVE_AND_MARK_FOR_REVIEW" ? (
//                             <Image
//                               style={[
//                                 {
//                                   width: 20,
//                                   height: 20,
//                                   position: "absolute",
//                                   top: -9,
//                                   left: 28,
//                                 },
//                               ]}
//                               source={Images.instructions.markedAndAnswered}
//                               resizeMode="contain"
//                             />
//                           ) : ele.status === "MARK_FOR_REVIEW_AND_NEXT" ? (
//                             <Image
//                               style={[
//                                 {
//                                   width: 20,
//                                   height: 20,
//                                   position: "absolute",
//                                   top: -9,
//                                   left: 28,
//                                 },
//                               ]}
//                               source={Images.instructions.marked}
//                               resizeMode="contain"
//                             />
//                           ) : ele.status === "SAVE_AND_NEXT" ? (
//                             <Image
//                               style={[
//                                 {
//                                   width: 20,
//                                   height: 20,
//                                   position: "absolute",
//                                   top: -9,
//                                   left: 28,
//                                 },
//                               ]}
//                               source={Images.instructions.attempted}
//                               resizeMode="contain"
//                             />
//                           ) : ele.status === "NOt_Answered" ? (
//                             <Image
//                               style={[
//                                 {
//                                   width: 20,
//                                   height: 20,
//                                   position: "absolute",
//                                   top: -9,
//                                   left: 28,
//                                 },
//                               ]}
//                               source={Images.instructions.notAnswered}
//                               resizeMode="contain"
//                             />
//                           ) : (
//                             <Image
//                               style={[
//                                 {
//                                   width: 20,
//                                   height: 20,
//                                   position: "absolute",
//                                   top: -9,
//                                   left: 28,
//                                 },
//                               ]}
//                               source={Images.instructions.notVisited}
//                               resizeMode="contain"
//                             />
//                           )}
//                         </TouchableOpacity>
//                       </View>
//                     ))
//                   : null}
//               </View>
//             </ScrollView>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: "flex-end",
//     backgroundColor: "rgba(0, 0, 0, 0.9)",
//   },
//   bottomSheetContent: {
//     height: 450,
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//     borderTopWidth: 2,
//     borderColor: Colors.textGray,
//   },
//   scrollContentContainer: {
//     flexGrow: 1,
//     paddingBottom: "5%",
//   },
//   center: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   slideIndicator: {
//     width: 88,
//     height: 8,
//     backgroundColor: "#2F2B3A",
//     borderRadius: 20,
//     alignSelf: "center",
//   },
//   questionsGridBox: {
//     width: 46,
//     height: 45,
//     borderWidth: 1,
//     borderColor: "#fff",
//     borderRadius: 8,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });

// export default QuestionGridBottmsheet;

import React from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Image, ScrollView } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dimensions } from 'react-native';

const QuestionGridBottmsheet = (props) => {
  const {
    setQuestionGridBottomSheet,
    questionGridBottomSheet,
    sectionQustions,
    currentQuestionIndex,
    currentQuestionIndexFromSolution,
    getSectionIndex,
    getCurrentQuestionIndex,
    openFrom,
    allANswersAfterSubmit,
    assessmentInstruction,
    scholarShipName,
  } = props;
  // console.log('sectionQustions',sectionQustions)
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  // const getQuestionGridDataFromRedux = useSelector(
  //   (state) => state.questionGridBottomSheetData.allQuestionsGridContainer
  // );
  // const getCurrentIndex = useSelector(
  //   (state) => state.questionGridBottomSheetData.currentQuestionIndex
  // );
  // const getSaveAndMarkedForReviewDataFromRedux = useSelector(
  //   (state) => state.questionGridBottomSheetData.saveAndnextMarkedForreviewData
  // );

  const handleSlideDown = () => {
    setQuestionGridBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={questionGridBottomSheet}
        animationType="slide"
        transparent={true}

        // onRequestClose={closeBottomSheet}
      >
       <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          {/* Content of the bottom sheet */}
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
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <ScrollView
              contentContainerStyle={styles.scrollContentContainer}
              showsVerticalScrollIndicator={false}
            >
              <View
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    borderRadius: 12,
                    marginTop: '5%',
                  },
                ]}
              >
                {openFrom === 'assessment' ? (
                  <View>
                    <View
                      style={[
                        Layout.row,
                        Layout.justifyContentBetween,
                        { paddingLeft: '3%', paddingRight: '3%' },
                      ]}
                    >
                      <View>
                        <View style={[Layout.rowHCenter]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.notAnswered}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Not answered
                          </Text>
                        </View>
                        <View style={[Layout.rowHCenter, { marginTop: '4%' }]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.notVisited}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Not visited
                          </Text>
                        </View>
                        <View style={[Layout.rowHCenter, { marginTop: '4%' }]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.current}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Current
                          </Text>
                        </View>
                      </View>
                      <View>
                        <View style={[Layout.rowHCenter]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.attempted}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Correct Answered
                          </Text>
                        </View>
                        <View style={[Layout.rowHCenter, { marginTop: '4%' }]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.markedAndAnswered}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Marked & answered
                          </Text>
                        </View>
                        <View style={[Layout.rowHCenter, { marginTop: '4%' }]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.marked}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Marked for review
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                ) : (
                  <View>
                    <View
                      style={[
                        Layout.row,
                        Layout.justifyContentBetween,
                        { paddingLeft: '3%', paddingRight: '3%' },
                      ]}
                    >
                      <View>
                        <View style={[Layout.rowHCenter]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.notAnswered}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Incorrect answered
                          </Text>
                        </View>
                        <View style={[Layout.rowHCenter, { marginTop: '4%' }]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.current}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Current
                          </Text>
                        </View>
                      </View>
                      <View>
                        <View style={[Layout.rowHCenter]}>
                          <Image
                            style={{ width: 20, height: 20, marginRight: '5%' }}
                            source={Images.instructions.attempted}
                            resizeMode={'contain'}
                          />
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightTiny,
                              { color: Colors.white, opacity: Opacity.opacity },
                            ]}
                          >
                            Correct Answered
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                )}
              </View>

              {/* <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      marginTop: "6%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  SECTION 1 - MATHEMATICS
                </Text>
              </View> */}

              {assessmentInstruction?.map((ele) => (
                <View key={ele.sectionName}>
                  {scholarShipName === 'Scholarship Test' ? (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        {
                          color: Colors.white,
                          marginTop: '6%',
                          opacity: Opacity.opacity,
                        },
                      ]}
                    >
                      {ele.sectionName}
                    </Text>
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        {
                          color: Colors.white,
                          marginTop: '6%',
                          opacity: Opacity.opacity,
                        },
                      ]}
                    >
                      {ele.sectionName}
                    </Text>
                  )}
                </View>
              ))}

              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {openFrom === 'assessment'
                  ? sectionQustions?.map((ele, index) => (
                      <View
                        key={ele.id}
                        style={{
                          flexDirection: 'row',
                          marginRight: '2.5%',
                          // flexWrap:'wrap',
                          marginBottom: '3%',
                          marginTop: '5%',
                        }}
                      >
                        <TouchableOpacity
                          onPress={() => {
                            getSectionIndex(index);
                          }}
                          style={[
                            styles.questionsGridBox,
                            {
                              borderColor:
                                currentQuestionIndex === index
                                  ? '#6696E0'
                                  : ele.status === 'SAVE_AND_MARK_FOR_REVIEW'
                                    ? '#B98A23'
                                    : ele.status === 'MARK_FOR_REVIEW_AND_NEXT'
                                      ? '#B98A23'
                                      : ele.status === 'SAVE_AND_NEXT'
                                        ? '#007A4B'
                                        : ele.status === 'NOt_Answered'
                                          ? 'red'
                                          : '#69788C',
                            },
                          ]}
                        >
                          <Text
                            style={{
                              color: '#fff',
                              fontSize: 14,
                              fontWeight: '700',
                              textAlign: 'center',
                            }}
                          >
                            {index + 1}
                          </Text>
                          {currentQuestionIndex === index ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.current}
                              resizeMode="contain"
                            />
                          ) : ele.status === 'SAVE_AND_MARK_FOR_REVIEW' ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.markedAndAnswered}
                              resizeMode="contain"
                            />
                          ) : ele.status === 'MARK_FOR_REVIEW_AND_NEXT' ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.marked}
                              resizeMode="contain"
                            />
                          ) : ele.status === 'SAVE_AND_NEXT' ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.attempted}
                              resizeMode="contain"
                            />
                          ) : ele.status === 'NOt_Answered' ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.notAnswered}
                              resizeMode="contain"
                            />
                          ) : (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.notVisited}
                              resizeMode="contain"
                            />
                          )}
                        </TouchableOpacity>
                      </View>
                    ))
                  : allANswersAfterSubmit.map((item, i) => (
                      <View
                        key={i}
                        style={{
                          flexDirection: 'row',
                          marginRight: '2.5%',
                          // flexWrap:'wrap',
                          marginBottom: '3%',
                          marginTop: '5%',
                        }}
                      >
                        <TouchableOpacity
                          onPress={() => {
                            getCurrentQuestionIndex(i);
                          }}
                          style={[
                            styles.questionsGridBox,
                            {
                              borderColor:
                                currentQuestionIndexFromSolution === i
                                  ? '#6696E0'
                                  : item?.true === 'SAVE_AND_MARK_FOR_REVIEW'
                                    ? '#B98A23'
                                    : item?.status === 'MARK_FOR_REVIEW_AND_NEXT'
                                      ? '#B98A23'
                                      : item?.correct === true
                                        ? 'green'
                                        : item?.correct === false
                                          ? 'red'
                                          : '#69788C',
                            },
                          ]}
                        >
                          <Text
                            style={{
                              color: '#fff',
                              fontSize: 14,
                              fontWeight: '700',
                              textAlign: 'center',
                            }}
                          >
                            {i + 1}
                          </Text>
                          {item?.correct === true && currentQuestionIndexFromSolution !== i ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.attempted}
                              resizeMode="contain"
                            />
                          ) : item?.correct === false && currentQuestionIndexFromSolution !== i ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.notAnswered}
                              resizeMode="contain"
                            />
                          ) : currentQuestionIndexFromSolution == i ? (
                            <Image
                              style={[
                                {
                                  width: 20,
                                  height: 20,
                                  position: 'absolute',
                                  top: -9,
                                  left: 28,
                                },
                              ]}
                              source={Images.instructions.current}
                              resizeMode="contain"
                            />
                          ) : null}
                        </TouchableOpacity>
                      </View>
                    ))}
              </View>
            </ScrollView>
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
    height: 450,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: '5%',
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
  questionsGridBox: {
    width: 46,
    height: 45,
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default QuestionGridBottmsheet;
