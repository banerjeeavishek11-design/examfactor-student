import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { Progressbar, Concentrix, PrimaryGradient } from '../../components';
import { Divider } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';

const FinishNEOTestSuccess = () => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const progressPercentage = 90;
  const scorePercentage = 20;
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
                { color: Colors.white, marginTop: '5%' },
              ]}
            >
              Physics
            </Text>
            <View style={{ marginTop: '3%' }}>
              <Concentrix scorePercentage={scorePercentage} />
            </View>
            <Progressbar percentage={progressPercentage} />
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
            OVERALL INSIGHTS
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
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                30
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
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                15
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
              { marginTop: '10%' },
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
            <TouchableOpacity onPress={() => navigation.navigate('ChapterWisePreparation')}>
              <PrimaryGradient
                style={[
                  styles.previousAndNextBtn,
                  Layout.alignItemsCenter,
                  Layout.row,
                  Layout.justifyContentCenter,
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { marginLeft: '6%', color: Colors.black },
                  ]}
                >
                  See Chapter-Wise
                </Text>
              </PrimaryGradient>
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
