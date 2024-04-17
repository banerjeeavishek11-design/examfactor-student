/* eslint-disable @typescript-eslint/no-misused-promises */
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Linking,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
  Platform,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';

import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { ForgotPasswordBottomSheet, PrimaryGradient } from '../../components';
import { useTheme } from '../../hooks';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { notifyMessage } from '../../utils/error-toast-API';

const LoginScreen = () => {
  const [textInputValues, setTextInputValues] = useState({
    username: '',
    password: '',
    referralCode: '',
    mobileNumber: '',
  });
  const [isLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const navigation = useNavigation();
  const { Fonts, Images, Layout } = useTheme();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // const clearTextInputs = () => {
  //   setTextInputValues({
  //     username: '',
  //     password: '',
  //     referralCode: '',
  //     mobileNumber: '',
  //   });
  // };

  //handle login submit using username and password
  const handleUsernameLogin = () => {
    navigation.navigate('AuthorizecStack');
    // navigation.reset({
    //   index: 0,
    //   routes: [{ name: 'AuthorizecStack' }],
    // });
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://www.examfactor.com/privacy-policy/').catch(notifyMessage);
  };

  const openTermsAndCondition = () => {
    Linking.openURL('https://www.examfactor.com/terms-and-conditions/').catch(notifyMessage);
  };

  const handleOutsideTap = () => {
    Keyboard.dismiss();
  };

  return (
    <View style={[Layout.paddingForFullScreen]}>
      <TouchableWithoutFeedback onPress={handleOutsideTap}>
        <View
          style={{
            height: '100%',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ marginTop: '45%' }}>
            <View>
              <Image source={Images.logo} style={styles.logo} />
            </View>
            <View style={{ width: '65%' }}>
              <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, styles.heading]}>
                ExamFactor
              </Text>
            </View>
            <View style={{ width: '80%' }}>
              <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, styles.subheading]}>
                Login with Username & Password
              </Text>
            </View>

            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              enabled={true}
            >
              <TouchableWithoutFeedback onPress={handleOutsideTap}>
                <View style={{ marginTop: '3%', paddingHorizontal: '4%' }}>
                  <Controller
                    name="username"
                    control={control}
                    // rules={{
                    //   required: 'This field is required',
                    // }}
                    render={({ field: { onChange, onBlur } }) => (
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.alignItemsCenter,
                          styles.mobileNumberInput,
                          {
                            borderColor: errors.username
                              ? 'rgba(255, 0, 0, 0.5)'
                              : 'rgba(255, 255, 255, 0.3)',
                          },
                        ]}
                      >
                        <TextInput
                          style={[
                            Layout.fullWidth,
                            Layout.justifyContentCenter,
                            Fonts.textCenter,
                            Fonts.fontSizeExtraSmall,
                            {
                              color: Colors.inputFieldTextColor,
                              textAlign: 'left',
                              paddingLeft: '0%',
                              top: '.6%',
                            },
                          ]}
                          placeholder="Username"
                          placeholderTextColor="#94939B"
                          onBlur={onBlur}
                          onChangeText={(value) => {
                            onChange(value);
                            setTextInputValues((prevState) => ({
                              ...prevState,
                              username: value,
                            }));
                          }}
                          value={textInputValues.username}
                        />
                      </View>
                    )}
                  />
                  {errors.username && (
                    <Text
                      style={{
                        color: 'rgba(255,0,0,0.5)',
                      }}
                    >
                      {errors.username.message || null}
                    </Text>
                  )}

                  <Controller
                    name="password"
                    control={control}
                    // rules={{
                    //   required: {
                    //     value: true,
                    //     message: 'this feild is required',
                    //   },
                    // }}
                    render={({ field: { onChange, onBlur } }) => (
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.alignItemsCenter,
                          styles.mobileNumberInput,
                          {
                            paddingHorizontal: 10,
                            borderColor: errors.username
                              ? 'rgba(255, 0, 0, 0.5)'
                              : 'rgba(255, 255, 255, 0.3)',
                          },
                        ]}
                      >
                        <TextInput
                          style={[
                            Layout.fullWidth,
                            Layout.justifyContentCenter,
                            Fonts.textCenter,
                            Fonts.fontSizeExtraSmall,
                            {
                              color: Colors.inputFieldTextColor,
                              textAlign: 'left',
                              paddingLeft: '0%',
                              top: '.6%',
                            },
                          ]}
                          placeholder="Password"
                          placeholderTextColor="#94939B"
                          secureTextEntry={true}
                          onBlur={onBlur}
                          onChangeText={(value) => {
                            onChange(value);
                            setTextInputValues((prevState) => ({
                              ...prevState,
                              password: value,
                            }));
                          }}
                          value={textInputValues.password}
                        />
                      </View>
                    )}
                  />
                  {errors.password && (
                    <Text
                      style={{
                        color: 'rgba(255,0,0,0.5)',
                      }}
                    >
                      {errors.password.message || null}
                    </Text>
                  )}
                </View>
              </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
            <View style={{ marginTop: '4%', marginLeft: '5%' }}>
              <TouchableOpacity onPress={() => setShowForgotPassword(true)}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '400',
                    color: Colors.buttonTextColor,
                  }}
                >
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ marginBottom: '5%' }}>
            <View style={[Layout.row, styles.termsAndConditions]}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    textAlign: 'center',
                    marginRight: '2%',
                    opacity: 0.7,
                  },
                ]}
              >
                By logging in, you agree to
              </Text>
              <TouchableOpacity
                style={{ marginRight: '2%' }}
                // onPress={() => setModalVisible(true)}
                onPress={openTermsAndCondition}
              >
                <Text
                  style={[Fonts.fontSizeSmall, { color: Colors.buttonTextColor, opacity: 0.7 }]}
                >
                  T&C
                </Text>
              </TouchableOpacity>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  { color: Colors.white, opacity: 0.7, marginRight: '2%' },
                ]}
              >
                and
              </Text>
              <TouchableOpacity onPress={openPrivacyPolicy}>
                <Text
                  style={[Fonts.fontSizeSmall, { color: Colors.buttonTextColor, opacity: 0.7 }]}
                >
                  Privacy policy
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                marginTop: '5%',
                paddingHorizontal: '4%',
              }}
            >
              <TouchableOpacity onPress={handleSubmit(handleUsernameLogin)} disabled={isLoading}>
                <PrimaryGradient styleProp={[styles.loginButton, Layout.justifyContentCenter]}>
                  {isLoading ? (
                    <ActivityIndicator size="large" color={Colors.black} />
                  ) : (
                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                      <Text
                        style={[
                          Fonts.fontSizeRegular,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        LOGIN
                      </Text>
                      <AntDesign
                        name="arrowright"
                        size={20}
                        style={{ marginLeft: '2%', top: -1 }}
                      />
                    </View>
                  )}
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
      <ForgotPasswordBottomSheet
        visible={showForgotPassword}
        closeModal={() => setShowForgotPassword(false)}
      />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  logo: {
    marginTop: '10%',
    marginLeft: '4%',
  },
  heading: {
    color: Colors.white,
    marginLeft: '5%',
  },
  subheading: {
    color: Colors.shareText,
    marginLeft: '5%',
  },
  mobileNumberInput: {
    width: '100%',
    height: 48,
    color: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    marginTop: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    opacity: 0.8,
  },

  termsAndConditions: {
    marginTop: '5%',
    // marginLeft: "5%",
    marginRight: '4%',
    width: '80%',
    height: 18,
    alignSelf: 'center',
  },

  loginButton: {
    height: 48,
    width: '100%',
    borderRadius: 9,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});





















/* eslint-disable @typescript-eslint/no-misused-promises */

// import {
//   StyleSheet,
//   Text,
//   View,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   Linking,
//   KeyboardAvoidingView,
//   TouchableWithoutFeedback,
//   Keyboard,
//   ActivityIndicator,
//   Platform,
// } from 'react-native';
// import AntDesign from 'react-native-vector-icons/AntDesign';

// import React, { useState } from 'react';
// import { Colors } from '../../theme/Variables';
// import { ForgotPasswordBottomSheet, PrimaryGradient } from '../../components';
// import { useTheme } from '../../hooks';
// import { useForm, Controller } from 'react-hook-form';
// import { useNavigation } from '@react-navigation/native';
// import { notifyMessage } from '../../utils/error-toast-API';
// import { loginByUsername } from '../../services/loginService';
// import { MMKV } from 'react-native-mmkv';

// const storage = new MMKV();

// const LoginScreen = () => {
//   const [textInputValues, setTextInputValues] = useState({
//     username: '',
//     password: '',
//     referralCode: '',
//     mobileNumber: '',
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [showForgotPassword, setShowForgotPassword] = useState(false);
//   const navigation = useNavigation();
//   const { Fonts, Images, Layout } = useTheme();


//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   // const clearTextInputs = () => {
//   //   setTextInputValues({
//   //     username: '',
//   //     password: '',
//   //     referralCode: '',
//   //     mobileNumber: '',
//   //   });
//   // };

//   //handle login submit using username and password
//   const handleUsernameLogin = (data) => {
//     console.log('data',data);
//     storage.set('oldPassword', data.password);
//     setIsLoading(true);
//     data['mode'] = 'USERNAME_PASSWORD';
//     data['otp'] = '1234';
//     data['referralCode'] = '1111';
//     loginByUsername(data)
//       .then((res) => {
//         console.log('res',res);
//         // storage.set('username', data.userName);
//         // storage.set('access_token', res.data.access_token);
//         navigation.reset({
//           index: 0,
//           routes: [{ name: 'AuthorizedStack' }],
//         });
//         // if (res.data?.temporary) {
//         //   setOpensetNewPasswordBottomSheet(true);
//         // } else {
//         //   navigation.reset({
//         //     index: 0,
//         //     routes: [{ name: 'AuthorizedStack' }],
//         //   });
//         // }
//         setIsLoading(false);
//         // const base64Url = res.data.access_token.split('.')[1];
//         // const decodedPayload = JSON.parse(Base64.decode(base64Url));
//         // getTeacheDetails(decodedPayload.preferred_username);
//       })
//       .catch((error) => {
//         if (error?.response?.status === 400 || error.code === 'ERR_BAD_REQUEST') {
//           notifyMessage('Invalid UserName Or Passowrd');
//           setIsLoading(false);
//         }
//       });
//   };

//   const openPrivacyPolicy = () => {
//     Linking.openURL('https://www.examfactor.com/privacy-policy/').catch(notifyMessage);
//   };

//   const openTermsAndCondition = () => {
//     Linking.openURL('https://www.examfactor.com/terms-and-conditions/').catch(notifyMessage);
//   };

//   const handleOutsideTap = () => {
//     Keyboard.dismiss();
//   };

//   return (
//     <View style={[Layout.paddingForFullScreen]}>
//       <TouchableWithoutFeedback onPress={handleOutsideTap}>
//         <View
//           style={{
//             height: '100%',
//             justifyContent: 'space-between',
//           }}
//         >
//           <View style={{ marginTop: '45%' }}>
//             <View>
//               <Image source={Images.logo} style={styles.logo} />
//             </View>
//             <View style={{ width: '65%' }}>
//               <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, styles.heading]}>
//                 ExamFactor
//               </Text>
//             </View>
//             <View style={{ width: '80%' }}>
//               <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, styles.subheading]}>
//                 Login with Username & Password
//               </Text>
//             </View>

//             <KeyboardAvoidingView
//               behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//               enabled={true}
//             >
//               <TouchableWithoutFeedback onPress={handleOutsideTap}>
//                 <View style={{ marginTop: '3%', paddingHorizontal: '4%' }}>
//                   <Controller
//                     name="username"
//                     control={control}
//                     // rules={{
//                     //   required: 'This field is required',
//                     // }}
//                     render={({ field: { onChange, onBlur } }) => (
//                       <View
//                         style={[
//                           Layout.display,
//                           Layout.row,
//                           Layout.alignItemsCenter,
//                           styles.mobileNumberInput,
//                           {
//                             borderColor: errors.username
//                               ? 'rgba(255, 0, 0, 0.5)'
//                               : 'rgba(255, 255, 255, 0.3)',
//                           },
//                         ]}
//                       >
//                         <TextInput
//                           style={[
//                             Layout.fullWidth,
//                             Layout.justifyContentCenter,
//                             Fonts.textCenter,
//                             Fonts.fontSizeExtraSmall,
//                             {
//                               color: Colors.inputFieldTextColor,
//                               textAlign: 'left',
//                               paddingLeft: '0%',
//                               top: '.6%',
//                             },
//                           ]}
//                           placeholder="Username"
//                           placeholderTextColor="#94939B"
//                           onBlur={onBlur}
//                           onChangeText={(value) => {
//                             onChange(value);
//                             setTextInputValues((prevState) => ({
//                               ...prevState,
//                               username: value,
//                             }));
//                           }}
//                           value={textInputValues.username}
//                         />
//                       </View>
//                     )}
//                   />
//                   {errors.username && (
//                     <Text
//                       style={{
//                         color: 'rgba(255,0,0,0.5)',
//                       }}
//                     >
//                       {errors.username.message || null}
//                     </Text>
//                   )}

//                   <Controller
//                     name="password"
//                     control={control}
//                     // rules={{
//                     //   required: {
//                     //     value: true,
//                     //     message: 'this feild is required',
//                     //   },
//                     // }}
//                     render={({ field: { onChange, onBlur } }) => (
//                       <View
//                         style={[
//                           Layout.display,
//                           Layout.row,
//                           Layout.alignItemsCenter,
//                           styles.mobileNumberInput,
//                           {
//                             paddingHorizontal: 10,
//                             borderColor: errors.username
//                               ? 'rgba(255, 0, 0, 0.5)'
//                               : 'rgba(255, 255, 255, 0.3)',
//                           },
//                         ]}
//                       >
//                         <TextInput
//                           style={[
//                             Layout.fullWidth,
//                             Layout.justifyContentCenter,
//                             Fonts.textCenter,
//                             Fonts.fontSizeExtraSmall,
//                             {
//                               color: Colors.inputFieldTextColor,
//                               textAlign: 'left',
//                               paddingLeft: '0%',
//                               top: '.6%',
//                             },
//                           ]}
//                           placeholder="Password"
//                           placeholderTextColor="#94939B"
//                           secureTextEntry={true}
//                           onBlur={onBlur}
//                           onChangeText={(value) => {
//                             onChange(value);
//                             setTextInputValues((prevState) => ({
//                               ...prevState,
//                               password: value,
//                             }));
//                           }}
//                           value={textInputValues.password}
//                         />
//                       </View>
//                     )}
//                   />
//                   {errors.password && (
//                     <Text
//                       style={{
//                         color: 'rgba(255,0,0,0.5)',
//                       }}
//                     >
//                       {errors.password.message || null}
//                     </Text>
//                   )}
//                 </View>
//               </TouchableWithoutFeedback>
//             </KeyboardAvoidingView>
//             <View style={{ marginTop: '4%', marginLeft: '5%' }}>
//               <TouchableOpacity onPress={() => setShowForgotPassword(true)}>
//                 <Text
//                   style={{
//                     fontSize: 16,
//                     fontWeight: '400',
//                     color: Colors.buttonTextColor,
//                   }}
//                 >
//                   Forgot Password?
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//           <View style={{ marginBottom: '5%' }}>
//             <View style={[Layout.row, styles.termsAndConditions]}>
//               <Text
//                 style={[
//                   Fonts.fontSizeSmall,
//                   Fonts.fontWeightSmall,
//                   {
//                     color: Colors.white,
//                     textAlign: 'center',
//                     marginRight: '2%',
//                     opacity: 0.7,
//                   },
//                 ]}
//               >
//                 By logging in, you agree to
//               </Text>
//               <TouchableOpacity
//                 style={{ marginRight: '2%' }}
//                 // onPress={() => setModalVisible(true)}
//                 onPress={openTermsAndCondition}
//               >
//                 <Text
//                   style={[Fonts.fontSizeSmall, { color: Colors.buttonTextColor, opacity: 0.7 }]}
//                 >
//                   T&C
//                 </Text>
//               </TouchableOpacity>
//               <Text
//                 style={[
//                   Fonts.fontSizeSmall,
//                   { color: Colors.white, opacity: 0.7, marginRight: '2%' },
//                 ]}
//               >
//                 and
//               </Text>
//               <TouchableOpacity onPress={openPrivacyPolicy}>
//                 <Text
//                   style={[Fonts.fontSizeSmall, { color: Colors.buttonTextColor, opacity: 0.7 }]}
//                 >
//                   Privacy policy
//                 </Text>
//               </TouchableOpacity>
//             </View>

//             <View
//               style={{
//                 marginTop: '5%',
//                 paddingHorizontal: '4%',
//               }}
//             >
//               <TouchableOpacity onPress={handleSubmit(handleUsernameLogin)} disabled={isLoading}>
//                 <PrimaryGradient styleProp={[styles.loginButton, Layout.justifyContentCenter]}>
//                   {isLoading ? (
//                     <ActivityIndicator size="large" color={Colors.black} />
//                   ) : (
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//                       <Text
//                         style={[
//                           Fonts.fontSizeRegular,
//                           Fonts.fontWeightLarge,
//                           { color: Colors.homeScreenSmallBtnText },
//                         ]}
//                       >
//                         LOGIN
//                       </Text>
//                       <AntDesign
//                         name="arrowright"
//                         size={20}
//                         style={{ marginLeft: '2%', top: -1 }}
//                       />
//                     </View>
//                   )}
//                 </PrimaryGradient>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//       <ForgotPasswordBottomSheet
//         visible={showForgotPassword}
//         closeModal={() => setShowForgotPassword(false)}
//       />
//     </View>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   logo: {
//     marginTop: '10%',
//     marginLeft: '4%',
//   },
//   heading: {
//     color: Colors.white,
//     marginLeft: '5%',
//   },
//   subheading: {
//     color: Colors.shareText,
//     marginLeft: '5%',
//   },
//   mobileNumberInput: {
//     width: '100%',
//     height: 48,
//     color: 'rgba(255, 255, 255, 0.3)',
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 10,
//     marginTop: 12,
//   },
//   checkbox: {
//     width: 22,
//     height: 22,
//     borderRadius: 6,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: Colors.white,
//     opacity: 0.8,
//   },

//   termsAndConditions: {
//     marginTop: '5%',
//     // marginLeft: "5%",
//     marginRight: '4%',
//     width: '80%',
//     height: 18,
//     alignSelf: 'center',
//   },

//   loginButton: {
//     height: 48,
//     width: '100%',
//     borderRadius: 9,
//     paddingLeft: 20,
//     paddingRight: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
