/* eslint-disable indent */
/* eslint-disable quotes */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
// import { StyleSheet, Text, View } from 'react-native';
// import React, { useState } from 'react';
// import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import { useTheme } from '../../hooks';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import { Colors } from '../../theme/Variables';

// const ChapterWiseStepper = (props) => {
//   const { Layout, Fonts } = useTheme();
//   const { data, handleCheckbox, handleReset } = props;
//   const [open, setOpen] = useState(false);

//   const renderName = (ele) => {
//     if (open) {
//       return (
//         <View style={[Layout.row]}>
//           <View style={{ marginLeft: 10 }}>
//             <Text
//               style={[
//                 styles.stepperText,
//                 Fonts.fontSizeSmall,
//                 Fonts.fontWeightSmall,
//                 {
//                   color: ele.completedStatus ? '#3DD598' : '#96A7AF',
//                 },
//               ]}
//             >
//               {ele.name}
//             </Text>
//           </View>
//           {!ele.weak ? (
//             <AntDesign name="star" color={'#FFAB48'} size={16} style={{ marginLeft: '2%' }} />
//           ) : null}
//         </View>
//       );
//     } else return null;
//   };

//   const renderLine = (ele, arr, index) => {
//     if (open) {
//       return (
//         <View
//           style={[
//             styles.stepperBoxVerticalLine,
//             {
//               backgroundColor:
//                 ele.completedStatus && arr.filter((ele) => ele.completedStatus).length - 1 != index
//                   ? '#3DD598'
//                   : '#4E4E58',
//             },
//           ]}
//         ></View>
//       );
//     } else return null;
//   };

//   const renderSphere = (ele) => {
//     if (open) {
//       return (
//         <View
//           style={[
//             styles.stepperBox,
//             {
//               borderColor: !ele.completedStatus ? '#4E4E58' : '#3DD598',
//               backgroundColor: !ele.completedStatus ? '#222230' : '#3DD598',
//             },
//           ]}
//         ></View>
//       );
//     } else return null;
//   };

//   const toggleOpen = () => {
//     setOpen((prev) => !prev);
//   };

//   return (
//     <View>
//       <View
//         style={[
//           Layout.fullWidth,
//           Layout.paddingForCard,
//           Layout.autoHeight,
//           {
//             backgroundColor: Colors.CardBackgroundColor,
//             borderRadius: 14,
//           },
//         ]}
//       >
//         <View style={[{ display: 'flex', marginTop: 10 }, Layout.col]}>
//           {data.map((ele, index, arr) => (
//             <View
//               key={ele.id}
//               style={[{ display: 'flex' }, Layout.row, Layout.justifyContentBetween]}
//             >
//               <View style={[{ display: 'flex', width: '95%' }, Layout.row]}>
//                 <View style={{ alignItems: 'center' }}>
//                   {index == 0 ? (
//                     <TouchableOpacity
//                       onPress={() => handleCheckbox(ele.id)}
//                       style={[ele.isSelected ? styles.checkBox : styles.uncheckBox]}
//                     >
//                       {ele.isSelected && <AntDesign name="check" color={'black'} size={15} />}
//                     </TouchableOpacity>
//                   ) : (
//                     renderSphere(ele)
//                   )}
//                   <View>{index != data.length - 1 ? renderLine(ele, arr, index) : null}</View>
//                 </View>
//                 {index == 0 ? (
//                   <View style={[Layout.row, Layout.justifyContentBetween, { width: '100%' }]}>
//                     <TouchableOpacity
//                       activeOpacity={1}
//                       style={{
//                         marginLeft: '5%',
//                         top: -3,
//                         flexDirection: 'row',
//                         gap: 5,
//                         // alignItems: 'center',
//                       }}
//                       onPress={toggleOpen}
//                     >
//                       <Text
//                         style={[
//                           styles.stepperText,
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: '#FFFFFF',
//                             maxWidth: ele.topicId && ele.completedStatus ? '91%' : '95%',
//                           },
//                         ]}
//                       >
//                         {ele.name}
//                       </Text>
//                       <FontAwesome
//                         name={open ? 'angle-up' : 'angle-down'}
//                         color={Colors.white}
//                         size={18}
//                       />
//                     </TouchableOpacity>
//                     {ele.topicId && ele.completedStatus && (
//                       <TouchableOpacity
//                         style={{ top: -3 }}
//                         onPress={() => handleReset(ele.topicId)}
//                       >
//                         <SimpleLineIcons name="reload" color={Colors.white} size={18} />
//                       </TouchableOpacity>
//                     )}
//                   </View>
//                 ) : (
//                   renderName(ele)
//                 )}
//               </View>
//             </View>
//           ))}
//         </View>
//       </View>
//     </View>
//   );
// };

// export default ChapterWiseStepper;

// const styles = StyleSheet.create({
//   stepperBox: {
//     width: 16,
//     height: 16,
//     borderRadius: 16,
//     borderWidth: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   stepperBoxVerticalLine: {
//     width: 1.5,
//     height: 30,
//     backgroundColor: '#3DD598',
//   },

//   checkBox: {
//     width: 16,
//     height: 16,
//     borderRadius: 4,
//     borderWidth: 1,
//     borderColor: '#7AF4FC',
//     backgroundColor: '#7AF4FC',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   uncheckBox: {
//     width: 16,
//     height: 16,
//     borderRadius: 4,
//     borderWidth: 1,
//     borderColor: '#4E4E58',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { color } from 'react-native-elements/dist/helpers';

const ChapterWiseStepper = (data, handleCheckbox, handleReset) => {
  const { Layout, Fonts } = useTheme();
  // const { data, handleCheckbox, handleReset } = props;
  // console.log('9999', data);

  const [open, setOpen] = useState(false);
  // const {chapterid, chaptername, completedStatus, topics } = data;

  const [topicDetails, setTopicDetails] = useState(data.data);
  let i = 0;

  useEffect(() => {
    setTopicDetails(data.data);
    // console.log('topicDetails', data.data);
  }, [data]);

  // const renderName = (ele) => {
  //   if (open) {
  //     return (
  //       <View style={[Layout.row]}>
  //         <View style={{ marginLeft: 10 }}>
  //           <Text
  //             style={[
  //               styles.stepperText,
  //               Fonts.fontSizeSmall,
  //               Fonts.fontWeightSmall,
  //               {
  //                 color: ele.completedStatus ? '#3DD598' : '#96A7AF',
  //               },
  //             ]}
  //           >
  //             {ele.name}
  //           </Text>
  //         </View>
  //         {!ele.weak ? (
  //           <AntDesign
  //             name='star'
  //             color={'#FFAB48'}
  //             size={16}
  //             style={{ marginLeft: '2%' }}
  //           />
  //         ) : null}
  //       </View>
  //     );
  //   } else return null;
  // };

  // const renderName = (chapter) => {
  //   if (open) {
  //     return (
  //       <View style={[Layout.row]}>
  //         {chapter.topics.map((topic) => (
  //           <View key={topic.id} style={[Layout.row]}>
  //             <Text
  //               style={[
  //                 styles.stepperText,
  //                 Fonts.fontSizeSmall,
  //                 Fonts.fontWeightSmall,
  //                 {
  //                   color: topic.completedStatus ? '#3DD598' : '#96A7AF',
  //                   marginLeft: 20,
  //                 },
  //               ]}
  //             >
  //               {topic.name}
  //             </Text>
  //             {topic.weak && (
  //               <AntDesign
  //                 name='star'
  //                 color={'#FFAB48'}
  //                 size={16}
  //                 style={{ marginLeft: '2%' }}
  //               />
  //             )}
  //           </View>
  //         ))}
  //       </View>
  //     );
  //   } else return null;
  // };

  const renderLine = () => {
    return (
      <View
        style={[
          styles.stepperBoxVerticalLine,
          {
            // backgroundColor:'#4E4E58'
            // ele.completedStatus &&
            //   arr.filter((ele) => ele.completedStatus).length - 1 != index
            //   ? '#3DD598'
            //   : '#4E4E58',
            backgroundColor: '#3DD598',
            right: 6,
            bottom: 5,
          },
        ]}
      ></View>
    );
  };

  const renderSphere = () => {
    return (
      <View
        style={[
          styles.stepperBoxround,
          {
            borderColor: '#4E4E58',
            backgroundColor: '#3DD598',
          },
        ]}
      ></View>
    );
  };

  const toggleOpen = () => {
    setOpen((prev) => !prev);
  };

  return (
    // <View>
    //   <View style={[
    //     Layout.fullWidth,
    //     Layout.paddingForCard,
    //     Layout.autoHeight,
    //     {
    //       backgroundColor: Colors.CardBackgroundColor,
    //       borderRadius: 14,
    //       height: 'auto'
    //     },
    //   ]}
    //   >
    //     <View style={[{ display: 'flex', marginTop: 10 }, Layout.col]}>
    //       <View
    //         style={[
    //           { display: 'flex' },
    //           Layout.row,
    //           Layout.justifyContentBetween,
    //         ]}
    //       >
    //         <View style={[{ display: 'flex', width: '95%' }, Layout.row]}>
    //           <View style={{ alignItems: 'center' }}>
    //             <TouchableOpacity
    //               // onPress={() => handleCheckbox(ele.id)}
    //               style={[
    //                 // ele.isSelected ?
    //                 styles.checkBox
    //                 // : styles.uncheckBox,
    //               ]}
    //             >
    //               <AntDesign name='check' color={'black'} size={15} />
    //             </TouchableOpacity>

    //           </View>
    //           <View
    //             style={[
    //               Layout.row,
    //               Layout.justifyContentBetween,
    //               { width: '100%' },
    //             ]}
    //           >
    //             <TouchableOpacity
    //               activeOpacity={1}
    //               style={{
    //                 marginLeft: '5%',
    //                 top: -3,
    //                 flexDirection: 'row',
    //                 gap: 5,
    //                 // alignItems: 'center',
    //               }}
    //             // onPress={toggleOpen}
    //             >
    //               <Text
    //                 style={[
    //                   styles.stepperText,
    //                   Fonts.fontSizeTiny,
    //                   Fonts.fontWeightSmall,
    //                   {
    //                     color: '#FFFFFF',
    //                     // maxWidth:
    //                     //   ele.topicId && ele.completedStatus
    //                     //     ? '91%'
    //                     //     : '95%',
    //                   },
    //                 ]}
    //               >
    //                 {topicDetails.topicname}
    //               </Text>

    //             </TouchableOpacity>

    //             <TouchableOpacity
    //               style={{ top: -3 }}
    //             // onPress={() => handleReset(ele.topicId)}
    //             >
    //               <SimpleLineIcons
    //                 name='reload'
    //                 color={Colors.white}
    //                 size={18}
    //               />
    //             </TouchableOpacity>

    //           </View>

    //         </View>

    //       </View>

    //       {/* {topicDetails.topicchildren.map((ele))}
    //       <Text style={{ color: 'white' }}>{ele.subtopicname}</Text> */}

    //       <Text
    //         style={[
    //           styles.stepperText,
    //           Fonts.fontSizeSmall,
    //           Fonts.fontWeightSmall,
    //           { color: '#3DD598' }
    //           // {
    //           //   color: ele.completedStatus ? '#3DD598' : '#96A7AF',
    //           // },
    //         ]}
    //       >{'Rest and Motion'}</Text>
    //       <Text
    //         style={[
    //           styles.stepperText,
    //           Fonts.fontSizeSmall,
    //           Fonts.fontWeightSmall,
    //           { color: '#3DD598' }
    //           // {
    //           //   color: ele.completedStatus ? '#3DD598' : '#96A7AF',
    //           // },
    //         ]}
    //       >{'Distance and Displacement'}</Text>

    //     </View>
    //   </View>
    // </View>

    <View style={{ flexDirection: 'row' }}>
      <View
        style={[
          Layout.fullWidth,
          Layout.paddingForCard,
          Layout.autoHeight,
          {
            backgroundColor: Colors.CardBackgroundColor,
            borderRadius: 14,
            height: 'auto',
            flexDirection: 'row',
            alignItems: 'center',
          },
        ]}
      >
        <View style={[{ display: 'flex', marginTop: 10 }, Layout.col]}>
          <View style={[{ display: 'flex' }, Layout.row, Layout.justifyContentBetween]}>
            <View style={[{ display: 'flex', width: '95%' }, Layout.row]}>
              <View style={{ alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={() =>
                    // console.log(topicDetails?.topicId)
                    handleCheckbox(topicDetails?.topicId)
                  }
                  style={[
                    // topicDetails.isSelected ?
                    styles.checkBox,
                    // : styles.uncheckBox,
                  ]}
                >
                  <AntDesign name="check" color={'black'} size={15} />
                </TouchableOpacity>
              </View>

              <View style={[Layout.row, Layout.justifyContentBetween, { width: '100%' }]}>
                <TouchableOpacity
                  activeOpacity={1}
                  style={{
                    marginLeft: '5%',
                    flexDirection: 'row',
                    gap: 5,
                    alignSelf: 'center',
                  }}
                  // onPress={toggleOpen}
                >
                  <Text
                    style={[
                      styles.stepperText,
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: '#FFFFFF' },
                    ]}
                  >
                    T{data.index || ''}: {topicDetails.topicDesc}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={{}}>
                  <SimpleLineIcons
                    name="reload"
                    color={Colors.textGray}
                    size={18}
                    style={{ opacity: 1 }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {topicDetails &&
            topicDetails.subTopics &&
            topicDetails.subTopics.map((ele, index) => (
              <>
                <View
                  key={index}
                  style={[Layout.row, { alignItems: 'center', paddingHorizontal: 3 }]}
                >
                  {renderSphere()}
                  {renderLine()}
                  <Text
                    style={[
                      styles.stepperText,
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: '#3DD598', marginLeft: 15 },
                    ]}
                  >
                    {/* {ele.subtopicname} */}
                    {ele?.subTopicDesc}
                  </Text>
                </View>

                <View
                  style={{
                    paddingHorizontal: 6,
                    backgroundColor: '#3DD598',
                    borderRadius: 3,
                    justifyContent: 'center',
                    position: 'absolute',
                    top: -32,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      Colors: Colors.black,
                      fontWeight: '700',
                      textAlign: 'center',
                    }}
                  >
                    Recently Activated
                  </Text>
                </View>
              </>
            ))}
        </View>
      </View>
    </View>
  );

  // <View>
  //   <View
  //     style={[
  //       Layout.fullWidth,
  //       Layout.paddingForCard,
  //       Layout.autoHeight,
  //       {
  //         backgroundColor: Colors.CardBackgroundColor,
  //         borderRadius: 14,
  //       },
  //     ]}
  //   >
  //     <View style={[{ display: 'flex', width: '95%',backgroundColor:'red' }, Layout.row]}>
  //       <View style={{ alignItems: 'center' }}>
  //         <Text
  //           style={[
  //             styles.stepperText,
  //             Fonts.fontSizeTiny,
  //             Fonts.fontWeightSmall,
  //             {
  //               color: '#FFFFFF',
  //               // maxWidth:
  //               //   ele.topicId && ele.completedStatus
  //               //     ? '91%'
  //               //     : '95%',
  //             },
  //           ]}

  //         >{T${topicDetails.topicid}: ${topicDetails.topicname}}</Text>

  //       </View>

  //     </View>

  //   </View>

  // </View>
};

export default ChapterWiseStepper;

const styles = StyleSheet.create({
  stepperBox: {
    width: 16,
    height: 16,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  stepperBoxVerticalLine: {
    width: 1.5,
    height: 30,
    // backgroundColor: '#3DD598',
  },

  checkBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#7AF4FC',
    backgroundColor: '#7AF4FC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  uncheckBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#4E4E58',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
