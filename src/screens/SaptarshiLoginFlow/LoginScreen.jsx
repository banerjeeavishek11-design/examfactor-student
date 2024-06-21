/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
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
  ScrollView,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';

import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { ForgotPasswordBottomSheet, PrimaryGradient } from '../../components';
import { useTheme } from '../../hooks';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { notifyMessage } from '../../utils/error-toast-API';
import { loginByUsername } from '../../services/loginService';
import { MMKV } from 'react-native-mmkv';
import { jwtDecode } from 'jwt-decode';
import { getStudentDetailsById } from '../../services/getStudentDetailsService';
import { useDispatch } from 'react-redux';
import SetNewPasswordBottomSheet from '../../components/CustomBottomSheet/SetNewPasswordBottomSheet';
import { Dimensions } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();
const LoginScreen = () => {
  const [textInputValues, setTextInputValues] = useState({
    userName: '',
    password: '',
    referralCode: '',
    mobileNumber: '',
  });
  const isTablet = Dimensions.get('window').width >= 600;
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [opensetNewPasswordBottomSheet, setOpensetNewPasswordBottomSheet] = useState(false);
  const navigation = useNavigation();
  const { Fonts, Images, Layout } = useTheme();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showError, setShowError] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleUsernameLogin = (data) => {
    storage.set('oldPassword', data.password);
    setIsLoading(true);
    data['mode'] = 'USERNAME_PASSWORD';
    // eslint-disable-next-line no-console
    loginByUsername(data)
      .then((res) => {
        storage.set('username', data.userName);
        storage.set('access_token', res.data.access_token);
        storage.set('refresh_token', res.data.refresh_token);
        if (res.data?.temporary) {
          setOpensetNewPasswordBottomSheet(true);
        } else {
          const decodedPayload = jwtDecode(res.data.access_token);
          getStudentDetails(decodedPayload.preferred_username);
        }
      })
      .catch((error) => {
        // eslint-disable-next-line no-console
        if (error?.response?.status === 400 || error.code === 'ERR_BAD_REQUEST') {
          // notifyMessage('Invalid UserName Or Passowrd');
          setShowError(true);
        }
        // notifyMessage('Internal error. Please try after sometime');
        setIsLoading(false);
      });
  };

  const getStudentDetails = (userName) => {
    getStudentDetailsById(userName)
      .then((res) => {
        // console.log('res from studentDetails', res.data);
        storage.set('studentDetails', JSON.stringify(res.data.subjectList));
        storage.set('studentlogindetails', JSON.stringify(res.data));
        navigation.reset({
          index: 0,
          routes: [{ name: 'AuthorizecStack' }],
        });
        setIsLoading(false);
      })
      .catch((error) => {
        notifyMessage('Something Went Wrong', error);
        setIsLoading(false);
      });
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
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      enabled={true}
      style={{ flex: 1 }}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View
          style={[
            Layout.paddingForFullScreen,
            isTablet && {
              width: '55%',
              alignSelf: 'center',
            },
          ]}
        >
          <TouchableWithoutFeedback onPress={handleOutsideTap}>
            <View
              style={{
                height: '100%',
                justifyContent: 'space-between',
              }}
            >
              <View style={{ marginTop: isTablet ? moderateScale(1) : '45%' }}>
                <View>
                  <Image source={Images.logo} style={styles.logo} />
                </View>
                <View
                  style={{
                    ...(isTablet && {
                      marginTop: moderateScale(10),
                    }),
                    width: '65%',
                  }}
                >
                  <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, styles.heading]}>
                    ExamFactor
                  </Text>
                </View>
                <View style={{ width: '80%' }}>
                  <Text
                    style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, styles.subheading]}
                  >
                    Login with Username & Password
                  </Text>
                </View>

                <TouchableWithoutFeedback onPress={handleOutsideTap}>
                  <View
                    style={{
                      marginTop: isTablet ? moderateScale(1) : '3%',
                      paddingHorizontal: '4%',
                    }}
                  >
                    <Controller
                      name="userName"
                      control={control}
                      rules={{
                        required: 'This field is required',
                      }}
                      render={({ field: { onChange, onBlur } }) => (
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.alignItemsCenter,
                            styles.mobileNumberInput,
                            {
                              marginTop: isTablet ? moderateScale(20) : 12,
                              height: isTablet ? moderateScale(38) : 48,
                              paddingHorizontal: 10,
                              borderColor: errors.userName ? '#FF575F' : 'rgba(255, 255, 255, 0.3)',
                            },
                          ]}
                        >
                          <TextInput
                            style={[
                              Layout.fullWidth,
                              Layout.justifyContentCenter,
                              Fonts.fontSizeRegular,
                              // Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                textAlign: 'left',
                                paddingLeft: '0%',
                              },
                            ]}
                            placeholder="Username"
                            placeholderTextColor="#94939B"
                            onBlur={onBlur}
                            onChangeText={(value) => {
                              onChange(value.replaceAll(' ', ''));
                              setTextInputValues((prevState) => ({
                                ...prevState,
                                userName: value.trim(),
                              }));
                            }}
                            onFocus={() => setShowError(false)}
                            value={textInputValues.userName}
                          />
                        </View>
                      )}
                    />
                    {errors.userName && (
                      <Text
                        style={{
                          color: '#FF575F',
                        }}
                      >
                        {errors.userName.message || null}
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
                              marginTop: 12,
                              height: isTablet ? moderateScale(38) : 48,
                              paddingHorizontal: 10,
                              borderColor: errors.userName ? '#FF575F' : 'rgba(255, 255, 255, 0.3)',
                            },
                          ]}
                        >
                          <TextInput
                            style={[
                              Layout.justifyContentCenter,
                              Fonts.textCenter,
                              Fonts.fontSizeExtraSmall,
                              {
                                color: Colors.inputFieldTextColor,
                                textAlign: 'left',
                                paddingLeft: '0%',
                                top: '.6%',
                                width: '93%',
                              },
                            ]}
                            placeholder="Password"
                            placeholderTextColor="#94939B"
                            secureTextEntry={!showPassword}
                            onBlur={onBlur}
                            onChangeText={(value) => {
                              onChange(value);
                              setTextInputValues((prevState) => ({
                                ...prevState,
                                password: value,
                              }));
                            }}
                            value={textInputValues.password}
                            onFocus={() => setShowError(false)}
                          />

                          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            {showPassword ? (
                              <Image
                                style={{ height: 16, width: 24, tintColor: '#94939B' }}
                                source={Images.loginScreenImage.showPasswordIcon}
                              />
                            ) : (
                              <Image
                                style={{ height: 20, width: 25, tintColor: '#94939B' }}
                                source={Images.loginScreenImage.hidePasswordIcon}
                              />
                            )}
                          </TouchableOpacity>
                        </View>
                      )}
                    />
                    {errors.password && (
                      <Text
                        style={{
                          color: '#FF575F',
                        }}
                      >
                        {errors.password.message || null}
                      </Text>
                    )}
                  </View>
                </TouchableWithoutFeedback>

                {showError && (
                  <View
                    style={{ marginTop: isTablet ? moderateScale(10) : '2%', marginLeft: '5%' }}
                  >
                    <Text
                      style={{
                        fontSize: moderateScale(12),
                        fontWeight: '400',
                        color: '#FF575F',
                      }}
                    >
                      Invalid UserName or Password
                    </Text>
                  </View>
                )}

                <View style={{ marginTop: isTablet ? moderateScale(10) : '4%', marginLeft: '5%' }}>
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
                <View
                  style={[
                    Layout.row,
                    styles.termsAndConditions,
                    {
                      paddingLeft: isTablet ? moderateScale(20) : '3%',
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        textAlign: 'center',
                        marginRight: isTablet ? moderateScale(3) : '2%',
                        opacity: 0.7,
                      },
                    ]}
                  >
                    By logging in, you agree to
                  </Text>
                  <TouchableOpacity
                    style={{ marginRight: isTablet ? moderateScale(3) : '2%' }}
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
                      {
                        color: Colors.white,
                        opacity: 0.7,
                        marginRight: isTablet ? moderateScale(3) : '2%',
                      },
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
                    marginTop: isTablet ? moderateScale(10) : '5%',
                    paddingHorizontal: '4%',
                  }}
                >
                  <TouchableOpacity
                    onPress={handleSubmit(handleUsernameLogin)}
                    disabled={
                      isLoading ||
                      !textInputValues.userName.trim() ||
                      !textInputValues.password.trim()
                    }
                  >
                    <PrimaryGradient
                      styleProp={[
                        styles.loginButton,
                        Layout.justifyContentCenter,
                        {
                          height: isTablet ? moderateScale(38) : 48,
                        },
                      ]}
                    >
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
          <SetNewPasswordBottomSheet
            setOpensetNewPasswordBottomSheet={setOpensetNewPasswordBottomSheet}
            opensetNewPasswordBottomSheet={opensetNewPasswordBottomSheet}
            getStudentDetails={() => getStudentDetails(textInputValues.userName)}
          />
          <ForgotPasswordBottomSheet
            visible={showForgotPassword}
            closeModal={() => setShowForgotPassword(false)}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    color: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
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
    /* marginRight: '4%', */
    height: 18,
    alignItems: 'center',
    width: '100%',
  },

  loginButton: {
    width: '100%',
    borderRadius: 9,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
