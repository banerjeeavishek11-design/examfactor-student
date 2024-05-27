import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Dimensions,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { getOtpFromPhonenumber, getOtpVerification } from '../../services/loginService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage } from '../../utils/error-toast-API';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import { toastConfig } from '../../utils/toast.config';
import Toast from 'react-native-toast-message';
import { Platform } from 'react-native';

const ResendOTPBottomSheet = (props) => {
  const {
    setResendOTPBottomSheetVisible,
    resendOTPBottomSheetVisible,
    mobileNumber,
    count,
    disableButton,
    getStudentSelectedGoal,
    // handleOtpValue,
  } = props;
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const { Layout, Fonts } = useTheme();
  // const pinRefs = [
  //   useRef(null),
  //   useRef(null),
  //   useRef(null),
  //   useRef(null),
  //   useRef(null),
  //   useRef(null),
  // ];
  const [otpValue, setOTPValue] = useState('');
  const [resendOtpCount, setResendOtpCount] = useState(0);

  // useEffect(() => {
  //   const focusNextInput = (index) => {
  //     if (
  //       index < pinRefs.length - 1 &&
  //       pinRefs[index + 1] &&
  //       pinRefs[index + 1].current
  //     ) {
  //       pinRefs[index + 1].current.focus();
  //     }
  //   };
  //   if (otpValue.length === 1) {
  //     focusNextInput(0);
  //   } else if (otpValue.length === 2) {
  //     focusNextInput(1);
  //   } else if (otpValue.length === 3) {
  //     focusNextInput(2);
  //   } else if (otpValue.length === 4) {
  //     focusNextInput(3);
  //   } else if (otpValue.length === 5) {
  //     focusNextInput(4);
  //   }
  // }, [otpValue]);

  const handleSlideDown = () => {
    setResendOTPBottomSheetVisible(false);
  };

  const handleVerify = async () => {
    let requiredBody = {
      userName: mobileNumber,
      otp: otpValue,
      mode: 'PHONE',
    };
    try {
      let data = await getOtpVerification(requiredBody);
      await AsyncStorage.setItem('accessToken', data.data.access_token);
      await AsyncStorage.setItem('refreshToken', data.data.refresh_token);
      getStudentSelectedGoal();
      setResendOTPBottomSheetVisible(false);
      setOTPValue('');
    } catch (error) {
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        // setLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('OTP is Expired Or Invalid');
      }
    }
  };

  const resendOTP = async () => {
    // if (Object.keys(errors).length === 0) {
    // setPhoneNumber(mobileNumber);
    let params = {
      phoneNumber: mobileNumber,
    };
    try {
      let data = await getOtpFromPhonenumber(params);
      setResendOtpCount(data.data.expires_in);
      // setIsModalVisible((prev) => !prev);
    } catch (error) {
      if (error?.response?.status === 401 || error.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        // setLoading(false);
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while get OTP');
      }
    }
    // }
  };

  useEffect(() => {
    if (resendOtpCount != 0) {
      const interval = setInterval(() => {
        setResendOtpCount((prevCountdown) => prevCountdown - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else if (resendOtpCount === 0) {
      return;
    }
  }, [resendOtpCount]);

  return (
    <View style={styles.container}>
      <Modal visible={resendOTPBottomSheetVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          enabled={true}
          style={isTablet ? styles.modalTabContainer : styles.modalContainer}
        >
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
            {/* <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity> */}
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>

            <View style={[Layout.rowCenter, Layout.justifyContentAround]}>
              {/* {pinRefs.map((ref, index) => (
                <View key={index}>
                  <View style={styles.textInputView}>
                    <TextInput
                      ref={ref}
                      keyboardType='phone-pad'
                      maxLength={1}
                      value={otpValue[index] || ''}
                      // onChangeText={(text) => {
                      //   const newOTPValue = [...otpValue];
                      //   newOTPValue[index] = text;
                      //   setOTPValue(newOTPValue.join(''));
                      // }}
                      onChangeText={(text) => handleInputChange(text, index)}
                      onKeyPress={({ nativeEvent }) => {
                        console.log('nativeEvent', nativeEvent);
                        if (nativeEvent.key === 'Backspace') {
                          handleBackspace(index);
                        }
                      }}
                      style={[
                        Fonts.fontSizeExtraLarge,
                        { color: Colors.white, textAlign: 'center' },
                      ]}
                    />
                  </View>
                </View>
              ))} */}
              <OTPInputView
                style={{
                  width: '90%',
                  height: 50,
                  // backgroundColor: 'orange',
                  marginTop: 10,
                }}
                pinCount={6}
                selectionColor={Colors.buttonBackgroundColor}
                autoFocusOnLoad={false}
                codeInputFieldStyle={[styles.underlineStyleBase, Fonts.fontSizeRegular]}
                codeInputHighlightStyle={styles.underlineStyleHighLighted}
                onCodeChanged={(code) => {
                  setOTPValue(code);
                }}
              />
            </View>

            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginLeft: '5%', marginTop: '5%' },
              ]}
            >
              Please enter 6-digit code we sent on {mobileNumber} as SMS
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { width: '98%', marginTop: '5%' },
              ]}
            >
              <TouchableOpacity disabled={disableButton} style={{ marginLeft: '4%' }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.buttonBackgroundColor,
                      opacity: disableButton ? 1 : 0.5,
                    },
                  ]}
                  onPress={resendOTP}
                >
                  Resend OTP
                </Text>
                {count != 0 && resendOtpCount === 0 ? (
                  <View>
                    <Text
                      style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      in {count} seconds
                    </Text>
                  </View>
                ) : null}
                {resendOtpCount != 0 ? (
                  <View>
                    <Text
                      style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}
                    >
                      in {resendOtpCount} seconds
                    </Text>
                  </View>
                ) : null}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setResendOTPBottomSheetVisible(false)}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    { color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Edit number
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '10%', marginBottom: '10%' }}>
              <TouchableOpacity
                style={[
                  styles.button,
                  {
                    backgroundColor: Colors.buttonBackgroundColor,
                    opacity: otpValue.length === 6 ? 1 : 0.5,
                  },
                ]}
                onPress={() => handleVerify()}
                disabled={otpValue.length !== 6}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.homeScreenSmallBtnText,
                      textAlign: 'center',
                    },
                  ]}
                >
                  VERIFY
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
        <Toast config={toastConfig} />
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
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  button: {
    justifyContent: 'center',
    backgroundColor: Colors.buttonBackgroundColor,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
  },
  textInputView: {
    borderBottomWidth: 1,
    width: 50,
    borderColor: Colors.white,
  },
  underlineStyleBase: {
    width: 40,
    height: 45,
    borderWidth: 0,
    borderBottomWidth: 1,
  },

  underlineStyleHighLighted: {
    borderColor: '#7AF4FC',
  },
});

export default ResendOTPBottomSheet;
