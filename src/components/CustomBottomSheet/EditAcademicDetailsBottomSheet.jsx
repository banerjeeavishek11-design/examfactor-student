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
  Picker,
  KeyboardAvoidingView,
} from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Formik } from 'formik';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { editMyProfile } from '../../services/myProfileService';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import { Divider } from 'react-native-paper';

const EditProfileDetailsBottomSheet = (props) => {
  const {
    setEditAcademicDetailsBottomSheet,
    editAcademicDetailsBottomSheet,
    profile,
    getMyProfileDetails,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTargetYear, setSelectedTargetYear] = useState('');

  useEffect(() => {
    if (profile) {
      setFormValues({
        school: profile.academic?.school || '',
        coachingClass: profile?.academic?.coachingClass || '',
        targetYear: profile?.academic?.targetYear || '',
        currentGrade: profile.academic?.currentGrade || '',
      });
      setSelectedTargetYear(profile?.academic?.targetYear || '');
    }
  }, [profile]);

  const currentYear = new Date().getFullYear();
  const targetYearOptions = Array.from({ length: 3 }, (_, index) =>
    (currentYear + index).toString()
  );

  const handleSlideDown = () => {
    setEditAcademicDetailsBottomSheet(false);
    setShowDropdown(false);
  };

  const [formValues, setFormValues] = useState({
    school: '',
    coachingClass: '',
    targetYear: '',
    currentGrade: '',
  });

  const handleSubmit = async (values) => {
    // const updatedAcademic = {
    //   school: values.school,
    //   coachingClass: values.coachingClass,
    //   targetYear: selectedTargetYear,
    //   currentGrade: values.currentGrade,
    // };
    // const updatedProfile = { ...profile, academic: updatedAcademic };
    // const accessToken = await AsyncStorage.getItem("accessToken");
    // await editMyProfile(accessToken, updatedProfile)
    //   .then((res) => {
    //     console.log(res.data);
    //     getMyProfileDetails();
    //   })
    //   .catch((error) => {
    //     console.log("errorFromEditProfile", error);
    //   });
    // setEditAcademicDetailsBottomSheet(false);
  };

  const openDropDown = () => {
    setShowDropdown(true);
  };

  const handleInputPress = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={editAcademicDetailsBottomSheet}
        animationType="slide"
        transparent={true}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          enabled={true}
          style={styles.modalContainer}
        >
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
                Edit academic details
              </Text>
            </View>
            <ScrollView
              contentContainerStyle={styles.scrollContentContainer}
              showsVerticalScrollIndicator={false}
            >
              <Formik initialValues={formValues} onSubmit={handleSubmit}>
                {({ handleChange, handleSubmit, values }) => (
                  <View>
                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>School Name</Text>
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
                        placeholder="Enter your School Name"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('school')}
                        value={values.school}
                      />
                    </View>
                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Coaching class</Text>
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
                        placeholder="Coaching class"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('coachingClass')}
                        value={values.coachingClass}
                      />
                    </View>
                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Target year</Text>
                      <TouchableOpacity
                        onPress={handleInputPress}
                        style={[
                          styles.inputField,
                          Fonts.fontSizeExtraSmall,
                          Fonts.textCenter,
                          Layout.rowHCenter,
                          Layout.justifyContentBetween,
                        ]}
                      >
                        <TextInput
                          style={[
                            Layout.justifyContentCenter,
                            Fonts.fontWeightLarge,
                            Fonts.fontSizeTiny,
                            {
                              color: Colors.textGray,
                              alignItems: 'center',
                              paddingLeft: '3%',
                            },
                          ]}
                          // keyboardType="phone-pad"
                          editable={false}
                          placeholder="Target year"
                          placeholderTextColor="#94939B"
                          onChangeText={handleChange('targetYear')}
                          value={selectedTargetYear}
                          onFocus={() => openDropDown()}
                        />
                        <TouchableOpacity onPress={handleInputPress}>
                          <Image
                            style={{
                              width: 10,
                              height: 28,
                              marginRight: '6%',
                            }}
                            source={Images.profile.down}
                            resizeMode={'contain'}
                          />
                        </TouchableOpacity>
                      </TouchableOpacity>
                    </View>
                    {showDropdown && (
                      <View style={styles.dropdownContainer}>
                        {targetYearOptions.map((option, i) => (
                          <TouchableOpacity
                            key={option}
                            style={styles.dropdownOption}
                            onPress={() => {
                              setSelectedTargetYear(option);
                              setShowDropdown(false);
                            }}
                          >
                            <View style={styles.dropdownRow}>
                              <Text style={styles.dropdownOptionText}>
                                {option}
                              </Text>
                              {selectedTargetYear === option && (
                                <Image
                                  style={{
                                    width: 10,
                                    height: 30,
                                    marginRight: '6%',
                                    marginTop: 7,
                                  }}
                                  source={Images.profile.success}
                                  resizeMode={'contain'}
                                />
                              )}
                            </View>
                            {targetYearOptions.length - 1 != i && (
                              <Divider
                                style={{
                                  width: '100%',
                                  opacity: Opacity.opacity,
                                  borderColor: 'white',
                                }}
                              />
                            )}
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}

                    <View style={styles.inputContainer}>
                      <Text style={styles.label}>Current grade</Text>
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
                        placeholder="Current grade"
                        placeholderTextColor="#94939B"
                        onChangeText={handleChange('currentGrade')}
                        value={values.currentGrade}
                      />
                    </View>

                    {/* {showDropdown === true ? null : ( */}
                    <View
                      style={{
                        flex: 1,
                        justifyContent: 'flex-end',
                        top: 5,
                      }}
                    >
                      <TouchableOpacity onPress={handleSubmit}>
                        <PrimaryGradient
                          styleProp={[
                            styles.submitButton,
                            { height: 48, borderRadius: 12 },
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
                    {/* )} */}
                  </View>
                )}
              </Formik>
            </ScrollView>
          </View>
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
  bottomSheetContent: {
    // height:showDropdown === true ?  ,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  scrollContentContainer: {
    flexGrow: 2,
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

  dropdownContainer: {
    position: 'absolute',
    bottom: -5,
    left: 0,
    right: 0,
    backgroundColor: '#22222F',
    // borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    elevation: 2,
    zIndex: 1,
  },
  dropdownOption: {
    height: 50,
  },
  dropdownOptionText: {
    fontSize: 16,
    color: Colors.white,
    paddingHorizontal: 15,
    paddingTop: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 50,
  },
});

export default EditProfileDetailsBottomSheet;
