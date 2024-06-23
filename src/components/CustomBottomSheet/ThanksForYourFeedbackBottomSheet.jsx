import React from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Image, Dimensions } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import PrimaryGradient from '../LinearGradient/PrimaryGradient';

const ThanksForYourFeedbackBottomSheet = (props) => {
  const { thanksForYourFeedbackBottomSheetVisible, setThanksForYourFeedbackBottomSheetVisible } =
    props;
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const handleSlideDown = () => {
    // setIsCodeCopied(false);
    setThanksForYourFeedbackBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={thanksForYourFeedbackBottomSheetVisible}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <View style={isTablet ? styles.modalTabContainer : styles.modalContainer}>
          {/* Content of the bottom sheet */}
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
            {/* Add your bottom sheet content here */}
            {/* For example: */}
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
            <View style={{ marginTop: '8%' }}>
              <View style={[Layout.justifyContentCenter, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 80, height: 80 }}
                  source={Images.profile.feebback}
                  resizeMode={'contain'}
                />
              </View>
              <View style={{ width: '90%', alignSelf: 'center' }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    { color: Colors.white, marginTop: '5%' },
                  ]}
                >
                  Thanks for your feedback!
                </Text>
              </View>

              <View
                style={{
                  width: '100%',
                  marginTop: '3%',
                }}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    Layout.textAlignCenter,
                    {
                      color: Colors.white,
                      width: '95%',
                      alignSelf: 'center',
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  Your appreciation motivate us to provide better quality.
                </Text>
              </View>

              {/* <TouchableOpacity
                style={styles.buttonContainer}
                onPress={() => setThanksForYourFeedbackBottomSheetVisible(false)}
              >
                <PrimaryGradient styleProp={[styles.button]}>
                  <View style={[Layout.rowHCenter]}>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      RATE US ON APP STORE
                    </Text>
                    <Image
                      style={{ width: 23, height: 12, top: -2, left: 5 }}
                      source={Images.homeScreen.referRightArrow}
                      resizeMode={'contain'}
                    />
                  </View>
                </PrimaryGradient>
              </TouchableOpacity> */}
            </View>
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
    borderBottomColor: Colors.textGray,
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: '5%',
  },
});

export default ThanksForYourFeedbackBottomSheet;
