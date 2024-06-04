/* eslint-disable prettier/prettier */
import { StyleSheet, Text, View, StatusBar, Image, Dimensions } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';
import { getAssessmentsByAssessmentIdB2b } from '../../services/assessmentService';
import { useRoute } from '@react-navigation/native';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';

const storage = new MMKV();
const windowWidth = Dimensions.get('window').width;

const Instructions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const route = useRoute();
  const navigation = useNavigation();
  const { assessmentId, assessmentName } = route.params;
  const [assessmentDetails, setassessmentDetails] = useState('');
  const [instructions, setinstructions] = useState('');
  const [studentAssessmentId, setstudentAssessmentId] = useState('');
  // const [instructions] = useState(
  //   ' <p>This assessment consists of 50 questions and 5 sections.Each of 4 section consists of total of questions reSpectively.Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.No negative markingAll questions are of different type.All answers will be autosaved. </p>'
  // );

  useEffect(() => {
    getAssessmentQuestionData().catch(notifyMessage);
  }, []);

  const getAssessmentQuestionData = async () => {
    // const accessToken = await AsyncStorage.getItem('accessToken');
    const accessToken = storage.getString('access_token');
    try {
      const apiParams = { assessmentId: assessmentId };
      const res = await getAssessmentsByAssessmentIdB2b(accessToken, apiParams);
      // console.log(res.data?.assessment.instructions);
      setinstructions(res.data?.assessment.instructions);
      setassessmentDetails(res?.data);
      setstudentAssessmentId(res.data.id);
    } catch (error) {
      if (error?.response?.status === 400) {
        notifyMessage('Assessment already submitted');
      }
    }
  };

  const goToAssessmentScreen = () => {
    navigation.replace('CountdownScreen', {
      assessmentDetails,
      assessmentId: studentAssessmentId,
      assessmentName: assessmentName,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: 'flex', flex: 1, alignItems: 'center' }]}>
        {/* {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
          </View>
        ) : ( */}
        <View
          style={[
            Layout.paddingForFullScreen,
            isTablet && {
              width: '80%',
              paddingTop: moderateScale(10),
            },
          ]}
        >
          <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              Layout.display,
              // {backgroundColor:'red'}
            ]}
          >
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

          <Text
            style={[
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              { color: Colors.white, marginTop: 25 },
            ]}
          >
            {/* 2.1 Science - Thermodynamics */}
            {assessmentName}
          </Text>

          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: isTablet ? moderateScale(10) : '5%',
                opacity: Opacity.opacity,
              },
            ]}
          >
            GENERAL INSTRUCTIONS
          </Text>
          <View
            style={[
              Layout.fullWidth,
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 12,
                maxHeight: '80%',
                height: 'auto',
                marginTop: isTablet ? moderateScale(5) : '3%',
              },
            ]}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: '10%' }}
            >
              <View style={{ marginLeft: isTablet ? moderateScale(4) : '2%' }}>
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>
                  Read the instruction carefully before attempting the questions
                </Text>
                {/* <HTMLView value={instructions} stylesheet={customStyles} /> */}
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '400',
                    color: 'white',
                    marginTop: '2%',
                    textAlign: 'left',
                  }}
                >
                  {instructions && instructions}
                </Text>
                <View
                  style={[
                    Layout.rowHCenter,
                    Layout.justifyContentBetween,
                    { width: isTablet ? '33%' : '96%', marginTop: '5%' },
                  ]}
                >
                  <View>
                    <View style={[Layout.rowHCenter, { gap: isTablet ? moderateScale(8) : 6 }]}>
                      <Image
                        source={Images.instructions.notAnswered}
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Not answered
                      </Text>
                    </View>
                    <View
                      style={[
                        Layout.rowHCenter,
                        {
                          gap: isTablet ? moderateScale(8) : 6,
                          top: isTablet ? moderateScale(8) : 5,
                        },
                      ]}
                    >
                      <Image
                        source={Images.instructions.notVisited}
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Not visited
                      </Text>
                    </View>
                    <View
                      style={[
                        Layout.rowHCenter,
                        {
                          gap: isTablet ? moderateScale(8) : 6,
                          top: isTablet ? moderateScale(15) : 10,
                        },
                      ]}
                    >
                      <Image
                        source={Images.instructions.current}
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Current
                      </Text>
                    </View>
                  </View>

                  <View>
                    <View style={[Layout.rowHCenter, { gap: isTablet ? moderateScale(8) : 6 }]}>
                      <Image
                        source={Images.instructions.attempted}
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Attempted
                      </Text>
                    </View>
                    <View
                      style={[
                        Layout.rowHCenter,
                        {
                          gap: isTablet ? moderateScale(8) : 6,
                          top: isTablet ? moderateScale(8) : 5,
                        },
                      ]}
                    >
                      <Image
                        source={Images.instructions.markedAndAnswered}
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Marked & answered
                      </Text>
                    </View>
                    <View
                      style={[
                        Layout.rowHCenter,
                        {
                          gap: isTablet ? moderateScale(8) : 6,
                          top: isTablet ? moderateScale(15) : 10,
                        },
                      ]}
                    >
                      <Image
                        source={Images.instructions.marked}
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                      />
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        Marked
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>

        {/* {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size='large'
              color={Colors.buttonBackgroundColor}
            />
          </View>
        ) : ( */}
        {isTablet ? (
          <View
            style={[
              styles.footerContainer,
              {
                borderTopWidth: 0.5,
                borderColor: 'white',
                alignItems: 'flex-end',
                paddingTop: 20,
              },
            ]}
          >
            {assessmentDetails && (
              <TouchableOpacity onPress={goToAssessmentScreen}>
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentCenter,
                    {
                      backgroundColor: Colors.buttonTextColor,
                      paddingVertical: moderateScale(8),
                      borderRadius: moderateScale(5),
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.homeScreenSmallBtnText },
                    ]}
                  >
                    START ASSESSMENT
                  </Text>
                  <Image
                    style={{
                      width: moderateScale(15),
                      height: moderateScale(15),
                      bottom: 1,
                      marginLeft: '7%',
                      tintColor: Colors.homeScreenSmallBtnText,
                    }}
                    source={Images.loginScreenImage.rightArrow}
                    resizeMode={'contain'}
                  />
                </View>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={[styles.footerContainer]}>
            {assessmentDetails && (
              <TouchableOpacity
                style={[
                  styles.enrollBtn,
                  Layout.alignItemsCenter,
                  Layout.justifyContentCenter,
                  { backgroundColor: Colors.buttonBackgroundColor },
                  { width: windowWidth - 32 },
                ]}
                onPress={goToAssessmentScreen}
              >
                {/* <PrimaryGradient styleProp={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter,]}> */}
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  START ASSESSMENT
                </Text>
                {/* </PrimaryGradient> */}
              </TouchableOpacity>
            )}
          </View>
        )}
        {/* )} */}
      </View>
    </View>
  );
};

export default Instructions;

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
  enrollBtn: {
    // width: '100%',
    height: 48,
    borderRadius: 10,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: '4%',
    paddingRight: '4%',
    paddingBottom: '3%',
    paddingTop: '3%',
    backgroundColor: Colors.screenBackgroundColor,
  },
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
  },
});
