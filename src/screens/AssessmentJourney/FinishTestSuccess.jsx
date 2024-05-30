import {
  StyleSheet,
  Text,
  View,
  Image,
  useWindowDimensions,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Divider } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';

const FinishTestSuccess = () => {
  const { Images, Fonts, Layout } = useTheme();
  const { width } = useWindowDimensions();
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation();
  const { totalTime } = useRoute().params;
  const isTablet = Dimensions.get('window').width >= 600;

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  const getSubmittedData = useSelector(
    (state) => state.assessmentSubmitData.getAssessmentSubmitData
  );
  const studentClassWorkId = getSubmittedData?.id;

  const goToViewReportScreen = () => {
    if (getSubmittedData) {
      navigation.navigate('ReportScreen', { totalTime, studentClassWorkId });
    } else {
      notifyMessage('studentClassWorkId is not found');
    }
  };

  // const goToReportScreen = () => {
  //   if (totalTime && timeSpentForEachQuestion && !scholarShipTestName) {
  //     navigation.navigate('ReportScreen', {
  //       totalTime,
  //       timeSpentForEachQuestion,
  //     });
  //   } else {
  //     navigation.navigate('ScholarShipTestResult', {
  //       scholarShipTestName,
  //       assessmentIdFromScholarshipResult: getSubmittedData?.assessmentId,
  //     });
  //   }
  // };

  // const correctCount = getSubmittedData?.correctCount || 0;
  // const incorrectCount = getSubmittedData?.incorrectCount || 0;

  // const positiveValue = Math.max(correctCount - incorrectCount, 0);

  return (
    <View style={[Layout.container, { flex: 1 }]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <View style={[Layout.paddingForFullScreen, { flex: 1 }]}>
          <View style={[Layout.alignItemsCenter]}>
            <Image
              style={[{ width: 80, height: 80, marginTop: isTablet ? moderateScale(10) : '20%' }]}
              source={Images.assessment.finishTestTick}
              resizeMode={'contain'}
            />
          </View>
          <View style={[Layout.alignItemsCenter]}>
            <View
              style={[
                Layout.alignItemsCenter,
                { width: '60%', marginTop: isTablet ? moderateScale(10) : '5%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.white },
                ]}
              >
                Success
              </Text>

              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  Layout.textAlignCenter,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Your test has been submitted successfully!
              </Text>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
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
                Answered
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                {getSubmittedData?.answeredCount}
              </Text>
            </View>
            <Divider style={{ marginTop: '2%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: '2%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Correct
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                {getSubmittedData?.correctCount}
              </Text>
            </View>
            <Divider style={{ marginTop: '2%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: '2%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Incorrect
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                {getSubmittedData?.incorrectCount}
              </Text>
            </View>
          </View>
          {/* {positiveValue > 0 && correctCount > incorrectCount && (
            <View>
              <View style={{ alignItems: 'center' }}>
                <View style={[Layout.row, Layout.alignItemsCenter, { marginTop: '5%' }]}>
                  <Image
                    style={{ width: 20, height: 20, top: -1 }}
                    source={Images.header.coin}
                    resizeMode={'contain'}
                  />

                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.progresJourneyCardBorderColor,
                        marginLeft: '2%',
                      },
                    ]}
                  >
                    {positiveValue} coins earned
                  </Text>
                </View>
              </View>
              <View style={[Layout.alignItemsCenter]}>
                <View style={[Layout.alignItemsCenter, { width: '70%' }]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      Layout.textAlignCenter,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    For demonstrating more than 50% accuracy in your test submission.{' '}
                  </Text>
                </View>
              </View>
            </View>
          )} */}

          <View style={{ flex: 1, justifyContent: 'flex-end' }}>
            <View style={[Layout.rowVCenter, { justifyContent: 'space-between' }]}>
              <TouchableOpacity
                style={[
                  styles.previousAndNextBtn,
                  {
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    width: isTablet ? width / 2 - moderateScale(50) : width / 2 - 30,
                  },
                ]}
                onPress={
                  () => navigation.navigate('HomeTab')
                  // navigation.reset({
                  //   index: 0,
                  //   routes: [{ name: "HomeTab" }],
                  // })
                }
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.buttonTextColor, marginLeft: '6%' },
                  ]}
                >
                  Go to home
                </Text>
              </TouchableOpacity>
              <View style={{ width: 10 }}></View>
              <TouchableOpacity
                style={[
                  styles.previousAndNextBtn,
                  {
                    backgroundColor: Colors.buttonBackgroundColor,
                    width: isTablet ? width / 2 - moderateScale(50) : width / 2 - 30,
                  },
                ]}
                onPress={goToViewReportScreen}
              >
                {/* <PrimaryGradient styleProp={[styles.previousAndNextBtn]}> */}
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  View Report
                </Text>
                {/* </PrimaryGradient> */}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default FinishTestSuccess;

const styles = StyleSheet.create({
  previousAndNextBtn: {
    // flex: 1,
    height: 50,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
