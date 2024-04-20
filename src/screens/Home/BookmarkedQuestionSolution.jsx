import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useTheme } from '../../hooks';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ContentParser } from '../../components';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Divider } from 'react-native-paper';

const BookmarkedQuestionSolution = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { questions } = route.params;

  // const mmlOptions = {
  //   styles: {
  //     '#formula': {
  //       color: 'white',
  //       fontFamily: 'Poppins-SemiBold',
  //       fontSize: 24,
  //       textAlign: 'center',
  //     },
  //   },
  //   jax: ['input/MathML'],
  // };
  // const mathjaxStyles = {
  //   mathjaxContainer: {
  //     backgroundColor: 'transparent',
  //     fontFamily: 'Poppins-SemiBold',
  //   },
  // };

  useEffect(() => {
    if (questions) {
      // console.log('questions in solution', questions);
    }
  }, [questions]);

  // const renderOption = (optionContent) => {
  //   const content = optionContent?.map((val) => {
  //     if (val?.contentType === 'IMAGE') {
  //       return (
  //         <Image
  //           key={val.data}
  //           source={{
  //             uri: val.data,
  //           }}
  //           style={{
  //             width: '90%',
  //             height: 250,
  //             borderRadius: 12,
  //             backgroundColor: 'white',
  //             marginVertical: 10,
  //             resizeMode: 'contain',
  //           }}
  //         />
  //       );
  //     } else if (val?.contentType === 'TEXT') {
  //       return (
  //         <MathJax
  //           key={val.data}
  //           mathJaxOptions={mmlOptions}
  //           html={`<div>${val.data}</div>`}
  //           style={[mathjaxStyles.mathjaxContainer]}
  //         />
  //       );
  //     } else return null;
  //   });

  //   return content;
  // };

  const answer = [
    { id: 'A', answer: '0.5m/s', correct: false },
    { id: 'B', answer: '5m/s', correct: true },
    { id: 'C', answer: '50m/s', correct: false },
    { id: 'D', answer: '100m/s', correct: false },
  ];

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen]}>

        <View
          style={[
            Layout.display,
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { marginBottom: '2%' }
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
                  { color: '#96A7AF', marginLeft: '11%' },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView
          // contentContainerStyle={[Layout.paddingForFullScreen]}
          overScrollMode="never"
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: '25%' }}
        >
          <View style={{ width: 94, height: 21 }}>
            <Text
              style={[
                Fonts.poppins,
                { fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: '4%' },
              ]}
            >
              Question 1/18
            </Text>
          </View>
          {questions && (
            <View pointerEvents="none">
              <ContentParser
              //  content={questions.questionContents}
              />
            </View>
          )}
          <View style={{ marginTop: 15 }}>
            {questions &&
              answer.map((item, index) => {
                const id = item.id;
                return (
                  <View key={id}>
                    <View>
                      <View
                        style={[
                          styles.SectionStyle,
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
                                marginRight: 10,
                              },
                            ]}
                          >
                            {index === 0 ? 'A' : index === 1 ? 'B' : index === 2 ? 'C' : 'D'}
                          </Text>
                          <Text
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
                            {item?.answer}
                          </Text>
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
            INSIGHTS
          </Text>

          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: '5%',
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
                {/* {questions?.difficultyLevel} */}
                Easy
              </Text>
            </View>
            <Divider style={{ marginTop: '4%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: '4%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Total user attempts
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                45
              </Text>
            </View>
            <Divider style={{ marginTop: '4%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: '4%' },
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
                67%
              </Text>
            </View>
            <Divider style={{ marginTop: '4%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: '4%' },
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
                1 min 10 secs
              </Text>
            </View>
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
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: '3%',
              },
            ]}
            pointerEvents="none"
          >
            <ContentParser content={questions.solution} />
          </View>
        </ScrollView>

        <View style={{ alignSelf: 'center', width: '100%', backgroundColor: 'red', }}>
          <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              // Layout.paddingForFullScreen,
              { width: '100%', position: 'absolute', bottom:22 },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.previousAndNextBtn,
                Layout.alignItemsCenter,
                Layout.row,
                Layout.justifyContentCenter,
                {
                  backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  opacity: 0.5
                }
                // {
                //   backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                //   opacity: currentQuestionIndexFromSolution === 0 ? 0.5 : 1,
                // },
              ]}
            // disabled={currentQuestionIndexFromSolution === 0}
            // onPress={handlePrev}
            >
              <AntDesign name="arrowleft" color={'#27D4FA'} size={20} style={{ opacity: 0.5 }} />
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightRegular,
                  { opacity: 0.5, color: Colors.buttonTextColor, marginLeft: '6%' },
                ]}
              >
                Previous
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.previousAndNextBtn,
                Layout.alignItemsCenter,
                Layout.row,
                Layout.justifyContentCenter,
                {
                  backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  opacity: 1
                }
                // {
                //   backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                //   opacity:
                //     currentQuestionIndexFromSolution >=
                //       viewReportDetails?.sections[sectionIndex].questions.length - 1
                //       ? 0.5
                //       : 1,
                // },
              ]}
            // disabled={
            //   currentQuestionIndexFromSolution >=
            //   viewReportDetails?.sections[sectionIndex].questions.length - 1
            // }
            // onPress={handleNext}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightRegular,
                  { color: Colors.buttonTextColor },
                ]}
              >
                Next
              </Text>
              <AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginLeft: '6%' }} />
            </TouchableOpacity>
          </View>
        </View>

      </View>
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
  previousAndNextBtn: {
    minWidth: '49%',
    height: 50,
    borderRadius: 9,
    marginTop: '5%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
