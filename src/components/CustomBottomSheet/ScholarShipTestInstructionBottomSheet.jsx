import { StyleSheet, Text, View, Modal, TouchableOpacity, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { getAssessmentsByAssessmentId } from '../../services/assessmentService';
import { getScholarShipTestInstructionDetails } from '../../services/studentService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage, notifyInfoMessage } from '../../utils/error-toast-API';
import { ScrollView } from 'react-native-gesture-handler';

import { Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ScholarShipTestInstructionBottomSheet = (props) => {
  const {
    setscholarShipTestInstructionBottomSheetVisible,
    scholarShipTestInstructionBottomSheetVisible,
    subjectId,
    scholarShipTestName,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [setIsLoading] = useState(false);
  const [setAssessmentInstruction] = useState([]);
  const [scholarShipInstructionsDetails, setScholarShipInstructionsDetails] = useState();
  // const dispatch = useDispatch();
  const isTablet = Dimensions.get('window').width >= 600;
  const handleSlideDown = () => {
    setscholarShipTestInstructionBottomSheetVisible(false);
  };

  useEffect(() => {
    getScholarShipDetails();
  }, []);

  const getScholarShipDetails = async () => {
    setIsLoading(true);
    let queryParams = {
      subjectId: subjectId,
      state: 'PUBLISHED',
    };
    const accessToken = await AsyncStorage.getItem('accessToken');
    getScholarShipTestInstructionDetails(accessToken, queryParams)
      .then((res) => {
        setAssessmentInstruction(res.data.assessment);
        getScholarShipInstructionsById(res?.data?.assessment?.id);
        setIsLoading(false);
      })
      .catch((error) => {
        if (error.code === 'invalid_grant') {
          useNavigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else if (error.response.data.message === 'Assessment not found') {
          notifyInfoMessage('No Scholarship Test Present For This Subject');
          useNavigation.goBack();
        }
        setIsLoading(false);
      });
  };

  const getScholarShipInstructionsById = async (id) => {
    let queryParams = {
      mode: 'INSTRUCTION',
    };
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getAssessmentsByAssessmentId(accessToken, queryParams, id)
      .then((res) => {
        setScholarShipInstructionsDetails(res.data);
        setIsLoading(false);
      })
      .catch((error) => {
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          useNavigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching instruction');
        }
      });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={scholarShipTestInstructionBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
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
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <ScrollView
              contentContainerStyle={styles.scrollViewContent}
              showsVerticalScrollIndicator={false}
            >
              <View>
                <Image
                  style={{
                    width: '100%',
                    height: 300,
                    top: '3%',
                  }}
                  source={Images.scholarShipTest.scholarshipInstruction}
                  resizeMode={'contain'}
                />
              </View>
              <View style={{ marginTop: '5%' }}>
                <Text
                  style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
                >
                  Scholarship Test of{' '}
                  <Text style={{ color: Colors.buttonBackgroundColor }}>{scholarShipTestName}</Text>
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  GENERAL INSTRUCTIONS
                </Text>
              </View>

              <View
                style={[
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    borderRadius: 14,
                    top: '1%',
                    height: 'auto',
                  },
                ]}
              >
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  Read the instruction carefully before attempting the questions.
                </Text>
                <View style={[Layout.rowHCenter, { marginTop: '2%' }]}>
                  <Image
                    style={{
                      width: 48,
                      height: 48,
                    }}
                    source={Images.scholarShipTest.estimitedTime}
                    resizeMode={'contain'}
                  />
                  <View style={{ left: '30%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Estimated Time
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {scholarShipInstructionsDetails?.totalTime} minutes
                    </Text>
                  </View>
                </View>

                <View style={[Layout.rowHCenter, { marginTop: '5%' }]}>
                  <Image
                    style={{
                      width: 48,
                      height: 48,
                    }}
                    source={Images.scholarShipTest.type}
                    resizeMode={'contain'}
                  />
                  <View style={{ left: '30%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Type
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      {scholarShipInstructionsDetails?.totalNoOfQuestions} Multiple Choice Questions
                    </Text>
                  </View>
                </View>

                <View style={[Layout.rowHCenter, { marginTop: '5%' }]}>
                  <Image
                    style={{
                      width: 48,
                      height: 48,
                      bottom: '4%',
                    }}
                    source={Images.scholarShipTest.description}
                    resizeMode={'contain'}
                  />
                  <View style={{ left: '20%' }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Description
                    </Text>
                    <View style={{ width: '90%', marginTop: '2%' }}>
                      <Text
                        style={[
                          Fonts.fontSizeRegular,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Practice your stronger and weaker areas
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ScholarShipTestInstructionBottomSheet;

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
    height: 450,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '4%',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: '10%',
  },
  enrollBtn: {
    width: '100%',
    height: 48,
    borderRadius: 10,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: Colors.screenBackgroundColor,
    // paddingBottom: 3,
  },
});
