import {
  StyleSheet,
  Text,
  View,
  // TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
// import { useRoute } from '@react-navigation/native';
// import { useSelector } from 'react-redux';

const ScholarShipTestInstructionScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  // const route = useRoute();
  // const {
  //   topic,
  //   minCountDiagnostic,
  //   maxCountDiagnostic,
  //   subjectId,
  //   chapterId,
  //   unitId,
  //   resumeId,
  // } = route.params;
  // const coinCount = useSelector((state) => state.coinStore.coinContainer);

  // const handleStart = () => {
  //   navigation.replace("DiagnosTicsAssessment", {
  //     subjectId: subjectId,
  //     chapterId: chapterId,
  //     unitId: unitId,
  //     resumeId,
  //     chapterName: topic,
  //   });
  // };

  const handleStart = () => {
    navigation.navigate('Practice');
  };

  return (
    <View style={styles.container}>
      <View style={[Layout.paddingForFullScreen]}>
        {/* <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              Layout.display,
            ]}
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { display: 'flex' },
                ]}
              >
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
          </View> */}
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
                  { color: Colors.streakTextColor, marginLeft: '6%' },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <Image
          style={{
            width: '100%',
            height: 300,
            top: '3%',
          }}
          source={Images.practiceJourney.generalInstruction}
          resizeMode={'contain'}
        />

        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightSmall,
            {
              color: '#FFFFFF',
              marginTop: '5%',
              marginBottom: '1%',
              opacity: 1,
            },
          ]}
        >
          Ch 1: Electric Flux
        </Text>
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
                  Fonts.fontWeightTiny,
                  { color: Colors.streakTextColor },
                ]}
              >
                Estimated Time
              </Text>
              <Text
                style={[
                  // styles.fontSizeRegular,
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightSmall,
                  { color: '#FFFFFF', opacity: 1 },
                ]}
              >
                10-15 minutes per chapter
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
                  // styles.fontSizeRegular,
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightSmall,
                  { color: '#FFFFFF', opacity: 1 },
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
                  // styles.fontSizeRegular,
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightSmall,
                  { color: '#FFFFFF', opacity: 1 },
                ]}
              >
                Strength & weak areas
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[styles.footerContainer, Layout.paddingForFullScreen]}>
        <TouchableOpacity
          style={[
            styles.enrollBtn,
            Layout.alignItemsCenter,
            Layout.justifyContentCenter,
            { backgroundColor: Colors.buttonBackgroundColor },
            // { width: windowWidth - 32 },
          ]}
          onPress={handleStart}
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
    paddingBottom: '40%',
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
  },
});
