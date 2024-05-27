import React from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dimensions } from 'react-native';

const MaximumQuestionAttemptBottomSheet = (props) => {
  const {
    setMaximumQuestionAttemptBottomSheetVisible,
    maximumQuestionAttemptBottomSheetVisible,
    QuestionsLength,
    MaximumQuestionAtemptLength,
  } = props;
  const { Layout, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const handleSlideDown = () => {
    setMaximumQuestionAttemptBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={maximumQuestionAttemptBottomSheetVisible}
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
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: '#F55757' }]}>
                {MaximumQuestionAtemptLength}/{QuestionsLength} questions attempted
              </Text>
            </View>
            <View style={{ marginTop: '3%' }}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightTiny,
                  {
                    color: Colors.white,
                    textAlign: 'justify',
                    opacity: Opacity.opacity,
                  },
                ]}
              >
                You have attempted {MaximumQuestionAtemptLength} questions which is the maximum
                number of questions to be attempted , in case you want to attempt any other question{' '}
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge]}>
                  please clear your response and attempt.
                </Text>
              </Text>
            </View>
            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
              <TouchableOpacity
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    borderRadius: 14,
                  },
                ]}
                onPress={() => setMaximumQuestionAttemptBottomSheetVisible(false)}
              >
                <TouchableOpacity
                  onPress={() => setMaximumQuestionAttemptBottomSheetVisible(false)}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      Layout.textAlignCenter,
                      { color: Colors.buttonBorderColor },
                    ]}
                  >
                    Okay, got it!
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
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
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalTabContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  bottomSheetContent: {
    minHeight: 350,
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
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
});

export default MaximumQuestionAttemptBottomSheet;
