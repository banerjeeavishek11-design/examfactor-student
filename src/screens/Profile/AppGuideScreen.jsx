// import {
//   StyleSheet,
//   Text,
//   View,
//   Image,
//   StatusBar,
//   TouchableOpacity,
// } from "react-native";
// import React, { useState } from "react";
// import { Colors } from "../../theme/Variables";
// import { useTheme } from "../../hooks";
// import FontAwesome from "react-native-vector-icons/FontAwesome";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { ScrollView } from "react-native-gesture-handler";
// import AntDesign from "react-native-vector-icons/AntDesign";

// var buttonId;

// const buttons = {
//   Frequently_Asked_Question: {
//     // name: "FREQUENTLY ASKED QUESTIONS",
//     buttonDetails: [
//       {
//         id: 1,
//         title: "What is the CUET exam pattern?",
//         subTitle:
//           "The CUET comprises 3 sections, language, domain subjects &amp; the general test. The question breakdown is 50, 50, 60 questions in each section respectively. Every correct answer gives +5, with a negative -1 for each wrong answer, &amp; a zero for every unattempted answer.",
//       },
//       {
//         id: 2,
//         title: "What kind of question will be there?",
//         subTitle:
//           "The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock &amp; 1 Diagnostic is already Live",
//       },
//     ],
//   },
// };

// const AppGuideScreen = ({ navigation }) => {
//   const { Layout, Images, Fonts, Common } = useTheme();

//   const [expanded, setExpanded] = useState(false);

//   const toggleExpanded = (id) => {
//     setExpanded(!expanded);
//     buttonId = id;
//     console.log(id);
//   };

//   const goToProfileScreen = () => {
//     navigation.goBack();
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
//       <View style={[Layout.paddingForFullScreen]}>
//         <View
//           style={[
//             Layout.row,
//             Layout.justifyContentBetween,
//             Layout.alignItemsCenter,
//             { display: "flex" },
//           ]}
//         >
//           <TouchableOpacity onPress={goToProfileScreen}>
//             <View
//               style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
//             >
//               <Image
//                 style={{
//                   width: 7,
//                   height: 11,
//                   tintColor: Colors.streakTextColor,
//                   top: -1,
//                 }}
//                 source={Images.header.backArrow}
//                 resizeMode={"contain"}
//               />
//               <Text
//                 style={[
//                   Fonts.fontSizeExtraSmall,
//                   Fonts.fontWeightLarge,
//                   { color: Colors.streakTextColor, marginLeft: "6%" },
//                 ]}
//               >
//                 App Guide
//               </Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//       </View>
//       <ScrollView>
//         <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
//           {buttons.Frequently_Asked_Question.buttonDetails.map((ele) => (
//             <View
//               style={[
//                 styles.arrowView,
//                 { backgroundColor: Colors.categoryScreenbuttonBackgroundColor },
//               ]}
//               key={ele.id}
//             >
//               <TouchableOpacity onPress={() => toggleExpanded(ele.id)}>
//                 <View style={[Layout.row]}>
//                   <View style={[Layout.row, { width: "95%" }]}>
//                     {expanded ? (
//                       <Image
//                         style={{
//                           width: 54,
//                           height: 54,
//                           tintColor: Colors.buttonTextColor,
//                         }}
//                         source={Images.practiceJourney.neoJourney}
//                         resizeMode={"contain"}
//                       />
//                     ) : null}
//                     <Text
//                       numberOfLines={2}
//                       style={[
//                         Fonts.fontSizeExtraSmall,
//                         Fonts.fontWeightSmall,
//                         { color: Colors.white, marginLeft: "4%" },
//                       ]}
//                     >
//                       {ele.title}
//                     </Text>
//                   </View>
//                   <View style={{ width: "5%" }}>
//                     {expanded && buttonId === ele.id ? (
//                       <FontAwesome
//                         name="angle-up"
//                         color={"#27D4FA"}
//                         size={20}
//                         style={{ bottom: 3, color: Colors.buttonTextColor }}
//                       />
//                     ) : (
//                       <FontAwesome
//                         name="angle-down"
//                         color={"#27D4FA"}
//                         size={20}
//                         style={{ color: Colors.buttonTextColor }}
//                       />
//                     )}
//                   </View>
//                 </View>
//                 <View>
//                   {expanded && buttonId === ele.id ? (
//                     <View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           { color: Colors.textGray },
//                         ]}
//                       >
//                         {ele.subTitle}
//                       </Text>
//                     </View>
//                   ) : null}
//                 </View>
//                 <View style={{ alignItems: "center" }}>
//                   {expanded && buttonId === ele.id ? (
//                     <View>
//                       <Image
//                         style={{
//                           width: 250,
//                           height: 196,
//                           tintColor: Colors.buttonTextColor,
//                         }}
//                         source={Images.profile.youtube}
//                         resizeMode={"contain"}
//                       />
//                     </View>
//                   ) : null}
//                 </View>
//               </TouchableOpacity>
//               {expanded && ele.id === 1 ? (
//                 <View>
//                   <TouchableOpacity
//                     style={[
//                       Layout.display,
//                       Layout.row,
//                       Layout.alignItemsCenter,
//                       Layout.justifyContentBetween,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                         { color: Colors.buttonTextColor, marginTop: "3%" },
//                       ]}
//                     >
//                       GO TO NEO JOURNEY
//                     </Text>
//                     <AntDesign
//                       name="arrowright"
//                       size={20}
//                       style={{ color: Colors.buttonBackgroundColor }}
//                     />
//                   </TouchableOpacity>
//                 </View>
//               ) : null}
//             </View>
//           ))}
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default AppGuideScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.screenBackgroundColor,
//     width: "100%",
//   },
//   arrowView: {
//     borderRadius: 14,
//     overflow: "hidden",
//     width: "100%",
//     height: "auto",
//     borderWidth: 1,
//     padding: "4%",
//     marginTop: "3%",
//   },
// });

import { StyleSheet, Text, View, Image, StatusBar, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { ScrollView } from 'react-native-gesture-handler';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';

var buttonId;

const buttons = {
  Frequently_Asked_Question: {
    name: 'FREQUENTLY ASKED QUESTIONS',
    buttonDetails: [
      {
        id: 1,
        title: 'What is the CUET exam pattern?',
        subTitle:
          'The CUET comprises 3 sections, language, domain subjects &amp; the general test. The question breakdown is 50, 50, 60 questions in each section respectively. Every correct answer gives +5, with a negative -1 for each wrong answer, &amp; a zero for every unattempted answer.',
      },
      {
        id: 2,
        title: 'When does the registration begin for CUET 2024?',
        subTitle:
          'Registration for the CUET 2024 is expected to begin in the first week of February 2024.',
      },
      {
        id: 3,
        title: 'What kind of question will be there?',
        subTitle:
          'The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock &amp; 1 Diagnostic is already Live',
      },
      {
        id: 4,
        title: 'What kind of question will be there?',
        subTitle:
          'The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock &amp; 1 Diagnostic is already Live',
      },
    ],
  },
};

const AppGuideScreen = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const isTablet = Dimensions.get('window').width >= 600;

  useEffect(() => {
    const tabPath = '/post-login/HomeTab/AppGuideScreen/';
    userActivity(tabPath).catch(notifyMessage);
  }, []);

  const toggleExpanded = (id) => {
    setExpanded(!expanded);
    buttonId = id;
  };

  const goToProfileScreen = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[Layout.paddingForFullScreen, { paddingBottom: isTablet ? '2%' : '4%' }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: 'flex' },
          ]}
        >
          <TouchableOpacity onPress={goToProfileScreen}>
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
                  { color: Colors.streakTextColor, marginLeft: '6%' },
                ]}
              >
                App Guide
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView>
        <View
          style={[
            Layout.paddingForFullScreen,
            { paddingVertical: isTablet ? '2%' : '4%', paddingTop: '0%' },
          ]}
        >
          {buttons.Frequently_Asked_Question.buttonDetails.map((ele) => (
            <View
              style={[
                styles.arrowView,
                {
                  backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  padding: isTablet ? '2%' : '4%',
                  marginTop: isTablet ? moderateScale(10) : '3%',
                },
              ]}
              key={ele.id}
            >
              <TouchableOpacity onPress={() => toggleExpanded(ele.id)}>
                <View style={[Layout.row, Layout.justifyContentBetween]}>
                  <View style={{ width: '95%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeExtraSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {ele.title}
                    </Text>
                  </View>
                  {expanded && buttonId === ele.id ? (
                    <FontAwesome
                      name="angle-up"
                      color={'#27D4FA'}
                      size={20}
                      style={{ bottom: 3, color: Colors.buttonTextColor }}
                    />
                  ) : (
                    <FontAwesome
                      name="angle-down"
                      color={'#27D4FA'}
                      size={20}
                      style={{ color: Colors.buttonTextColor }}
                    />
                  )}
                </View>
                <View>
                  {expanded && buttonId === ele.id ? (
                    <View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.textGray },
                        ]}
                      >
                        {ele.subTitle}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default AppGuideScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
    width: '100%',
  },
  arrowView: {
    borderRadius: 16,
    overflow: 'hidden',
    width: '100%',
    height: 'auto',
    borderWidth: 1,
  },
});
