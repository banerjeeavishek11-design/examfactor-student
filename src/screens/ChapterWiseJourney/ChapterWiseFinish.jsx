/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { SubjectPreparednessCard } from '../../components';
import { Divider } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MMKV } from 'react-native-mmkv';
import { notifyMessage } from '../../utils/error-toast-API';
import { summaryReport } from '../../services/practiceService';

const storage = new MMKV();

const ChapterWiseFinish = () => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const { subjectId, gradeId } = useRoute().params;
  const [scoreStats, setScoreStats] = useState({
    subjectName: '',
    achievableScore: 0,
    completionPercentage: 0,
  });
  const [weak, setWeak] = useState(0);
  const [strong, setStrong] = useState(0);
  const [imageText, setImageText] = useState({
    image: Images.practiceJourney.practiceYellow,
    title: 'Keep working!',
    subText: 'You need to answer more questions to know your updated score',
    color: Colors.mocksSubTitleColor,
  });
  const [loading, setLoading] = useState(true);
  const [subjectList, setSubjectList] = useState(true);
  const [studentDetails, setStudentDetails] = useState({});

  /* const {a} = studentDetails; */

  useEffect(() => {
    const showDetails = storage.getString('studentlogindetails');
    const studentIdDetails = showDetails ? JSON.parse(showDetails) : null;
    setStudentDetails(studentIdDetails);
    setSubjectList(studentIdDetails.subjectList);
    summaryReportGenerate(studentIdDetails.subjectList).catch(notifyMessage);
  }, []);

  const summaryReportGenerate = async (_subjectList) => {
    setLoading(true);
    try {
      const res = await summaryReport(subjectId, gradeId);
      // console.log('summaryReportGenerate', JSON.stringify(res.data, 2, 4));
      const subjectSummary = res.data.find((val) => val.subjectCode === subjectId);
      if (subjectSummary) {
        setSummaryImage(subjectSummary);
        setWeakStrong(subjectSummary.subjectWiseSubTopicInfos);
        setScoreStats({
          subject:
            _subjectList.find((sl) => sl.subjectId === subjectSummary.subjectCode)?.name || '',
          achievableScore: subjectSummary.achievableScore,
          completionPercentage: subjectSummary.completionPercentage,
        });
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      notifyMessage('Something went wrong!', error);
    }
  };

  const setSummaryImage = (summaryReport) => {
    if (summaryReport.achievableScore >= summaryReport.previousAchievableScore) {
      setImageText({
        image: Images.practiceJourney.practiceGreen,
        title: 'Well done!',
        subText: 'You have improved your score. Keep up the good work!',
        color: Colors.correctAnswerColor,
      });
    }
  };

  // TODO
  const setWeakStrong = (topicsInfo) => {
    let w = 0;
    let s = 0;
    topicsInfo.forEach((val) => {
      if (val.completed) {
        if (val.practicePassed) s++;
        else w++;
      }
    });
    setWeak(w);
    setStrong(s);
  };

  const handleSubjectInsight = () => {
    navigation.navigate('SubjectInsights', { subjectId });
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
                {imageText.title}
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
                    {imageText.subText}
                  </Text>
                </View>
              </View>

              {/* <View style={[styles.subjectAchiveScoreView, Layout.fullWidth, { height: 280 }]}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontSizeExtraSmall,
                    { color: Colors.white, marginTop: '5%' },
                  ]}
                >
                  {scoreStats.subjectName}
                  Subject
                </Text>
                <View style={{ marginTop: '3%' }}>
                  <Concentrix scorePercentage={22} />
                </View>
                <Progressbar percentage={25} />
              </View> */}

              <SubjectPreparednessCard item={scoreStats} hideAttemptHomework={true} />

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
                    {weak}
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
                    {strong}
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
