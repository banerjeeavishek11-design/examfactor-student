import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  // TouchableOpacity,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { getScholarShipTestInstructionDetails } from '../../services/studentService';
import {
  /* getAssessmentsByAssessmentIdAndProductId, */
  getAssessmentsByAssessmentId,
  getAssessmentsByAssessmentIdB2b,
} from '../../services/assessmentService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { notifyMessage, notifyInfoMessage } from '../../utils/error-toast-API';

import WebEngage from 'react-native-webengage';
import { useDispatch } from 'react-redux';
import { setSubjectName } from '../../store/scholarshipSubject';

var webengage = new WebEngage();

const ScholarShipTestInstructionScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { subjectId, subjectName } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);
  const [scholarShipInstructionsDetails, setScholarShipInstructionsDetails] = useState();
  const dispatch = useDispatch();

  useEffect(() => {
    getScholarShipDetails().catch(notifyInfoMessage);
  }, []);

  const getScholarShipDetails = async () => {
    setIsLoading(true);
    let queryParams = {
      subjectId: subjectId,
      state: 'PUBLISHED',
    };
    const accessToken = await AsyncStorage.getItem('accessToken');
    getScholarShipTestInstructionDetails(accessToken, queryParams)
      .then(async (res) => {
        console.log('res From ScholarShip', res.data.assessment);
        setAssessmentInstruction(res.data.assessment);
        await getScholarShipInstructionsById(res?.data?.assessment?.id);
        setIsLoading(false);
      })
      .catch(async (error) => {
        console.log('error From Scholarship Instruction', error.response.data.message);
        if (error.code === 'invalid_grant') {
          console.log('assessmentsErr', error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else if (error.response.data.message === 'Assessment not found') {
          notifyInfoMessage('No Scholarship Test Present For This Subject');
          navigation.goBack();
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
      .catch(async (error) => {
        console.log('assessmentInstruction', error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          await AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while fetching instruction');
        }
      });
  };

  const goToAssessmentScreen = async (assessmentIdAndProductId) => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    const { assessmentId, productId } = assessmentIdAndProductId;
    try {
      const apiParams = productId
        ? assessmentIdAndProductId
        : { assessmentId: '1231950091320918016' };
      const res = await getAssessmentsByAssessmentIdB2b(accessToken, apiParams);
      navigation.replace('CountdownScreen', {
        assessmentDetails: res?.data,
        assessmentId,
        productId,
        scholarShipTestName: assessmentInstruction?.assessmentName,
        getIdFromInstruction: res?.data?.id,
        scholarShipTestSubjectId: subjectId,
      });
    } catch (error) {
      console.log('error From Scholarship Test', error);
      if (error.code === 'invalid_grant') {
        console.log('assessmentsErr', error, error.code);
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        await AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage(error.response.data.message);
      }
      console.log('errorFromFetchTestDetails', error);
    }
  };

  const handleStart = async () => {
    dispatch(setSubjectName(subjectName));
    webengage.track('Scholarship_Test_Started', {
      Scholarship_Test_Initiated: new Date(),
      Scholarship_Subject_Chosen: subjectName,
      Goal_Name: assessmentInstruction?.examId,
    });
    await goToAssessmentScreen({
      assessmentId: assessmentInstruction?.id,
      productId: '',
    });
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View style={[Layout.paddingForFullScreen]}>
          <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                <Image
                  style={{
                    width: 7,
                    height: 11,
                    top: -1,
                    tintColor: Colors.streakTextColor,
                  }}
                  source={Images.header.backArrow}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '7%' },
                  ]}
                >
                  Back
                </Text>
              </View>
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
                style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white }]}
              >
                Scholarship Test of{' '}
                <Text style={{ color: Colors.buttonBackgroundColor }}>{subjectName}</Text>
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
                    style={[Fonts.fontSizeRegular, Fonts.fontWeightSmall, { color: Colors.white }]}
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
                    style={[Fonts.fontSizeRegular, Fonts.fontWeightSmall, { color: Colors.white }]}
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
      )}
      {isLoading ? null : (
        <View style={[styles.footerContainer, Layout.paddingForFullScreen]}>
          <TouchableOpacity
            style={[
              styles.enrollBtn,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
              { backgroundColor: Colors.buttonBackgroundColor },
              // { width: windowWidth - 32 },
            ]}
            onPress={() => {
              handleStart().catch(notifyMessage);
            }}
          >
            {isLoading ? (
              <ActivityIndicator size="large" color={Colors.black} />
            ) : (
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText },
                ]}
              >
                START TEST
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default ScholarShipTestInstructionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: '30%',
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
