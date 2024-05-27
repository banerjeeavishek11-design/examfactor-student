import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { editMyProfile } from '../../services/myProfileService';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import { notifyMessage } from '../../utils/error-toast-API';
import { useNavigation } from '@react-navigation/native';

const EditProfileDetailsBottomSheet = (props) => {
  const {
    setShowAutoProfileBottomSheet,
    showAutoProfileBottomSheet,
    profile,
    // fetchMyProfileDetails,
    fetchCoinDetails,
  } = props;
  const isTablet = Dimensions.get('window').width >= 600;
  const { Layout, Fonts } = useTheme();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  // const handleSlideDown = () => {
  //   setShowAutoProfileBottomSheet(false);
  // };

  const [formValues, setFormValues] = useState({
    fullName: '',
    dateOfBirth: '',
    email: '',
  });

  useEffect(() => {
    if (profile) {
      const formattedDate = profile.dob ? moment(profile.dob).format('DD-MM-YYYY') : '';
      setFormValues({
        fullName: profile.fullName ?? '',
        dob: formattedDate ?? '',
        email: profile.email ?? '',
      });
      setSelectedDate(formattedDate);
    }
  }, [profile]);

  const handleSubmit = async () => {
    const dataToSend = {
      fullName: formValues.fullName,
      email: formValues.email,
      dob: moment(selectedDate, 'DD-MM-YYYY').toDate(),
      dobDisplay: selectedDate,
    };
    const accessToken = await AsyncStorage.getItem('accessToken');
    await editMyProfile(accessToken, dataToSend)
      .then(() => {
        // fetchMyProfileDetails();
      })
      .catch((error) => {
        // setIsLoading(false);
        if (error.code === 'invalid_grant') {
          useNavigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while submitting');
        }
      });
    setShowAutoProfileBottomSheet(false);
    fetchCoinDetails();
  };

  const handleOutsideTap = () => {
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={showAutoProfileBottomSheet}
        animationType="slide"
        transparent={true}
        avoidKeyboard={true}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          // enabled={true}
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
                <TouchableOpacity
                  style={styles.slideIndicator}
                  // onPress={handleSlideDown}
                >
                  <AntDesign name="minus" size={24} color="#2F2B3A" />
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: '5%', paddingBottom: '4%' }}>
                <Text
                  style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}
                >
                  Complete Your Profile
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Help us to know you better
                </Text>
              </View>
              <ScrollView
                contentContainerStyle={[
                  styles.scrollContentContainer,
                  { flexGrow: 0, paddingBottom: '10%' },
                ]}
                showsVerticalScrollIndicator={false}
              >
                {/* <Formik initialValues={formValues} onSubmit={handleSubmit}>
                  {({ handleChange, handleSubmit, values, errors }) => (
                  )}
                </Formik> */}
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
                      placeholder="Full name"
                      placeholderTextColor="#94939B"
                      onChangeText={(text) =>
                        setFormValues((prev) => ({ ...prev, fullName: text }))
                      }
                      value={formValues.fullName}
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
                          placeholder="DD-MM-YYYY"
                          placeholderTextColor="#94939B"
                          value={selectedDate}
                          editable={false}
                        />
                      </View>
                      <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                        <AntDesign
                          name="calendar"
                          size={20}
                          style={{ marginLeft: '2%', color: 'white' }}
                        />
                      </TouchableOpacity>
                    </View>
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
                      onChangeText={(text) => setFormValues((prev) => ({ ...prev, email: text }))}
                      value={formValues.email}
                    />
                  </View>

                  <View>
                    <TouchableOpacity
                      onPress={handleSubmit}
                      disabled={!formValues.fullName || !selectedDate || !formValues.email}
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
                            opacity:
                              formValues.fullName && formValues.dob && formValues.email ? 1 : 0.5,
                          },
                        ]}
                      >
                        <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                          <Text
                            style={[
                              Layout.textAlignCenter,
                              Fonts.fontSizeExtraSmall,
                              Fonts.fontWeightLarge,
                              { color: Colors.homeScreenSmallBtnText },
                            ]}
                          >
                            Continue
                          </Text>
                          <AntDesign name="arrowright" size={20} style={{ marginLeft: '2%' }} />
                        </View>
                      </PrimaryGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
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
    // height: bottomSheetHeight,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  scrollContentContainer: {
    flexGrow: 1,
    // paddingBottom: "5%",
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
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: '4%',
    backgroundColor: Colors.coinScreenCardColor,
  },
  selectedOptionText: {
    color: 'blue',
  },
});

export default EditProfileDetailsBottomSheet;
