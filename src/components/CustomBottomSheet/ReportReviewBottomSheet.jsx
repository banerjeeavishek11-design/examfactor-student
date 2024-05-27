import { StyleSheet, Text, View, Modal, TouchableOpacity, Image, Dimensions } from 'react-native';
import React from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';

const BookmarkAndReportBottomSheet = (props) => {
  const {
    setReportReviewBottomSheet,
    reportReviewBottomSheet,
    // visible,
    // setVisible,
    // questionIdForReportQuestion,
    // type,
    // assessmentId,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const handleSlideDown = () => {
    setReportReviewBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal visible={reportReviewBottomSheet} animationType="slide" transparent={true}>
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
            <View
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: '10%',
              }}
            >
              <Image
                style={{ width: 80, height: 80, alignSelf: 'center' }}
                source={Images.icons.reportReview}
                resizeMode={'contain'}
              />
            </View>
            <Text
              style={[
                Fonts.fontSizeExtraRegular,
                Fonts.fontWeightLarge,
                { color: Colors.white, marginTop: '5%', textAlign: 'center' },
              ]}
            >
              Question has been reported !
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginTop: '5%', textAlign: 'center' },
              ]}
            >
              We appreciate your effort.
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default BookmarkAndReportBottomSheet;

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
    height: 250,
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
    // marginTop: '3%'
  },
  // line: {
  //     borderBottomWidth: 1,
  //     borderBottomColor: '#fff',
  //     marginVertical: 10,
  //   },
  line: {
    position: 'absolute',
    top: '70%',
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  // smallBtn: {
  //     height: 32,
  //     borderRadius: 9,
  //     backgroundColor: Colors.buttonBackgroundColor,
  //     paddingLeft: 20,
  //     paddingRight: 20,
  //     alignItems: 'center',
  //     justifyContent: 'center',
  // },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
});
