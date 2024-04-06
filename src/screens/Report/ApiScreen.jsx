// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const ApiScreen = () => {
//   return (
//     <View>
//       <Text>ApiScreen</Text>
//     </View>
//   )
// }

// export default ApiScreen

// const styles = StyleSheet.create({})

// import { Text, View, TextInput, Button, Alert } from "react-native";
// import { useForm, Controller } from "react-hook-form";

// export default function App() {
//     const { control, handleSubmit, formState: { errors } } = useForm({
//         defaultValues: {
//             firstName: '',
//             lastName: ''
//         }
//     });

//     const onSubmit = data => console.log(data);

//     return (
//         <View>
//             <Controller
//                 control={control}
//                 rules={{
//                     required: true,
//                 }}
//                 render={({ field: { onChange, onBlur, value } }) => (
//                     <TextInput
//                         placeholder="First name"
//                         onBlur={onBlur}
//                         onChangeText={onChange}
//                         value={value}
//                     />
//                 )}
//                 name="firstName"
//             />
//             {errors.firstName && <Text style={{ color: 'red', fontSize: 15 }}>This is required.</Text>}

//             <Controller
//                 control={control}
//                 rules={{
//                     maxLength: 100,
//                     required: true,
//                 }}
//                 render={({ field: { onChange, onBlur, value } }) => (
//                     <TextInput
//                         placeholder="Last name"
//                         onBlur={onBlur}
//                         onChangeText={onChange}
//                         value={value}
//                     />
//                 )}
//                 name="lastName"
//             />
//             {errors.lastName && <Text>This is required.</Text>}
//             <Button title="Submit" onPress={handleSubmit(onSubmit)} />
//         </View>
//     );
// }

// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { TouchableOpacity } from 'react-native-gesture-handler'
// import { useNavigation, DrawerActions } from '@react-navigation/native';
// import MathJax from 'react-native-mathjax'
// import { WebView } from 'react-native-webview';
// import HTMLView from 'react-native-htmlview';

// const htmlContent = `
// <html>
//     <body>
//       <h6>Hello, this is HTML content!</h6>
//       <p>You can display any HTML content here.</p>
//     </body>
//   </html>
// <ul>
//   <li>Complete CUET Syllabus will be covered</li>
//   <li>We will cover Physics</li>
//   <li>Scheduled tests will be held.</li>
//   <li>The complete course will be accessible to all the students until the CUET 2024 exams.</li>
// </ul>
// `;
// const ApiScreen = () => {
//   const navigation = useNavigation();
//   return (
//     <View>
//       <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: '5%', marginLeft: '5%' }}>
//         <Text>back</Text>
//       </TouchableOpacity>
//       <MathJax
//         html={'Solve the equation $\\frac{x-2}{x+3}=\\frac{x-3}{2}$'}
//       />
//       <MathJax
//         html={'A. $x=1\\pm\\sqrt{6}$'}
//       />
//       <MathJax
//         html={'B. $x=1\\pm2\\sqrt{3}$'}
//       />
//       {/* <MathJax
//           html={'C. $x=1\\pm2i$'}
//         /> */}
//       {/* <MathJax
//           html={'D. $x=-1\\pm\\sqrt{6}$'}
//         /> */}
//       <MathJax
//         html={'Solution<br><br>$\\frac{x-2}{x+3}=\\frac{x-3}{2}$<br>$2(x-2)=(x-3)(x+3)$<br>$2x-4=x^2-9$<br>$x^2-2x-5=0$<br><br>$x=\\frac{-(-2)\\pm\\sqrt{(-2)^2-4(1)(-5)}}{2(1)}$<br>$x=\\frac{2\\pm\\sqrt{24}}{2}$<br>$x=1\\pm\\sqrt{6}$'}
//       />
//       <MathJax
//         html={`<br><ul>
//                 <li>Complete CUET Syllabus will be covered</li>
//   <li>We will cover Physics</li>
//   <li>Scheduled tests will be held.</li>
//   <li>The complete course will be accessible to all the students until the CUET 2024 exams.</li>
//                 </ul>`}

//       />
//       <HTMLView value={htmlContent} />
//     </View>
//   )
// }

// export default ApiScreen

// const styles = StyleSheet.create({})

// import React, { useState } from 'react';
// import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Controller, useForm } from 'react-hook-form';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { Colors, FontWeight } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import { useNavigation } from '@react-navigation/native';

// const ApiScreen = () => {
//   const { Layout, Images, Fonts } = useTheme();
//   const [isChecked, setIsChecked] = useState(false);
//   const [loginMode, setLoginMode] = useState('Mobile');
//   const navigation = useNavigation();

//   const {
//     control,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   const handleToggle = () => {
//     setIsChecked(!isChecked);
//   };

//   const loginSubmit = (data) => {
//     console.log(data);
//     // reset()
//   };

//   return (
//     <View style={[Layout.container]}>
//       {loginMode === 'Mobile' ? (
//         <View>
//           <Controller
//             control={control}
//             rules={{
//               required: true,
//             }}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10 }]}>
//                 <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginRight: 10, }]}>
//                   <Text style={styles.flag}>🇮🇳</Text>
//                   <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.white, marginTop: '5%' }]}>+91</Text>
//                 </View>
//                 <TextInput
//                   style={[
//                     Layout.fullWidth,
//                     Layout.justifyContentCenter,
//                     Fonts.textCenter,
//                     Fonts.fontSizeExtraSmall,
//                     {
//                       color: Colors.inputFieldTextColor,
//                       textAlign: 'left',
//                       paddingLeft: '0%',
//                       top: '.6%'
//                     },
//                   ]}
//                   keyboardType="phone-pad"
//                   placeholder="Mobile Number"
//                   placeholderTextColor="#94939B"
//                   onChangeText={onChange}
//                   onBlur={onBlur}
//                   // value={value}
//                 />
//               </View>
//             )}
//             name="mobileNumber"

//           />
//           {errors.mobileNumber && <Text style={{ color: 'red' }}>This is required.</Text>}

//           {/* Referral Code */}
//           <Controller
//             control={control}
//             rules={{
//               required: true,
//             }}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, marginTop: '5%' }]}>
//                 <TextInput
//                   style={[
//                     Layout.fullWidth,
//                     Layout.justifyContentCenter,
//                     Fonts.textCenter,
//                     Fonts.fontSizeExtraSmall,
//                     {
//                       color: Colors.inputFieldTextColor,
//                       textAlign: 'left',
//                       paddingLeft: '0%',
//                       top: '.6%'
//                     },
//                   ]}
//                   keyboardType="phone-pad"
//                   placeholder="Enter referral code (optional)"
//                   placeholderTextColor="#94939B"
//                   onChangeText={onChange}
//                   onBlur={onBlur}
//                   // value={value}
//                 />
//               </View>
//             )}
//             name="referralCode"
//           />
//           {errors.referralCode && <Text style={{ color: 'red' }}>This is required.</Text>}
//         </View>
//       ) : (
//         <View>
//           {/* Username */}
//           <Controller
//             control={control}
//             rules={{
//               required: true,
//             }}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, }]}>
//                 <TextInput
//                   style={[
//                     Layout.fullWidth,
//                     Layout.justifyContentCenter,
//                     Fonts.textCenter,
//                     Fonts.fontSizeExtraSmall,
//                     {
//                       color: Colors.inputFieldTextColor,
//                       textAlign: 'left',
//                       paddingLeft: '0%',
//                       top: '.6%'
//                     },
//                   ]}
//                   placeholder="Username"
//                   placeholderTextColor="#94939B"
//                   onBlur={onBlur}
//                   onChangeText={onChange}
//                   // value={value}
//                 />
//               </View>
//             )}
//             name="username"
//           />
//           {errors.username && <Text style={{ color: 'red' }}>This is required.</Text>}

//           {/* Password */}
//           <Controller
//             control={control}
//             rules={{
//               required: true,
//             }}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, }]}>
//                 <TextInput
//                   style={[
//                     Layout.fullWidth,
//                     Layout.justifyContentCenter,
//                     Fonts.textCenter,
//                     Fonts.fontSizeExtraSmall,
//                     {
//                       color: Colors.inputFieldTextColor,
//                       textAlign: 'left',
//                       paddingLeft: '0%',
//                       top: '.6%'
//                     },
//                   ]}
//                   placeholder="Password"
//                   placeholderTextColor="#94939B"
//                   secureTextEntry={true}
//                   onBlur={onBlur}
//                   onChangeText={onChange}
//                   // value={value}
//                 />
//               </View>
//             )}
//             name="password"
//           />
//           {errors.password && <Text style={{ color: 'red' }}>This is required.</Text>}
//         </View>
//       )}

//       <View style={{ marginTop: '6%' }}>
//         <TouchableOpacity
//           onPress={() =>
//             setLoginMode(
//               loginMode === 'Mobile' ? 'UserName and Password' : 'Mobile'
//             )
//           }
//         >
//           <Text
//             style={[
//               Fonts.fontSizeExtraSmall,
//               Fonts.fontWeightRegular,
//               { color: Colors.buttonTextColor },
//             ]}
//           >
//             {loginMode === 'Mobile'
//               ? 'Login with Username & Password'
//               : 'Login with phone number'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <View>
//         <View style={[Layout.row, Layout.alignItemsCenter, { marginTop: '6%' }]}>
//           <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
//             <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
//               {isChecked && (
//                 <Ionicons name="checkmark-outline" size={18} color="black" />
//               )}
//             </View>
//           </TouchableOpacity>
//           <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '4%' }]}>Get updates on WhatsApp</Text>
//         </View>
//         <View style={{ marginTop: '10%' }}>
//           <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>By logging in, you agree to <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> T&C</Text>  and <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> Privacy policy</Text></Text>
//         </View>
//       </View>

//       <View>
//         <TouchableOpacity
//           style={[
//             styles.smallBtn,
//             Layout.justifyContentCenter,
//             { height: 48, borderRadius: 12, marginTop: '4%' },
//           ]}
//           onPress={handleSubmit(loginSubmit)}
//         >
//           <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//             <Text
//               style={[
//                 Layout.textAlignCenter,
//                 Fonts.fontSizeExtraSmall,
//                 Fonts.fontWeightLarge,
//                 { color: Colors.homeScreenSmallBtnText },
//               ]}
//             >
//               LOGIN
//             </Text>
//             <AntDesign
//               name="arrowright"
//               size={20}
//               style={{ marginLeft: '2%' }}
//             />
//           </View>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default ApiScreen

// const styles = StyleSheet.create({
//   inputField: {
//     height: 48,
//     borderWidth: 1,
//     borderColor: 'rgba(255, 255, 255, 0.3)',
//     borderRadius: 12,
//   },
//   flag: {
//     marginRight: 5,
//     fontSize: 18,
//   },

//   checkboxContainer: {
//     backgroundColor: 'transparent',
//     borderWidth: 0,
//     paddingHorizontal: 0,
//     paddingVertical: 0,
//     marginLeft: 0,
//   },
//   smallBtn: {
//     height: 32,
//     borderRadius: 9,
//     backgroundColor: Colors.buttonBackgroundColor,
//     paddingLeft: 20,
//     paddingRight: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   checkbox: {
//     width: 22,
//     height: 22,
//     borderRadius: 6,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: Colors.white
//   },
//   checkboxChecked: {
//     backgroundColor: Colors.buttonBackgroundColor,
//   },
// })

// import { StyleSheet, Text, View } from 'react-native'
// import React, { useState } from 'react'
// import YoutubePlayer from "react-native-youtube-iframe";

// const ApiScreen = () => {
//   const [playing, setPlaying] = useState(false);

//   return (
//     <View>
//       <Text>ApiScreen</Text>
//       <YoutubePlayer
//         height={300}
//         play={playing}
//         videoId={"iee2TATGMyI"}
//       // onChangeState={onStateChange}
//       />
//     </View>
//   )
// }

// export default ApiScreen

// const styles = StyleSheet.create({})

// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useTheme } from '../../hooks';

// const ApiScreen = () => {
//   const navigation = useNavigation();
//   const { Layout, Images, Fonts } = useTheme();
//   const [coinCount, setCoinCount] = useState(200);
//   const progress = (coinCount / 200) * 100;

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: '5%', marginLeft: '5%' }}>
//         <Text>back</Text>
//       </TouchableOpacity>
//       <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: '15%' }}>
//         <Image
//           style={{ width: 31, height: 31, marginLeft: "5%", }}
//           source={Images.homeScreen.beginnermember}
//           resizeMode={'contain'}
//         />
//         <View style={styles.progressBarContainer}>
//           <View style={styles.progressBarBackground}>
//             <View style={[styles.progressBar, { width: `${progress}%` }]} />
//           </View>
//         </View>
//         <Image
//           style={{ width: 31, height: 31, marginRight: "5%" }}
//           source={Images.homeScreen.beginnermember}
//           resizeMode={'contain'}
//         />
//       </View>

//     </View>
//   )
// }

// export default ApiScreen

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   progressBarContainer: {
//     width: '90%',
//     height: 13,
//     backgroundColor: '#474752',
//     borderRadius: 5,
//   },
//   progressBarBackground: {
//     flex: 1,
//     borderRadius: 5,
//     overflow: 'hidden',
//   },
//   progressBar: {
//     height: '100%',
//     backgroundColor: 'red',
//     borderRadius: 5,
//   },
// })

import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
const ApiScreen = () => {
  const navigation = useNavigation();
  return (
    <View>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ marginTop: '5%', marginLeft: '5%' }}
      >
        <Text>back</Text>
      </TouchableOpacity>
      <LinearGradient colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.linearGradient}>
        <Text style={styles.buttonText}>{/* Sign in with Facebook */}</Text>
      </LinearGradient>
    </View>
  );
};

export default ApiScreen;

const styles = StyleSheet.create({
  linearGradient: {
    // flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Gill Sans',
    textAlign: 'center',
    margin: 10,
    color: '#ffffff',
    backgroundColor: 'transparent',
  },
});
