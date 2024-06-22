import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Divider } from 'react-native-paper';
import { PrimaryGradient } from '../../components';
import { Dimensions } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

const FinishAssessmentBottomSheet = (props) => {
  const {
    finishAssessmentBottomSheet,
    setFinishAssessmentBottomSheet,
    goToFinishTestSuccessScreen,
    sectionQustions,
    setSubmittedManually,
    submitting,
    scholarShipTestName,
  } = props;
  const isTablet = Dimensions.get('window').width >= 600;
  const { Layout, Images, Fonts } = useTheme();
  const handleSlideDown = () => {
    setFinishAssessmentBottomSheet(false);
  };
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (finishAssessmentBottomSheet && sectionQustions) {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  }, [finishAssessmentBottomSheet, sectionQustions]);

  let answered = sectionQustions?.filter((ele) => ele.status === 'SAVE_AND_NEXT');
  let notAnswered = sectionQustions?.filter((ele) => ele.status === 'NOt_Answered');
  let markedForReview = sectionQustions?.filter((ele) => ele.status === 'MARK_FOR_REVIEW_AND_NEXT');
  let markedAndAnswered = sectionQustions?.filter(
    (ele) => ele.status === 'SAVE_AND_MARK_FOR_REVIEW'
  );
  let notVisited = sectionQustions?.filter((ele) => !ele.status);

  return (
    <View style={styles.container}>
      <Modal visible={finishAssessmentBottomSheet} animationType="slide" transparent={true}>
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
            <View style={{ marginTop: isTablet ? moderateScale(8) : '5%' }}>
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
                Do you want to submit?
              </Text>
            </View>
            <View style={{ marginTop: '3%' }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                OVERALL
              </Text>
            </View>
            {loading ? (
              <View style={styles.loader}>
                <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
              </View>
            ) : (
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
              >
                {/* Answered */}
                <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                  <Image
                    style={{ width: 20, height: 20, marginRight: '5%' }}
                    source={Images.instructions.attempted}
                    resizeMode="contain"
                  />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      { width: '88%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Answered
                    </Text>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}
                    >
                      {answered?.length || '-'}
                    </Text>
                  </View>
                </View>
                <Divider style={{ marginTop: '2%' }} />

                {/* Not Answered */}
                <View
                  style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginTop: '3%' }]}
                >
                  <Image
                    style={{ width: 20, height: 20, marginRight: '5%' }}
                    source={Images.instructions.notAnswered}
                    resizeMode="contain"
                  />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      { width: '88%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Not answered
                    </Text>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}
                    >
                      {notAnswered?.length || '-'}
                    </Text>
                  </View>
                </View>
                <Divider style={{ marginTop: '2%' }} />

                {/* Not Visited */}
                <View
                  style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginTop: '3%' }]}
                >
                  <Image
                    style={{ width: 20, height: 20, marginRight: '5%' }}
                    source={Images.instructions.notVisited}
                    resizeMode="contain"
                  />
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                      { width: '88%' },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white, opacity: Opacity.opacity },
                      ]}
                    >
                      Not visited
                    </Text>
                    <Text
                      style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}
                    >
                      {notVisited?.length || '-'}
                    </Text>
                  </View>
                </View>
                {!scholarShipTestName && (
                  <View>
                    <Divider style={{ marginTop: '2%' }} />
                    {/* Marked for Review */}
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: '3%' },
                      ]}
                    >
                      <Image
                        style={{ width: 20, height: 20, marginRight: '5%' }}
                        source={Images.instructions.marked}
                        resizeMode="contain"
                      />
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.justifyContentBetween,
                          { width: '88%' },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightTiny,
                            { color: Colors.white, opacity: Opacity.opacity },
                          ]}
                        >
                          Marked for review
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightTiny,
                            { color: Colors.white },
                          ]}
                        >
                          {markedForReview?.length || '-'}
                        </Text>
                      </View>
                    </View>
                    {/* <Divider style={{ marginTop: '2%' }} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: '3%' },
                      ]}
                    >
                      <Image
                        style={{ width: 20, height: 20, marginRight: '5%' }}
                        source={Images.instructions.markedAndAnswered}
                        resizeMode="contain"
                      />
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.justifyContentBetween,
                          { width: '88%' },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightTiny,
                            { color: Colors.white, opacity: Opacity.opacity },
                          ]}
                        >
                          Answered and marked for review
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightTiny,
                            { color: Colors.white },
                          ]}
                        >
                          {markedAndAnswered?.length || '-'}
                        </Text>
                      </View>
                    </View> */}
                  </View>
                )}
              </View>
            )}
            {loading ? (
              <View style={styles.loader}>
                {/* <ActivityIndicator size="large" color="white" /> */}
              </View>
            ) : (
              <View
                style={{
                  // flex: 1,
                  justifyContent: 'flex-end',
                  marginBottom: isTablet ? moderateScale(10) : 0,
                  marginTop: isTablet ? moderateScale(1) : 25,
                  height: isTablet ? moderateScale(50) : 'auto',
                }}
              >
                <TouchableOpacity
                  onPress={() => {
                    setSubmittedManually(true);
                    goToFinishTestSuccessScreen();
                  }}
                  disabled={submitting}
                >
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      {submitting ? 'SUBMITTING...' : 'SUBMIT TEST'}
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FinishAssessmentBottomSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    height: '50%',
    display: 'flex',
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
    height: 420,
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
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
});
