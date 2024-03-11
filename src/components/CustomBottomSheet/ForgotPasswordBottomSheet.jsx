import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import React, { useState } from 'react';
import { useTheme } from '../../hooks';
import { Formik } from 'formik';
import { Colors } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ForgotPasswordBottomSheet = ({ visible, closeModal }) => {
  const { Fonts, Images, Layout } = useTheme();
  const [isChecked, setIsChecked] = useState(true);

  const handleOutsideTap = () => {
    Keyboard.dismiss();
  };

  const handleToggle = () => {
    setIsChecked((prev) => !prev);
  };

  return (
    <View style={styles.container}>
      <Modal visible={visible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          // enabled={true}
          style={styles.modalContainer}
        >
          <TouchableWithoutFeedback onPress={handleOutsideTap}>
            <View
              style={[
                styles.bottomSheetContent,
                { backgroundColor: '#1C1827', padding: '4%' },
              ]}
            >
              {/* <TouchableOpacity
                onPress={closeModal}
                style={{ position: 'absolute', top: -35, left: '98%' }}
              >
                <Text style={[Fonts.fontSizeRegular, { color: Colors.white }]}>
                  X
                </Text>
              </TouchableOpacity> */}
              <View style={styles.center}>
                <TouchableOpacity
                  style={styles.slideIndicator}
                  onPress={closeModal}
                >
                  <Text
                    style={[Fonts.fontSizeRegular, { color: Colors.white }]}
                  >
                    -
                  </Text>
                </TouchableOpacity>
              </View>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, marginVertical: '5%' },
                ]}
              >
                Forgot password?
              </Text>
              <Text
                style={[Fonts.fontSizeExtraSmall, { color: Colors.shareText }]}
              >
                Please enter your email address to get the one time password
              </Text>
              <Formik
                initialValues={{
                  email: '',
                }}
              >
                {({ handleChange, handleSubmit, values, errors }) => {
                  return (
                    <View>
                      <View style={{ marginTop: '4%' }}>
                        <View style={styles.inputContainer}>
                          <TextInput
                            style={[
                              styles.inputField,
                              Layout.fullWidth,
                              Layout.justifyContentCenter,
                              Fonts.fontSizeExtraSmall,
                              {
                                color: Colors.shareText,
                                textAlign: 'left',
                                paddingLeft: '3%',
                                backgroundColor: '#22222F',
                                top: '.6%',
                              },
                            ]}
                            placeholder="Email"
                            placeholderTextColor={Colors.shareText}
                            onChangeText={handleChange('email')}
                            value={values.currentPassword}
                          />
                        </View>
                      </View>
                      <View>
                        <View
                          style={[
                            Layout.row,
                            Layout.alignItemsCenter,
                            { marginTop: '6%' },
                          ]}
                        >
                          <TouchableOpacity
                            onPress={handleToggle}
                            activeOpacity={0.8}
                          >
                            <View
                              style={[
                                styles.checkbox,
                                isChecked && styles.checkboxChecked,
                              ]}
                            >
                              {isChecked && (
                                <Ionicons
                                  name="checkmark-outline"
                                  size={18}
                                  color="black"
                                />
                              )}
                            </View>
                          </TouchableOpacity>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              { color: Colors.white, marginLeft: '4%' },
                            ]}
                          >
                            New Password request confirm
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        style={[
                          styles.buttonContainer,
                          {
                            height: 48,
                            borderRadius: 12,
                            backgroundColor: Colors.buttonBorderColor,
                            position: 'fixed',
                            marginVertical: '5%',
                          },
                        ]}
                      >
                        <TouchableOpacity
                          style={[
                            styles.submitButton,
                            Layout.justifyContentCenter,
                          ]}
                          onPress={() => {
                            handleSubmit();
                            closeModal();
                          }}
                        >
                          <View
                            style={[
                              Layout.display,
                              Layout.row,
                              Layout.itemsCenter,
                              {
                                justifyContent: 'center',
                                columnGap: 10,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                Fonts.fontSizeExtraSmall,
                                {
                                  color: Colors.homeScreenSmallBtnText,
                                  fontWeight: '700',
                                },
                              ]}
                            >
                              SAVE
                            </Text>
                            <AntDesign
                              name="arrowright"
                              size={20}
                              style={{ top: 1 }}
                            />
                          </View>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    </View>
                  );
                }}
              </Formik>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

export default ForgotPasswordBottomSheet;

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
  bottomSheetContent: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: '#8F8F94',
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
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  checkboxChecked: {
    backgroundColor: Colors.buttonBackgroundColor,
  },
});
