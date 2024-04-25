import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { Progressbar, Concentrix } from '../../components';
import { Divider } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation, useRoute } from '@react-navigation/native';
// import { notifyMessage } from '../../utils/error-toast-API';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { summaryReport } from '../../services/practiceService';
// import { MMKV } from 'react-native-mmkv';

// const storage = new MMKV();

const ChapterWiseFinish = () => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const { subjectId } = useRoute().params;
  const [scoreStats] = useState({
    subjectName: '',
    achievableScore: 0,
    completionPercentage: 0,
  });
  const [weak] = useState(0);
  const [strong] = useState(0);
  const [imageText] = useState({
    image: Images.practiceJourney.practiceYellow,
    title: 'Keep working!',
    subText: 'You need to answer more questions to know your updated score',
    color: Colors.mocksSubTitleColor,
  });
  const [loading] = useState(false);
  console.log(scoreStats, weak, strong, subjectId);

  useEffect(() => {
    // summaryReportGenerate().catch(notifyMessage);
  }, []);

  // const summaryReportGenerate = async () => {
  //   setLoading(true);
  //   // const accessToken = await AsyncStorage.getItem('accessToken');
  //   const accessToken = storage.getString('access_token');
  //   try {
  //     const res = await summaryReport(accessToken);

  //     console.log('practice summary ', res.data);
  //     const subjectSummary = res.data.find((val) => val.subjectCode === subjectId);
  //     if (subjectSummary) {
  //       setSummaryImage(subjectSummary);
  //       setWeakStrong(subjectSummary.subjectWiseSubTopicInfos);
  //       setScoreStats({
  //         subjectName: subjectSummary.subject,
  //         achievableScore: subjectSummary.achievableScore,
  //         completionPercentage: subjectSummary.completionPercentage,
  //       });
  //       setLoading(false);
  //     }
  //   } catch (error) {
  //     console.log('practice summary', error);
  //     if (error?.response?.status === 401 || error.code === 'invalid_grant') {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'Login' }],
  //       });
  //       await AsyncStorage.removeItem('accessToken');
  //       setLoading(false);
  //       notifyMessage('Login required');
  //     } else {
  //       notifyMessage(error.response.data.message);
  //       navigation.goBack();
  //     }
  //   }
  // };

  // const setSummaryImage = (summaryReport) => {
  //   if (summaryReport.achievableScore >= summaryReport.previousAchievableScore) {
  //     setImageText({
  //       image: Images.practiceJourney.practiceGreen,
  //       title: 'Well done!',
  //       subText: 'You have improved your score. Keep up the good work!',
  //       color: Colors.correctAnswerColor,
  //     });
  //   }
  // };

  // const setWeakStrong = (topicsInfo) => {
  //   let w = 0;
  //   let s = 0;
  //   topicsInfo.forEach((val) => {
  //     if (val.completed) {
  //       if (val.practicePassed) s++;
  //       else w++;
  //     }
  //   });
  //   setWeak(w);
  //   setStrong(s);
  // };

  const handleSubjectInsight = () => {
    // navigation.navigate('SubjectInsights', { subjectId });
  };

  return (
    <View style={[Layout.container]}>
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
        </View>
      ) : (
        <>
          <ScrollView>
            <View style={[Layout.paddingForFullScreen]}>
              <View style={[Layout.alignItemsCenter, { marginTop: '5%' }]}>
                <Image
                  style={{ width: 40, height: 40 }}
                  source={imageText.image}
                  resizeMode={'contain'}
                />
              </View>
              <Text
                style={[
                  Fonts.fontSizeExtraRegular,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: imageText.color, marginTop: '2%' },
                ]}
              >
                {/* {imageText.title} */}
                Image Title
              </Text>
              <View
                style={[
                  Layout.justifyContentCenter,
                  Layout.alignItemsCenter,
                  {
                    marginBottom: 15,
                  },
                ]}
              >
                <View style={{ width: '60%' }}>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      Layout.textAlignCenter,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    {/* {imageText.subText} */}
                    Subtext
                  </Text>
                </View>
              </View>
              <View style={[styles.subjectAchiveScoreView, Layout.fullWidth, { height: 280 }]}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontSizeExtraSmall,
                    { color: Colors.white, marginTop: '5%' },
                  ]}
                >
                  {/* {scoreStats.subjectName} */}
                  Subject
                </Text>
                <View style={{ marginTop: '3%' }}>
                  <Concentrix scorePercentage={22} />
                </View>
                <Progressbar percentage={25} />
              </View>

              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  {
                    color: Colors.white,
                    opacity: Opacity.opacity,
                    marginTop: '5%',
                  },
                ]}
              >
                CHAPTER INSIGHTS
              </Text>
              <View
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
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
                    Weak Areas
                  </Text>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                  >
                    {/* {weak} */}7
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
                    Strong Areas
                  </Text>
                  <Text
                    style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}
                  >
                    {/* {strong} */}2
                  </Text>
                </View>
              </View>
              {/* <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              { color: Colors.progresJourneyCardBorderColor, marginTop: "2%" },
            ]}
          >
            Added to the “Chapter-wise” Journey!
          </Text> */}
            </View>
          </ScrollView>
          <View
            style={[
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
              Layout.paddingForFullScreen,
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
                {
                  backgroundColor: Colors.buttonBackgroundColor,
                },
              ]}
              onPress={handleSubjectInsight}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightRegular,
                  { marginLeft: '6%', color: Colors.black },
                ]}
              >
                See Insights
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

export default ChapterWiseFinish;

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
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
