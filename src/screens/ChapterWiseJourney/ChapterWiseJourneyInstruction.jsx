/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet, Text, View, StatusBar, Image, Dimensions } from 'react-native';
import React from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { useNavigation, useRoute } from '@react-navigation/native';

const windowWidth = Dimensions.get('window').width;

const ChapterWiseJourneyInstruction = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const {
    categoryId,
    subjectId,
    unitId,
    chapterId,
    gradeId,
    practiceId,
    selectedTopics,
    practiceProgress,
    btnText,
    duration,
    practiceState,
  } = useRoute().params;

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: 'flex', flex: 1 }]}>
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
          {isTablet === false ? (
            <View>
              <Image
                style={{ width: '100%', height: 210, marginTop: '3%' }}
                source={Images.chapterWiseJourney.instructions}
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
                        {duration} minutes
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
                        Description
                      </Text>
                      <Text
                        style={[
                          styles.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          { color: '#FFFFFF' },
                        ]}
                      >
                        Practice your stronger and{' '}
                      </Text>
                      <Text
                        style={[
                          styles.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          Fonts.fontSizeRegular,
                          { color: '#FFFFFF' },
                        ]}
                      >
                        weaker areas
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
              }}
            >
              <Image
                style={{
                  width: '45%',
                  height: 250,
                  marginTop: '3%',
                }}
                source={Images.chapterWiseJourney.instructions}
                resizeMode={'contain'}
              />

              <View style={{ width: isTablet && '50%' }}>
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
                          {duration} minutes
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
                          Description
                        </Text>
                        <Text
                          style={[
                            styles.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            { color: '#FFFFFF' },
                          ]}
                        >
                          Practice your stronger and{' '}
                        </Text>
                        <Text
                          style={[
                            styles.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            Fonts.fontSizeRegular,
                            { color: '#FFFFFF' },
                          ]}
                        >
                          weaker areas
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
                borderTopWidth: 1,
                borderColor: 'white',
                alignItems: 'flex-end',
                paddingTop: 20,
              },
            ]}
          >
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Practice', {
                  subjectId,
                  unitId,
                  chapterId,
                  gradeId,
                  practiceId,
                  selectedTopics,
                  categoryId,
                  practiceState,
                })
              }
              style={[
                styles.enrollBtn,
                Layout.alignItemsEnd,
                Layout.justifyContentCenter,
                {
                  backgroundColor: Colors.buttonBackgroundColor,
                  width: '25%',
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText, margin: 10 },
                ]}
              >
                {btnText}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[styles.footerContainer]}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Practice', {
                  subjectId,
                  unitId,
                  chapterId,
                  gradeId,
                  practiceId,
                  selectedTopics,
                  categoryId,
                  practiceState,
                })
              }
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
                {btnText}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default ChapterWiseJourneyInstruction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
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
  },
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
  },
});
