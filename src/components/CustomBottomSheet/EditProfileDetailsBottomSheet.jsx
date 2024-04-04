import React, { useState, useEffect } from 'react';
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Formik } from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';
import { editMyProfile } from '../../services/myProfileService';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import { notifyMessage } from '../../utils/error-toast-API';
import Toast from 'react-native-toast-message';
import { toastConfig } from '../../utils/toast.config';

const deviceHeight = Dimensions.get('window').height;
const bottomSheetHeight = deviceHeight * 0.8;

const EditProfileDetailsBottomSheet = (props) => {
  const {
    setEditProfileDetailsBottomSheet,
    editProfileDetailsBottomSheet,
    profile,
    formattedDate,
    getMyProfileDetails,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  const handleSlideDown = () => {
    setEditProfileDetailsBottomSheet(false);
  };

  const [formValues, setFormValues] = useState({
    fullName: '',
    dateOfBirth: '',
    email: '',
    city: '',
    gurdianPhoneNumber: '',
    address: '',
  });

  useEffect(() => {
    if (profile) {
      const formattedDate = profile.dob
        ? moment(profile.dob).format('DD-MM-YYYY')
        : '';
      setSelectedDate(formattedDate);
      setFormValues({
        fullName: profile.fullName || '',
        dob: formattedDate || '',
        gender: profile.gender || '',
        email: profile.email || '',
        city: profile.city || '',
        guardianNumber: profile.guardianNumber || '',
        address: profile.address || '',
      });
    }
  }, [profile]);

  const handleSubmit = async (values) => {
    // const dataToSend = {
    //   ...values,
    //   dob: moment(selectedDate, 'DD-MM-YYYY').toDate(),
    //   dobDisplay: selectedDate,
    // };
    // const accessToken = await AsyncStorage.getItem('accessToken');
    // await editMyProfile(accessToken, dataToSend)
    //   .then((res) => {
    //     console.log('submit res', res.data);
    //     getMyProfileDetails();
    //     setEditProfileDetailsBottomSheet(false);
    //   })
    //   .catch((error) => {
    //     console.log('errorFromEditProfile', error);
    //     if (error?.response?.status === 401 || error.code === 'invalid_grant') {
    //       navigation.reset({
    //         index: 0,
    //         routes: [{ name: 'Login' }],
    //       });
    //       AsyncStorage.removeItem('accessToken');
    //       setLoading(false);
    //       notifyMessage('Login required');
    //     } else {
    //       notifyMessage('Something went wrong while updating');
    //     }
    //   });
  };

  const hideDatePicker = () => {
    setShowDatePicker(false);
  };

  const handleConfirm = (date) => {
    setShowDatePicker(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={editProfileDetailsBottomSheet}
        animationType="slide"
        transparent={true}
        avoidKeyboard={true}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          enabled={true}
          style={styles.modalContainer}
        >
          {/* <View style={styles.modalContainer}> */}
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
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '5%', paddingBottom: '4%' }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Edit personal details
              </Text>
            </View>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContentContainer,
                { flexGrow: 1, paddingBottom: '25%' },
              ]}
              showsVerticalScrollIndicator={false}
            >
              <Formik initialValues={formValues} onSubmit={handleSubmit}>
                {({ handleChange, handleSubmit, values, errors }) => (
                  <View>
                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Full Name</Text>
                      <TextInput
                        style={[
                          styles.inputField,
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.textCenter,
                          Fonts.fontSizeExtraSmall,
                          {
                            color: Colors.textGray,
                            textAlign: 'left',
                            paddingLeft: '3%',
                          },
                        ]}
                        placeholder="Enter your full name"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('fullName')}
                        value={values.fullName}
                      />
                    </View>

                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Date of Birth</Text>
                      <View style={[styles.inputField, Layout.rowHCenter]}>
                        <View style={{ width: '90%' }}>
                          <TextInput
                            style={[
                              Layout.fullWidth,
                              Layout.justifyContentCenter,
                              // Fonts.textCenter,
                              // Fonts.fontSizeExtraSmall,
                              {
                                color: Colors.textGray,
                                textAlign: 'left',
                                paddingLeft: '3%',
                              },
                            ]}
                            keyboardType="phone-pad"
                            placeholder="Select your date of birth"
                            placeholderTextColor="#94939B"
                            value={selectedDate}
                            editable={false}
                          />
                        </View>
                        <TouchableOpacity
                          onPress={() => setShowDatePicker(true)}
                        >
                          <AntDesign
                            name="calendar"
                            size={20}
                            style={{ marginLeft: '2%', color: 'white' }}
                          />
                        </TouchableOpacity>
                      </View>
                      {/* {showDatePicker && (
                          <DateTimePicker
                            value={selectedDate}
                            mode='date'
                            display='calendar'
                            onChange={(event, selectedDate) => {
                              if (event.type === 'set') {
                                setSelectedDate(selectedDate);
                                setShowDatePicker(false);
                                handleChange('dob')(
                                  moment(selectedDate).format('DD-MM-YYYY')
                                );
                              } else {
                                setShowDatePicker(false);
                              }
                            }}
                          />
                        )} */}
                      <DateTimePickerModal
                        isVisible={showDatePicker}
                        mode="date"
                        onConfirm={(date) => {
                          setSelectedDate(moment(date).format('DD-MM-YYYY'));
                          setShowDatePicker(false);
                        }}
                        onCancel={() => setShowDatePicker(false)}
                      />
                    </View>



                    {/* <View style={styles.footerContainer}>
                      <Text style={styles.label}>Gender</Text>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}
                      >
                        <TouchableOpacity
                          style={[
                            styles.previousAndNextBtn,
                            values.gender === 'MALE' && {
                              borderColor: Colors.buttonBorderColor,
                              borderWidth: 1,

                            },
                          ]}
                          onPress={() => handleChange('gender')('MALE')}
                        >
                          <Text
                            style={[
                              values.gender === 'MALE' &&
                                styles.selectedOptionText,
                              {
                                textAlign: 'center',
                                color:
                                  values.gender === 'MALE'
                                    ? Colors.buttonTextColor
                                    : 'white',
                              },
                            ]}
                          >
                            Male
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.previousAndNextBtn,
                            values.gender === 'FEMALE' && {
                              borderColor: Colors.buttonBorderColor,
                              borderWidth: 1,
                            },
                            { marginLeft: '3%' },
                          ]}
                          onPress={() => handleChange('gender')('FEMALE')}
                        >
                          <Text
                            style={[
                              values.gender === 'FEMALE' &&
                                styles.selectedOptionText,
                              {
                                textAlign: 'center',
                                color:
                                  values.gender === 'FEMALE'
                                    ? Colors.buttonTextColor
                                    : 'white',
                              },
                            ]}
                          >
                            Female
                          </Text>
                        </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.previousAndNextBtn,
                          values.gender === 'OTHER' && {
                            borderColor: Colors.buttonBorderColor,
                            borderWidth: 1,
                          },
                        ]}
                        onPress={() => handleChange('gender')('OTHER')}
                      >
                        <Text
                          style={[
                            values.gender === 'OTHER' &&
                              styles.selectedOptionText,
                            {
                              textAlign: 'center',
                              color:
                                values.gender === 'OTHERs'
                                  ? Colors.buttonTextColor
                                  : 'white',
                            },
                          ]}
                        >
                          Other
                        </Text>
                      </TouchableOpacity>
                      </View>

                    </View> */}
                    <View style={styles.footerContainer}>
                      <Text style={styles.label}>Gender</Text>
                      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                        <TouchableOpacity
                          style={[
                            styles.previousAndNextBtn,
                            values.gender === 'MALE' && {
                              borderColor: Colors.buttonBorderColor,
                              borderWidth: 1,
                            },
                          ]}
                          onPress={() => handleChange('gender')('MALE')}
                        >
                          <Text
                            style={[
                              values.gender === 'MALE' && styles.selectedOptionText,
                              {
                                textAlign: 'center',
                                color: values.gender === 'MALE' ? Colors.buttonTextColor : 'white',
                              },
                            ]}
                          >
                            Male
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.previousAndNextBtn,
                            values.gender === 'FEMALE' && {
                              borderColor: Colors.buttonBorderColor,
                              borderWidth: 1,
                            },
                            { marginLeft: 20 }, // Adjust the marginLeft to create space between buttons
                          ]}
                          onPress={() => handleChange('gender')('FEMALE')}
                        >
                          <Text
                            style={[
                              values.gender === 'FEMALE' && styles.selectedOptionText,
                              {
                                textAlign: 'center',
                                color: values.gender === 'FEMALE' ? Colors.buttonTextColor : 'white',
                              },
                            ]}
                          >
                            Female
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.previousAndNextBtn,
                            values.gender === 'OTHER' && {
                              borderColor: Colors.buttonBorderColor,
                              borderWidth: 1,
                            },
                            { marginLeft: 20 }, // Adjust the marginLeft to create space between buttons
                          ]}
                          onPress={() => handleChange('gender')('OTHER')}
                        >
                          <Text
                            style={[
                              values.gender === 'OTHER' && styles.selectedOptionText,
                              {
                                textAlign: 'center',
                                color: values.gender === 'OTHER' ? Colors.buttonTextColor : 'white',
                              },
                            ]}
                          >
                            Other
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>



                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>City</Text>
                      <TextInput
                        style={[
                          styles.inputField,
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.textCenter,
                          Fonts.fontSizeExtraSmall,
                          {
                            color: Colors.textGray,
                            textAlign: 'left',
                            paddingLeft: '3%',
                          },
                        ]}
                        placeholder="City"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('city')}
                        value={values.city}
                      />
                    </View>

                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Email</Text>
                      <TextInput
                        style={[
                          styles.inputField,
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.textCenter,
                          Fonts.fontSizeExtraSmall,
                          {
                            color: Colors.textGray,
                            textAlign: 'left',
                            paddingLeft: '3%',
                          },
                        ]}
                        placeholder="Email"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('email')}
                        value={values.email}
                      />
                    </View>

                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Parents/Guardian number</Text>
                      <TextInput
                        style={[
                          styles.inputField,
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.textCenter,
                          Fonts.fontSizeExtraSmall,
                          {
                            color: Colors.textGray,
                            textAlign: 'left',
                            paddingLeft: '3%',
                          },
                        ]}
                        keyboardType="phone-pad"
                        placeholder="Parents/Guardian number"
                        placeholderTextColor="#94939B"
                        onChangeText={(text) => {
                          const cleanedText = text.replace(/[^0-9]/g, '');
                          if (cleanedText.length <= 10) {
                            handleChange('guardianNumber')(cleanedText);
                          }
                        }}
                        value={values.guardianNumber}
                      />
                    </View>

                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Address</Text>
                      <TextInput
                        style={[
                          styles.inputField,
                          Layout.fullWidth,
                          Layout.justifyContentCenter,
                          Fonts.textCenter,
                          Fonts.fontSizeExtraSmall,
                          {
                            color: Colors.textGray,
                            textAlign: 'left',
                            paddingLeft: '3%',
                          },
                        ]}
                        placeholder="Address"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('address')}
                        value={values.address}
                      />
                    </View>
                    <View>
                      <TouchableOpacity
                        // style={[
                        //   styles.submitButton,
                        //   Layout.justifyContentCenter,
                        //   {
                        //     height: 48,
                        //     borderRadius: 12,
                        //     flex: 1,
                        //     justifyContent: 'flex-end',
                        //     top: 5,
                        //   },
                        // ]}
                        onPress={handleSubmit}
                      >
                        <PrimaryGradient
                          styleProp={[
                            styles.submitButton,
                            Layout.justifyContentCenter,
                            {
                              height: 48,
                              borderRadius: 12,
                              flex: 1,
                              justifyContent: 'flex-end',
                              top: 5,
                            },
                          ]}
                        >
                          <View
                            style={[
                              Layout.display,
                              Layout.row,
                              Layout.alignItemsCenter,
                            ]}
                          >
                            <Text
                              style={[
                                Layout.textAlignCenter,
                                Fonts.fontSizeExtraSmall,
                                Fonts.fontWeightLarge,
                                { color: Colors.homeScreenSmallBtnText },
                              ]}
                            >
                              SAVE
                            </Text>
                            <AntDesign
                              name="arrowright"
                              size={20}
                              style={{ marginLeft: '2%' }}
                            />
                          </View>
                        </PrimaryGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </Formik>
            </ScrollView>
          </View>
          {/* </View> */}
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
  bottomSheetContent: {
    height: bottomSheetHeight,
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

  inputContainer: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontWeight: 'bold',
    color: Colors.white,
  },
  input: {
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 4,
    color: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
  },
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
  },
  errorText: {
    color: 'red',
  },
  genderContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  genderOption: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selectedGenderOption: {
    backgroundColor: 'blue',
  },
  selectedGenderText: {
    color: 'white',
  },
  submitButton: {
    backgroundColor: Colors.buttonBackgroundColor,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: Colors.black,
    fontWeight: 'bold',
  },
  footerContainer: {
    justifyContent: 'flex-end',
  },
  previousAndNextBtn: {
    flex: 1,
    // width:'30%',
    height: 42,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 12,
    // paddingHorizontal:30,
    marginBottom: '4%',
    backgroundColor: Colors.coinScreenCardColor,
  },
  selectedOptionText: {
    color: 'blue',
  },
});

export default EditProfileDetailsBottomSheet;
