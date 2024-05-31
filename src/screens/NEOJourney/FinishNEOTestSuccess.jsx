import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, Alert } from 'react-native';
import React, { useEffect } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { Progressbar, Concentrix } from '../../components';
import { Divider } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation, useRoute } from '@react-navigation/native';
import { summaryReport } from '../../services/practiceService';
import { notifyMessage } from '../../utils/error-toast-API';
import { moderateScale } from 'react-native-size-matters';

const FinishNEOTestSuccess = () => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const [completionPercentage, setcompletionPercentage] = useState(0);
  const [previousAchievableScore, setpreviousAchievableScore] = useState(0);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [subjectWiseSubTopicInfos, setsubjectWiseSubTopicInfos] = useState([]);
  const [diagnosticStrongAreaCount, setdiagnosticStrongAreaCount] = useState(0);
  const [diagnosticWeakAreaCount, setdiagnosticWeakAreaCount] = useState(0);
  const [chaptersStatusInfoData, setchaptersStatusInfoData] = useState([]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { sectionId, subjectId, chapterId, subjectName, gradeId } = route.params;
  const isTablet = Dimensions.get('window').width >= 600;

  useEffect(() => {
    summaryReport(subjectId, gradeId)
      .then((res) => {
        setchaptersStatusInfoData(res.data[0].chaptersStatusInfo);
        const resp = res.data.filter((dt) => dt.subjectCode === subjectId);
        const obj = resp[0] || {};

        const {
          completionPercentage,
          previousAchievableScore,
          subjectWiseSubTopicInfos,
          // chaptersStatusInfo,
          diagnosticStrongAreaCount,
          diagnosticWeakAreaCount,
        } = obj;
        setcompletionPercentage(completionPercentage);
        setpreviousAchievableScore(previousAchievableScore);
        setsubjectWiseSubTopicInfos(subjectWiseSubTopicInfos);
        // setchaptersStatusInfoData(chaptersStatusInfo);
        setdiagnosticStrongAreaCount(diagnosticStrongAreaCount);
        setdiagnosticWeakAreaCount(diagnosticWeakAreaCount);
      })
      .catch(notifyMessage);
  }, []);

  return (
    <View style={[Layout.container]}>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen]}>
          <View style={[Layout.alignItemsCenter, { marginTop: '5%' }]}>
            <Image
              style={{ width: 40, height: 40 }}
              source={Images.practiceJourney.practiceActive}
              resizeMode={'contain'}
            />
          </View>
          <Text
            style={[
              Fonts.fontSizeExtraRegular,
              Fonts.fontWeightLarge,
              Layout.textAlignCenter,
              { color: Colors.correctAnswerColor, marginTop: '2%' },
            ]}
          >
            Great Job!
          </Text>
          <View style={[Layout.justifyContentCenter, Layout.alignItemsCenter]}>
            <View style={{ width: '60%' }}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  Layout.textAlignCenter,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Your achievable score is increasing. Keep up the good work
              </Text>
            </View>
          </View>
          <View style={[styles.subjectAchiveScoreView, Layout.fullWidth, { height: 280 }]}>
            <Text
              style={[
                Fonts.fontSizeLarge,
                Fonts.fontSizeExtraSmall,
                { color: Colors.white, marginTop: isTablet ? moderateScale(15) : '5%' },
              ]}
            >
              {subjectName}
            </Text>
            <View style={{ marginTop: isTablet ? moderateScale(5) : '3%' }}>
              <Concentrix scorePercentage={Math.round(previousAchievableScore)} />
            </View>
            <Progressbar percentage={Math.round(completionPercentage)} />
          </View>

          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                marginTop: isTablet ? moderateScale(15) : '5%',
              },
            ]}
          >
            OVERALL INSIGHTS
          </Text>
          <View
            style={[
              Layout.fullWidth,
              isTablet ? Layout.paddingForFullScreenTab : Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: '2%',
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? moderateScale(5) : '4%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Weak Areas
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                {diagnosticWeakAreaCount}
              </Text>
            </View>
            <Divider style={{ marginTop: isTablet ? moderateScale(10) : '4%' }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: isTablet ? moderateScale(10) : '4%' },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Strong Areas
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                {diagnosticStrongAreaCount}
              </Text>
            </View>
          </View>
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              { color: Colors.progresJourneyCardBorderColor, marginTop: '2%' },
            ]}
          >
            Added to the “Chapter-wise” Journey!
          </Text>
          <View
            style={[
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
              { marginTop: isTablet ? moderateScale(10) : '10%' },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.previousAndNextBtn,
                Layout.alignItemsCenter,
                Layout.row,
                Layout.justifyContentCenter,
                { backgroundColor: Colors.CardBackgroundColor },
              ]}
              onPress={() => navigation.navigate('HomeTab')}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightRegular,
                  { marginLeft: '6%', color: Colors.buttonBackgroundColor },
                ]}
              >
                Go To Home
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.previousAndNextBtn,
                Layout.alignItemsCenter,
                Layout.row,
                Layout.justifyContentCenter,
                { backgroundColor: Colors.buttonBackgroundColor },
              ]}
              onPress={() => {
                if (chaptersStatusInfoData && subjectWiseSubTopicInfos && subjectId) {
                  navigation.navigate('YourCurrentProgress', {
                    chaptersStatusInfoData,
                    subjectWiseSubTopicInfos,
                    subjectId,
                  });
                } else {
                  notifyMessage('Notification', 'Your current progress data not found');
                }
              }}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightRegular,
                  { marginLeft: '6%', color: '#31313F' },
                ]}
              >
                Check Your Progress
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default FinishNEOTestSuccess;

const styles = StyleSheet.create({
  subjectAchiveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    marginTop: '3%',
    alignItems: 'center',
    paddingBottom: '4%',
  },
  previousAndNextBtn: {
    width: '49%',
    height: 48,
    borderRadius: 9,
    marginTop: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
