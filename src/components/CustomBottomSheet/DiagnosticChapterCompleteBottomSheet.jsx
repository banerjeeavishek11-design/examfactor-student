import React from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import { Divider } from 'react-native-paper';
import { formatSeconds } from '../../utils/date-time-utility';
import { Dimensions } from 'react-native';

const DiagnosticChapterCompleteBottomSheet = (props) => {
  const {
    setDiagnosticChapterCompleteBottomSheet,
    diagnosticChapterCompleteBottomSheet,
    ansStats,
    finishDiagnostics,
  } = props;
  const isTablet = Dimensions.get('window').width >= 600;
  const { Layout, Images, Fonts } = useTheme();

  const handleSlideDown = () => {
    setDiagnosticChapterCompleteBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={diagnosticChapterCompleteBottomSheet}
        animationType="slide"
        transparent={true}
      >
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              isTablet && {
                height: 'auto',
                width: '50%',
                alignSelf: 'center',
                justifyContent: 'center',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
              },
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{
                position: 'absolute',
                top: isTablet ? -30 : -35,
                left: isTablet ? '112%' : '98%',
              }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '5%', width: '70%' }}>
              <Image
                style={{
                  width: 40,
                  height: 40,
                  marginRight: '4%',
                  marginBottom: 10,
                }}
                source={Images.practiceJourney.practiceGreen}
                resizeMode={'contain'}
              />
              <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: '#3DD598' }]}>
                Yay! You’ve completed a chapter in {formatSeconds(ansStats?.timeSpent)}
              </Text>
            </View>
            <View style={{ marginTop: '5%', width: '70%' }}>
              <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: '#FFAB48' }]}>
                {ansStats?.chapters[0]?.weakAreaCount} weak and{' '}
                {ansStats?.chapters[0]?.strongAreaCount} strong areas identified. Added to the
                “Chapter-wise” Journey!
              </Text>
            </View>
            {/* <View style={[Layout.rowHCenter, { width: '50%', marginTop: 10 }]}>
              <TouchableOpacity disabled={true}>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  Go to chapter-wise journey
                </Text>
              </TouchableOpacity>
              <AntDesign name="right" size={10} color="#27D4FA" />
            </View> */}
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  marginTop: 15,
                },
              ]}
            >
              INSIGHTS FROM THIS CHAPTER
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
                  Answered
                </Text>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  {ansStats?.chapters[0]?.answered}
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
                  Correct
                </Text>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  {ansStats?.chapters[0]?.correctCount}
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
                  Incorrect
                </Text>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                  {ansStats?.chapters[0]?.incorrectCount}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              /* disabled={true} */
              style={{ opacity: 0.5 }}
              onPress={() => {
                finishDiagnostics();
                setDiagnosticChapterCompleteBottomSheet(false);
              }}
            >
              <PrimaryGradient styleProp={[styles.button]}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  Finish Chapter
                </Text>
              </PrimaryGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 1)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    // minHeight: 350,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 20,
    alignSelf: 'center',
  },
  line: {
    position: 'absolute',
    top: '65%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textGray,
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    borderRadius: 9,
    alignItems: 'center',
    width: '100%',
    marginTop: '5%',
  },
});

export default DiagnosticChapterCompleteBottomSheet;
