import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ContentParser, MathJax } from '../../components';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Divider } from 'react-native-paper';
import { moderateScale } from 'react-native-size-matters';

const BookmarkedQuestionSolution = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const isTablet = Dimensions.get('window').width >= 600;

  const { questions } = route.params;
  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 24,
        textAlign: 'center',
      },
    },
    jax: ['input/MathML'],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: 'transparent',
      fontFamily: 'Poppins-SemiBold',
    },
  };

  const renderOption = (optionContent) => {
    const content = optionContent?.map((val) => {
      if (val?.contentType === 'IMAGE') {
        return (
          <Image
            key={val.data}
            source={{
              uri: val.data,
            }}
            style={{
              width: '90%',
              height: 250,
              borderRadius: 12,
              backgroundColor: 'white',
              marginVertical: 10,
              resizeMode: 'contain',
            }}
          />
        );
      } else if (val?.contentType === 'TEXT') {
        return (
          <MathJax
            key={val.data}
            mathJaxOptions={mmlOptions}
            html={`<div>${val.data}</div>`}
            style={[mathjaxStyles.mathjaxContainer]}
          />
        );
      } else return null;
    });

    return content;
  };

  return (
    <View style={[Layout.container]}>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen]}>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
            ]}
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                <Image
                  style={{
                    width: 7,
                    height: 11,
                    tintColor: Colors.streakTextColor,
                    top: -1,
                  }}
                  source={Images.header.backArrow}
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '5%' },
                  ]}
                >
                  Solutions
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {questions && (
            <View pointerEvents="none">
              <ContentParser content={questions.questionContents} />
            </View>
          )}
          <View style={{ marginTop: 15 }}>
            {questions &&
              questions.answerChoices.map((item, index) => {
                const id = item.id;
                return (
                  <View key={id}>
                    <View>
                      <View
                        style={[
                          isTablet
                            ? [styles.SectionStyleTab, { width: moderateScale(320) }]
                            : styles.SectionStyle,
                          {
                            borderColor: item.correct ? '#3DD598' : Colors.white,
                          },
                        ]}
                      >
                        <View style={[Layout.rowHCenter]}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.white,
                                marginLeft: '5%',
                                marginRight: 3,
                              },
                            ]}
                          >
                            {index === 0 ? 'A' : index === 1 ? 'B' : index === 2 ? 'C' : 'D'}
                          </Text>
                          <View
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                flex: 1,
                                justifyContent: 'center',
                              },
                            ]}
                          >
                            {renderOption(item.answerChoiceContents)}
                          </View>
                          <View
                            style={{
                              marginRight: '5%',
                            }}
                          >
                            {item.correct ? (
                              <View
                                style={{
                                  borderColor: '#3DD598',
                                  borderWidth: 2,
                                  borderRadius: 100,
                                  width: 18,
                                  height: 18,
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}
                              >
                                <FontAwesome name="check" size={12} color="#3DD598" />
                              </View>
                            ) : null}
                          </View>
                        </View>
                      </View>
                    </View>
                    {item.correct ? (
                      <Text style={{ color: '#3DD598', marginBottom: 7 }}>
                        This is The correct Answer
                      </Text>
                    ) : null}
                  </View>
                );
              })}
          </View>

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
            SOLUTION
          </Text>

          <View
            style={[
              Layout.fullWidth,
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: isTablet ? moderateScale(10) : '3%',
              },
            ]}
            pointerEvents="none"
          >
            <ContentParser content={questions.solution} />
          </View>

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
            INSIGHTS
          </Text>

          <View
            style={[
              Layout.fullWidth,
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: isTablet ? moderateScale(10) : '5%',
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Difficulty Level
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                {questions?.difficultyLevel}
              </Text>
            </View>
            <Divider style={{ marginTop: isTablet ? '2%' : '4%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? '2%' : '4%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                User attempted
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                {questions?.totalAttemptCount}
              </Text>
            </View>
            <Divider style={{ marginTop: isTablet ? '2%' : '4%' }} />

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? '2%' : '4%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Got it right
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                {questions?.correctCount}
              </Text>
            </View>
            <Divider style={{ marginTop: isTablet ? '2%' : '4%' }} />

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? '2%' : '4%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Time spent
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                secs
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default BookmarkedQuestionSolution;

const styles = StyleSheet.create({
  SectionStyle: {
    borderWidth: 1,
    minHeight: 57,
    maxHeight: 'auto',
    flex: 1,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    justifyContent: 'center',
  },
  SectionStyleTab: {
    borderWidth: 1,
    minHeight: 57,
    maxHeight: 'auto',
    flex: 1,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
