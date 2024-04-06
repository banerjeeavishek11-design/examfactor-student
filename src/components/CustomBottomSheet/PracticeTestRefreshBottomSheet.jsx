import React, { useEffect, useState } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Text, Image, Clipboard } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { PrimaryGradient } from '../../components';
import Toast from 'react-native-toast-message';
import { toastConfig } from '../../utils/toast.config';

const PracticeTestRefreshBottomSheet = (props) => {
  const {
    setPracticeTestRefreshBottomSheetVisible,
    practiceTestRefreshBottomSheetVisible,
    getTopicId,
    resetTopic,
  } = props;
  const { Layout, Images, Fonts } = useTheme();

  const handleSlideDown = () => {
    setPracticeTestRefreshBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={practiceTestRefreshBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: 'absolute', top: -35, left: '98%' }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: '10%', width: '90%' }}>
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
                Do you want to start this topic from the beginning?
              </Text>
            </View>

            <View style={{ marginTop: '8%', width: '90%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>
                Resetting will result in the loss of previous performance data.
              </Text>
            </View>

            <TouchableOpacity
              style={{ marginTop: '3%' }}
              onPress={() => {
                resetTopic(getTopicId);
                console.log('btn click');
              }}
            >
              <PrimaryGradient
                styleProp={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter]}
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  YES, RESET THIS TOPIC
                </Text>
              </PrimaryGradient>
            </TouchableOpacity>
          </View>
        </View>
        <Toast config={toastConfig} />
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
  bottomSheetContent: {
    minHeight: 300,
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
  },
  enrollBtn: {
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});

export default PracticeTestRefreshBottomSheet;
