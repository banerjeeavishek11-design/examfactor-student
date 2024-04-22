import React, { useEffect, useState } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Clipboard,
  Dimensions,
} from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getReferralDetails } from '../../services/studentService';
import { notifyMessage, notifyWarningMessage } from '../../utils/error-toast-API';
import { ScrollView } from 'react-native-gesture-handler';
import { Item } from 'react-native-paper/lib/typescript/src/components/Drawer/Drawer';

const deviceHeight = Dimensions.get('window').height;
const bottomSheetHeight = deviceHeight * 0.7;

const DiagonisticTopicAndSubtopicBottomSheet = (props) => {
  const {
    setDiagonisticTopicAndSubTopicBottomSheetVisible,
    diagonisticTopicAndSubTopicBottomSheetVisible,
    chapterName,
    list,
    selectedChapter,
  } = props;
  const { Layout, Images, Fonts } = useTheme();

  console.log('list', list);

  const handleSlideDown = () => {
    setDiagonisticTopicAndSubTopicBottomSheetVisible(false);
  };

  const renderSphere = () => {
    return (
      <View
        style={[
          styles.stepperBoxround,
          {
            borderColor: '#4E4E58',
            backgroundColor: '#3DD598',
            right: 24,
          },
        ]}
      ></View>
    );
  };

  // const renderLine = () => {
  //   return (
  //     <View
  //       style={[
  //         styles.stepperBoxVerticalLine,
  //         {
  //           backgroundColor:'#4E4E58'
  //           ele.completedStatus &&
  //             arr.filter((ele) => ele.completedStatus).length - 1 != index
  //             ? '#3DD598'
  //             : '#4E4E58',
  //           // backgroundColor: '#3DD598',
  //           right: 6,
  //           bottom: 5,
  //         },
  //       ]}
  //     >
  //     </View>
  //   );
  // };

  return (
    <View style={styles.container}>
      <Modal
        visible={diagonisticTopicAndSubTopicBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: 'absolute', top: -35, left: '98%' }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
                {chapterName}
              </Text>
            </View>
            <View
              style={[
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  width: 110,
                  borderRadius: 4,
                  height: 35,
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                },
              ]}
            >
              <View style={[Layout.rowHCenter, { left: 8 }]}>
                <AntDesign name="star" color={'#FFAB48'} size={14} />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, left: 5, opacity: Opacity.opacity },
                  ]}
                >
                  Strong Area
                </Text>
              </View>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: '5%',
                },
              ]}
            >
              <ScrollView
                contentContainerStyle={[{ flexGrow: 1, paddingBottom: '35%' }]}
                showsVerticalScrollIndicator={false}
              >
                <View>
                  {selectedChapter?.map((ele, i) => (
                    <View
                      key={ele.topicId}
                      style={[Layout.row, { marginLeft: '2%', width: '90%' }]}
                    >
                      <View
                        style={{
                          width: 1,
                          height: '100%',
                          marginLeft: 11,
                          backgroundColor: ele.completedStatus === 2 ? '#3DD598' : '#4E4E58',
                          borderRadius: 10,
                          backgroundColor: '#3DD598',
                        }}
                      ></View>

                      <View style={{ marginBottom: 0 }}>
                        <View
                          style={[
                            Layout.row,
                            {
                              // justifyContent: "flex-start",
                              gap: 10,
                              right: 13,
                            },
                          ]}
                        >
                          <View
                            style={[
                              styles.stepperBox,
                              {
                                borderColor: ele.completedStatus === 0 ? '#3DD598' : 'transparent',
                                backgroundColor:
                                  ele.completedStatus === 2
                                    ? '#3DD598'
                                    : Colors.CardBackgroundColor,
                              },
                            ]}
                          >
                            {ele.completedStatus == 2 ? (
                              <AntDesign name="check" color={'black'} size={18} />
                            ) : ele.completedStatus === 1 ? (
                              <Image
                                source={Images.practiceJourney.stepperAnimatedIcon}
                                style={[{ width: 60, height: 62 }]}
                              />
                            ) : null}
                          </View>
                          <View style={{ width: '85%' }}>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightTiny,
                                { color: Colors.white },
                              ]}
                            >
                              {ele.displayNames[0].name}
                            </Text>
                          </View>
                        </View>
                        {ele?.subTopics?.map((item, i) => (
                          <View
                            key={item.displaySeq}
                            style={[
                              Layout.rowHCenter,
                              {
                                justifyContent: 'flex-start',
                                right: 4.5,
                                marginTop: '6%',
                                marginBottom: i === ele?.subTopics?.length - 1 ? '10%' : 0,
                              },
                            ]}
                          >
                            {ele.completedStatus == 2 ? (
                              <View
                                style={{
                                  width: 7,
                                  height: 7,
                                  backgroundColor: '#3DD598',
                                  borderRadius: 999,
                                }}
                              ></View>
                            ) : null}

                            <View style={[Layout.rowHCenter, { marginLeft: '8%' }]}>
                              {renderSphere()}
                              <Text
                                style={[
                                  Fonts.fontSizeSmall,
                                  Fonts.fontWeightSmall,
                                  {
                                    color:
                                      ele.completedStatus === 2
                                        ? '#3DD598'
                                        : Colors.streakTextColor,
                                    marginTop: '2%',
                                    right: 8,
                                  },
                                ]}
                              >
                                {item?.displayNames[0].name}
                              </Text>
                              <View style={{ marginLeft: '2%', marginTop: '2%' }}>
                                {item.strongArea === true ? (
                                  <AntDesign name="star" color={'#FFAB48'} size={14} />
                                ) : null}
                              </View>
                            </View>
                          </View>
                        ))}
                      </View>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </View>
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
    backgroundColor: 'rgba(0, 0, 0, 1)',
  },
  bottomSheetContent: {
    height: bottomSheetHeight,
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

  stepperBox: {
    width: 23,
    height: 23,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom:12
  },
  stepperBoxVerticalLine: {
    width: 1,
    minHeight: 150,
    backgroundColor: '#3DD598',
  },
  stepperText: {
    textAlign: 'justify',
  },
  stepperBoxround: {
    width: 10,
    height: 10,
    backgroundColor: 'green',
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DiagonisticTopicAndSubtopicBottomSheet;

// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Modal,
//   StyleSheet,
//   TouchableOpacity,
//   Text,
//   Image,
//   Clipboard,
//   Dimensions,
// } from 'react-native';
// import { Colors, Opacity } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import PrimaryGradient from '../LinearGradient/PrimaryGradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { getReferralDetails } from '../../services/studentService';
// import { notifyMessage, notifyWarningMessage } from '../../utils/error-toast-API';
// import { ScrollView } from 'react-native-gesture-handler';
// import { Item } from 'react-native-paper/lib/typescript/src/components/Drawer/Drawer';

// const deviceHeight = Dimensions.get('window').height;
// const bottomSheetHeight = deviceHeight * 0.7;

// const DiagonisticTopicAndSubtopicBottomSheet = (props) => {
//   const {
//     setDiagonisticTopicAndSubTopicBottomSheetVisible,
//     diagonisticTopicAndSubTopicBottomSheetVisible,
//     chapterName,
//     list,
//     selectedChapter,
//   } = props;
//   const { Layout, Images, Fonts } = useTheme();

//   const handleSlideDown = () => {
//     setDiagonisticTopicAndSubTopicBottomSheetVisible(false);
//   };

//   return (
//     <View style={styles.container}>
//       <Modal
//         visible={diagonisticTopicAndSubTopicBottomSheetVisible}
//         animationType="slide"
//         transparent={true}
//       >
//         <View style={styles.modalContainer}>
//           <View
//             style={[
//               styles.bottomSheetContent,
//               Layout.paddingForCard,
//               { backgroundColor: Colors.bottomTabBackgroundColor },
//             ]}
//           >
//             <TouchableOpacity
//               onPress={handleSlideDown}
//               style={{ position: 'absolute', top: -35, left: '98%' }}
//             >
//               <AntDesign name="close" size={24} color="gray" />
//             </TouchableOpacity>
//             <View style={styles.center}>
//               <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
//                 <AntDesign name="minus" size={24} color="#2F2B3A" />
//               </TouchableOpacity>
//             </View>
//             <View style={{ marginTop: '5%' }}>
//               <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
//                 {chapterName}
//               </Text>
//             </View>
//             <View
//               style={[
//                 {
//                   backgroundColor: Colors.CardBackgroundColor,
//                   width: 110,
//                   borderRadius: 4,
//                   height: 35,
//                   alignItems: 'flex-start',
//                   justifyContent: 'center',
//                 },
//               ]}
//             >
//               <View style={[Layout.rowHCenter, { left: 8 }]}>
//                 <AntDesign name="star" color={'#FFAB48'} size={14} />
//                 <Text
//                   style={[
//                     Fonts.fontSizeSmall,
//                     Fonts.fontWeightSmall,
//                     { color: Colors.white, left: 5, opacity: Opacity.opacity },
//                   ]}
//                 >
//                   Strong Area
//                 </Text>
//               </View>
//             </View>
//             <View
//               style={[
//                 Layout.fullWidth,
//                 Layout.paddingForCard,
//                 Layout.autoHeight,
//                 {
//                   backgroundColor: Colors.CardBackgroundColor,
//                   borderRadius: 14,
//                   marginTop: '5%',
//                 },
//               ]}
//             >
//               <ScrollView
//                 contentContainerStyle={[{ flexGrow: 1, paddingBottom: '35%' }]}
//                 showsVerticalScrollIndicator={false}
//               >
//                 <View>
//                   {selectedChapter?.map((ele, i) => (
//                     <View
//                       key={ele.topicId}
//                       style={[Layout.row, { marginLeft: '2%', width: '90%' }]}
//                     >
//                       <View
//                         style={{
//                           width: 2,
//                           height: '100%',
//                           marginLeft: 11,
//                           backgroundColor: ele.completedStatus === 2 ? '#3DD598' : '#4E4E58',
//                           borderRadius: 10,
//                         }}
//                       ></View>

//                       <View style={{ marginBottom: 0 }}>
//                         <View
//                           style={[
//                             Layout.row,
//                             {
//                               // justifyContent: "flex-start",
//                               gap: 10,
//                               right: 13,
//                             },
//                           ]}
//                         >
//                           <View
//                             style={[
//                               styles.stepperBox,
//                               {
//                                 borderColor: ele.completedStatus === 0 ? '#3DD598' : 'transparent',
//                                 backgroundColor:
//                                   ele.completedStatus === 2
//                                     ? '#3DD598'
//                                     : Colors.CardBackgroundColor,
//                               },
//                             ]}
//                           >
//                             {ele.completedStatus == 2 ? (
//                               <AntDesign name="check" color={'black'} size={18} />
//                             ) : ele.completedStatus === 1 ? (
//                               <Image
//                                 source={Images.practiceJourney.stepperAnimatedIcon}
//                                 style={[{ width: 60, height: 62 }]}
//                               />
//                             ) : null}
//                           </View>
//                           <View style={{ width: '85%' }}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeSmall,
//                                 Fonts.fontWeightTiny,
//                                 { color: Colors.white },
//                               ]}
//                             >
//                               {ele.displayNames[0].name}
//                             </Text>
//                           </View>
//                         </View>
//                         {ele?.subTopics?.map((item, i) => (
//                           <View
//                             key={item.displaySeq}
//                             style={[
//                               Layout.rowHCenter,
//                               {
//                                 justifyContent: 'flex-start',
//                                 right: 4.5,
//                                 marginTop: '6%',
//                                 marginBottom: i === ele?.subTopics?.length - 1 ? '10%' : 0,
//                               },
//                             ]}
//                           >
//                             {ele.completedStatus == 2 ? (
//                               <View
//                                 style={{
//                                   width: 7,
//                                   height: 7,
//                                   backgroundColor: '#3DD598',
//                                   borderRadius: 999,
//                                 }}
//                               ></View>
//                             ) : null}

//                             <View style={[Layout.rowHCenter, { marginLeft: '8%' }]}>
//                               <Text
//                                 style={[
//                                   Fonts.fontSizeSmall,
//                                   Fonts.fontWeightSmall,
//                                   {
//                                     color:
//                                       ele.completedStatus === 2
//                                         ? '#3DD598'
//                                         : Colors.streakTextColor,
//                                     marginTop: '2%',
//                                   },
//                                 ]}
//                               >
//                                 {item?.displayNames[0].name}
//                               </Text>
//                               <View style={{ marginLeft: '2%', marginTop: '2%' }}>
//                                 {item.strongArea === true ? (
//                                   <AntDesign name="star" color={'#FFAB48'} size={14} />
//                                 ) : null}
//                               </View>
//                             </View>
//                           </View>
//                         ))}
//                       </View>
//                     </View>
//                   ))}
//                 </View>
//               </ScrollView>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0, 0, 0, 1)',
//   },
//   bottomSheetContent: {
//     height: bottomSheetHeight,
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//     borderTopWidth: 2,
//     borderColor: Colors.textGray,
//   },
//   center: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   slideIndicator: {
//     width: 88,
//     height: 8,
//     backgroundColor: '#2F2B3A',
//     borderRadius: 20,
//     alignSelf: 'center',
//   },

//   stepperBox: {
//     width: 25,
//     height: 25,
//     borderRadius: 15,
//     borderWidth: 2,
//     justifyContent: 'center',
//     alignItems: 'center',
//     // marginBottom:12
//   },
//   stepperBoxVerticalLine: {
//     width: 1,
//     minHeight: 150,
//     backgroundColor: '#3DD598',
//   },
//   stepperText: {
//     textAlign: 'justify',
//   },
// });

// export default DiagonisticTopicAndSubtopicBottomSheet;
