import {
  StyleSheet,
  Text,
  View,
  // TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  ScrollView,
} from 'react-native';
import React from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { moderateScale } from 'react-native-size-matters';
// import { useSelector } from 'react-redux';

const ScholarShipTestInstructionScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const isTablet = Dimensions.get('window').width >= 600;
  const windowWidth = Dimensions.get('window').width;
  const {
    topic,
    minCountDiagnostic,
    maxCountDiagnostic,
    subjectId,
    subjectName,
    gradeId,
    sectionId,
    chapterId,
    unitId,
    resumeId,
  } = route.params;

  const parts = chapterId.split('-');
  const lastElement = parts[parts.length - 1];

  const handleStart = () => {
    navigation.replace('DiagnosTicsAssessment', {
      subjectId: subjectId,
      subjectName: subjectName,
      gradeId: gradeId,
      sectionId: sectionId,
      chapterId: chapterId,
      unitId: unitId,
      resumeId,
      chapterName: topic,
    });
  };

  // const handleStart = () => {
  //   navigation.navigate('Practice');
  // };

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
          {isTablet === false ? (
            <View>
              <Image
                style={{ width: '100%', height: 210, marginTop: '3%' }}
                source={Images.practiceJourney.generalInstruction}
                resizeMode={'contain'}
              />

              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  {
                    color: Colors.white,
                    marginTop: '5%',
                    opacity: Opacity.opacity,
                  },
                ]}
              >
                GENERAL INSTRUCTIONS
              </Text>
              <ScrollView>
                {/* <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  padding: 20,
                  paddingTop: 10,
                  borderRadius: 16,
                  marginTop: 10,
                },
              ]}
            >
              <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>
                Read the instruction carefully before attempting the questions
              </Text>
              
              <View style={{ marginLeft: "2%" }}>
                {data.map((ele, index) => (
                  <View key={index}>
                    <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginRight: '2%' },
                        ]}
                      >
                        {index + 1}.
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {ele.text}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>

            </View> */}
                <View style={{ flexDirection: 'row' }}>
                  <View
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      Layout.autoHeight,
                      {
                        height: 'auto',
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 14,
                        flexDirection: 'column',
                        paddingBottom: 20,
                      },
                    ]}
                  >
                    <View style={[{ display: 'flex', marginTop: 10 }, Layout.col]}>
                      <Text
                        style={[
                          styles.stepperText,
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.streakTextColor },
                        ]}
                      >
                        Estimated Time
                      </Text>
                      <Text
                        style={[
                          styles.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          { color: '#FFFFFF' },
                        ]}
                      >
                        {minCountDiagnostic}-{maxCountDiagnostic} minutes per chapter
                      </Text>
                    </View>

                    <View style={[{ display: 'flex', marginTop: 20 }, Layout.col]}>
                      <Text
                        style={[
                          styles.stepperText,
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.streakTextColor },
                        ]}
                      >
                        Type
                      </Text>
                      <Text
                        style={[
                          styles.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          { color: '#FFFFFF' },
                        ]}
                      >
                        Multiple Choice Questions
                      </Text>
                    </View>

                    <View style={[{ display: 'flex', marginTop: 20 }, Layout.col]}>
                      <Text
                        style={[
                          styles.stepperText,
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.streakTextColor },
                        ]}
                      >
                        Outcomes
                      </Text>
                      <Text
                        style={[
                          styles.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          { color: '#FFFFFF' },
                        ]}
                      >
                        Strength & weak areas
                      </Text>
                    </View>
                  </View>
                </View>
              </ScrollView>
            </View>
          ) : (
            <View
              style={{
                justifyContent: 'space-between',
                flexDirection: 'row',
                marginTop: '10%',
                padding: '2%',
              }}
            >
              <Image
                style={{
                  width: '45%',
                  height: 250,
                  marginTop: '3%',
                }}
                source={Images.practiceJourney.generalInstruction}
                resizeMode={'contain'}
              />

              <View style={{ width: isTablet && '50%' }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    {
                      color: Colors.white,
                      marginTop: '5%',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  GENERAL INSTRUCTIONS
                </Text>
                <ScrollView>
                  <View style={{ flexDirection: 'row' }}>
                    <View
                      style={[
                        Layout.fullWidth,
                        Layout.paddingForCard,
                        Layout.autoHeight,
                        {
                          height: 'auto',
                          backgroundColor: Colors.CardBackgroundColor,
                          borderRadius: 14,
                          flexDirection: 'column',
                          paddingBottom: 20,
                        },
                      ]}
                    >
                      <View style={[{ display: 'flex', marginTop: 10 }, Layout.col]}>
                        <Text
                          style={[
                            styles.stepperText,
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          Estimated Time
                        </Text>
                        <Text
                          style={[
                            styles.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            { color: '#FFFFFF' },
                          ]}
                        >
                          {minCountDiagnostic}-{maxCountDiagnostic} minutes per chapter
                        </Text>
                      </View>

                      <View style={[{ display: 'flex', marginTop: 20 }, Layout.col]}>
                        <Text
                          style={[
                            styles.stepperText,
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          Type
                        </Text>
                        <Text
                          style={[
                            styles.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            { color: '#FFFFFF' },
                          ]}
                        >
                          Multiple Choice Questions
                        </Text>
                      </View>

                      <View style={[{ display: 'flex', marginTop: 20 }, Layout.col]}>
                        <Text
                          style={[
                            styles.stepperText,
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          Outcomes
                        </Text>
                        <Text
                          style={[
                            styles.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            { color: '#FFFFFF' },
                          ]}
                        >
                          Strength & weak areas
                        </Text>
                      </View>
                    </View>
                  </View>
                </ScrollView>
              </View>
            </View>
          )}
        </View>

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
            <TouchableOpacity onPress={handleStart}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentCenter,
                  {
                    backgroundColor: Colors.buttonTextColor,
                    paddingVertical: moderateScale(10),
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
                  Start Practice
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
              onPress={handleStart}
              style={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
                {
                  backgroundColor: Colors.buttonBackgroundColor,
                  width: windowWidth - 32,
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText },
                ]}
              >
                Start Practice
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default ScholarShipTestInstructionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  enrollBtn: {
    // width: '100%',
    height: 'auto',
    borderRadius: 10,
    padding: '4%',
  },
  footerContainerTab: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: '2%',
    paddingRight: '2%',
    paddingBottom: '3%',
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
  },
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
  },
});
