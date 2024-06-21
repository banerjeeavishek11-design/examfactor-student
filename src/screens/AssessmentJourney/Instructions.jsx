/* eslint-disable prettier/prettier */
import { StyleSheet, Text, View, StatusBar, Image, Dimensions } from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import {
  getAssessmentsByAssessmentId,
  getAssessmentsByAssessmentIdB2b,
} from '../../services/assessmentService';
import { useRoute } from '@react-navigation/native';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';
// import HTMLView from 'react-native-htmlview';

const windowWidth = Dimensions.get('window').width;
// const customStyles = {
//   p: {
//     // Add your custom styles for the span tag here
//     fontSize: 12,
//     fontWeight: '400',
//     color: 'white',
//     marginTop: '2%',
//     textAlign: 'left',
//     // marginTop: 0,
//   },
//   li: {
//     color: 'white',
//   },
//   ul: {
//     color: 'white',
//   },
//   ol: {
//     color: 'white',
//   },
//   'img[src="https://lh4.googleusercontent.com/OqmT1i0fdOvt0sBMdhW3N6FpI_FRY-4RZSaEycgInNgw-ASoArpxpdHdStkXmHFFOuyEBCJyqd6JqVMaBpmDFO7-CHxvCO24o43HLV8mEH0kujUDnJu4X06MLK056WgWtunCJmPM9EAuPPtNmiTXMKY"]':
//     {
//       maxWidth: 20, // Customize the maximum width
//       height: 20,
//     },
// };

const Instructions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const route = useRoute();
  const navigation = useNavigation();
  const { assessmentId, assessmentName } = route.params;
  const [instructions, setinstructions] = useState('');

  useEffect(() => {
    getAssessmentInstructionById().catch(notifyMessage);
  }, [assessmentId]);

  const getAssessmentInstructionById = async () => {
    let queryParams = {
      mode: 'INSTRUCTION',
    };
    await getAssessmentsByAssessmentId(queryParams, assessmentId)
      .then((res) => {
        setinstructions(res.data.instructions);
      })
      .catch((error) => {
        console.log('assessmentInstruction', error);
        if (error?.response?.status === 400) {
          notifyMessage('Assessment already submitted');
        }
      });
  };

  const goToAssessmentScreen = async () => {
    try {
      const apiParams = { assessmentId: assessmentId };
      const res = await getAssessmentsByAssessmentIdB2b(apiParams);
      navigation.replace('CountdownScreen', {
        assessmentDetails: res?.data,
        assessmentId: res.data.id,
        assessmentName: assessmentName,
      });
    } catch (error) {
      if (error?.response?.status === 400) {
        notifyMessage('Assessment already submitted');
      }
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: 'flex', flex: 1, alignItems: 'center' }]}>
        <View
          style={[
            Layout.paddingForFullScreen,
            isTablet && {
              width: '80%',
              paddingTop: moderateScale(10),
            },
          ]}
        >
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

          <Text
            style={[
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              { color: Colors.white, marginTop: 25 },
            ]}
          >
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
                  {instructions}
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
            <TouchableOpacity
              onPress={() => {
                goToAssessmentScreen().catch(notifyMessage);
              }}
            >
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
          </View>
        ) : (
          <View style={[styles.footerContainer]}>
            <TouchableOpacity
              style={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
                { backgroundColor: Colors.buttonBackgroundColor },
                { width: windowWidth - 32 },
              ]}
              onPress={() => {
                goToAssessmentScreen().catch(notifyMessage);
              }}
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
