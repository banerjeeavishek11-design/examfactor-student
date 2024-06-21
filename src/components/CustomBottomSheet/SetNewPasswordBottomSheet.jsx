/* eslint-disable @typescript-eslint/no-misused-promises */
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import React, { useState } from 'react';
import { useTheme } from '../../hooks';
import { Controller, useForm } from 'react-hook-form';
import { PrimaryGradient } from '../../components';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { MMKV } from 'react-native-mmkv';
import { useNavigation } from '@react-navigation/native';
import { resetPassword } from '../../services/loginService';
import { notifyMessage } from '../../utils/error-toast-API';
import { jwtDecode } from 'jwt-decode';
import { getStudentDetailsById } from '../../services/getStudentDetailsService';
import Toast from 'react-native-toast-message';
import { toastConfig } from '../../utils/toast.config';
import { Dimensions } from 'react-native';

const storage = new MMKV();
const SetNewPasswordBottomSheet = ({
  setOpensetNewPasswordBottomSheet,
  opensetNewPasswordBottomSheet,
  getStudentDetails,
}) => {
  const navigation = useNavigation();
  const { Layout, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const [textInputValues, setTextInputValues] = useState({
    newPassword: '',
    retypenewPassword: '',
  });

  const handleOutsideTap = () => {
    Keyboard.dismiss();
  };

  const comparePassword = () => {
    return watch('newPassword') === watch('retypenewPassword');
  };

  const handleSetNewPassword = (data) => {
    if (!comparePassword()) {
      notifyMessage('Password does not match');
      return;
    }
    const accessToken = storage.getString('access_token');
    const oldPassword = storage.getString('oldPassword');
    let requiredBody = {
      oldPassword: oldPassword,
      newPassword: data.retypenewPassword,
    };
    resetPassword(accessToken, requiredBody)
      .then(() => {
        const accessToken = storage.getString('access_token');
        const decodedPayload = jwtDecode(accessToken);
        getTeacheDetails(decodedPayload.preferred_username);
        setOpensetNewPasswordBottomSheet(false);
        getStudentDetails();
      })
      .catch((error) => {
        if (error?.response?.status === 400 || error.code === 'ERR_BAD_REQUEST') {
          notifyMessage('Invalid UserName Or Passowrd');
        }
      });
  };

  const getTeacheDetails = (userName) => {
    const accessToken = storage.getString('access_token');
    getStudentDetailsById(accessToken, userName)
      .then((res) => {
        storage.set('studentDetails', JSON.stringify(res.data.subjectList));
        storage.set('studentlogindetails', JSON.stringify(res.data));
        navigation.reset({
          index: 0,
          routes: [{ name: 'AuthorizecStack' }],
        });
      })
      .catch((error) => {
        if (error?.response?.status === 400 || error.code === 'ERR-10') {
          notifyMessage('unable to fetch teacher details...');
        }
      });
  };

  return (
    <View style={styles.container}>
      <Modal visible={opensetNewPasswordBottomSheet} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          enabled={true}
          style={isTablet ? styles.modalTabContainer : styles.modalContainer}
        >
          <TouchableWithoutFeedback onPress={handleOutsideTap}>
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
                { backgroundColor: '#1C1827', padding: '4%' },
              ]}
            >
              <View style={styles.center}>
                <TouchableOpacity
                  style={styles.slideIndicator}
                  onPress={() => setOpensetNewPasswordBottomSheet(false)}
                >
                  {/* <Text style={[Fonts.fontSizeRegular, { color: 'white' }]}>-</Text> */}
                </TouchableOpacity>
              </View>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  //   Fonts.fontWeightLarge,
                  { color: 'white', marginTop: '5%', fontWeight: '700' },
                ]}
              >
                Set a new password
              </Text>
              <View
                style={
                  { marginTop: '2%', marginBottom: '2%' }
                  // isTablet && {
                  //   marginBottom: '2%'
                  // }
                }
              >
                <Controller
                  name="newPassword"
                  control={control}
                  rules={{
                    required: 'This field is required',
                    pattern: {
                      value: /^(?=.*[0-9])(?=.*[a-zA-Z]).{6,24}$/,
                      // value: /^(?=.[a-zA-Z])(?=.[0-9])[a-zA-Z0-9]{6,24}$/,
                      message:
                        'Password must be 6 to 24 charactres and contsin at least one numeric digit',
                    },
                  }}
                  render={({ field: { onChange, onBlur } }) => (
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        styles.mobileNumberInput,
                        {
                          paddingHorizontal: 10,
                          borderColor: errors.newPassword ? '#FF575F' : 'rgba(255, 255, 255, 0.3)',
                        },
                      ]}
                    >
                      <TextInput
                        style={[
                          Layout.fullWidth,
                          Layout.justifyCenter,
                          Fonts.fontSizeExtraSmall,
                          // Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            textAlign: 'left',
                            paddingLeft: '0%',
                            fontWeight: '400',
                          },
                        ]}
                        placeholder="New password"
                        placeholderTextColor="#94939B"
                        onBlur={onBlur}
                        onChangeText={(value) => {
                          onChange(value);
                          setTextInputValues((prevState) => ({
                            ...prevState,
                            newPassword: value,
                          }));
                        }}
                        value={textInputValues.newPassword}
                      />
                    </View>
                  )}
                />
                {errors.newPassword && (
                  <Text
                    style={{
                      color: '#FF575F',
                    }}
                  >
                    {errors.newPassword.message || null}
                  </Text>
                )}

                <Controller
                  name="retypenewPassword"
                  control={control}
                  rules={{
                    required: 'This field is required',
                    pattern: {
                      value: /^(?=.*[0-9])(?=.*[a-zA-Z]).{6,24}$/,
                      message:
                        'Password must be 6 to 24 charactres and contsin at least one numeric digit',
                    },
                  }}
                  render={({ field: { onChange, onBlur } }) => (
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        styles.mobileNumberInput,
                        {
                          paddingHorizontal: 10,
                          borderColor: errors.retypenewPassword
                            ? '#FF575F'
                            : 'rgba(255, 255, 255, 0.3)',
                        },
                      ]}
                    >
                      <TextInput
                        style={[
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.fontSizeExtraSmall,
                          // Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            textAlign: 'left',
                            paddingLeft: '0%',
                            fontWeight: '400',
                          },
                        ]}
                        placeholder="Retype new password"
                        placeholderTextColor="#94939B"
                        onBlur={onBlur}
                        onChangeText={(value) => {
                          onChange(value);
                          setTextInputValues((prevState) => ({
                            ...prevState,
                            retypenewPassword: value,
                          }));
                        }}
                        value={textInputValues.retypenewPassword}
                      />
                    </View>
                  )}
                />
                {errors.retypenewPassword && (
                  <Text
                    style={{
                      color: '#FF575F',
                    }}
                  >
                    {errors.retypenewPassword.message || null}
                  </Text>
                )}
              </View>
              <Text style={[Fonts.fontSizeTiny, { color: Colors.textGray200, width: '66%' }]}>
                Length : 6-24 characters
              </Text>
              <Text style={[Fonts.fontSizeTiny, { color: Colors.textGray200, width: '66%' }]}>
                Contain : At least 1 numeric digit
              </Text>
              <TouchableOpacity onPress={handleSubmit(handleSetNewPassword)}>
                <PrimaryGradient styleProp={[styles.loginButton, Layout.justifyContentCenter]}>
                  <View style={[Layout.display, Layout.rowHCenter]}>
                    <Text
                      style={[
                        Fonts.fontSizeExtraSmall,
                        //   Fonts.fontWeightLarge,
                        { color: '#31313F', fontWeight: '700' },
                      ]}
                    >
                      Save
                    </Text>
                    <AntDesign name="arrowright" size={20} style={{ marginLeft: '2%', top: -1 }} />
                  </View>
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
        {/*  Here Toast is used directly because using global Toast notifyMessage is hidden. */}
        <Toast config={toastConfig} />
      </Modal>
    </View>
  );
};

export default SetNewPasswordBottomSheet;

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
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 2,
    borderColor: '#8F8F94',
    // height: 380,
    height: 'auto',
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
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
    borderBottomColor: '#8F8F94',
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#7AF4FC',
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: '5%',
  },
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#fff',
    color: 'white',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
  },
  loginButton: {
    height: 48,
    width: '100%',
    borderRadius: 9,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '5%',
    marginBottom: '6%',
  },
});
