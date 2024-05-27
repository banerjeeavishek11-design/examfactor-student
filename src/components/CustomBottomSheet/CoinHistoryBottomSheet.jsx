import { StyleSheet, Text, View, Modal, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PrimaryGradient from '../LinearGradient/PrimaryGradient';
import RadioButton from '../RadioButton/RadioButton';
import { Dimensions } from 'react-native';

const CoinHistoryBottomSheet = (props) => {
  const {
    setopenCoinHistoryBottomSheetVisible,
    openCoinHistoryBottomSheetVisible,
    // selectedOption,
    setSelectedOption,
  } = props;
  const { Layout, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const [option, setOption] = useState('Received');

  const handleSlideDown = () => {
    setopenCoinHistoryBottomSheetVisible(false);
  };

  const handleOptionChange = (op) => {
    setOption(op);
  };

  const handleApply = () => {
    setSelectedOption(option);
    setopenCoinHistoryBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal visible={openCoinHistoryBottomSheetVisible} animationType="slide" transparent={true}>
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
            <View style={[{ marginTop: '5%' }]}>
              <Text
                style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
              >
                Coin History
              </Text>
              <Text
                style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: '#E2E2E2', top: 2 }]}
              >
                Set your Priority
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                paddingBottom: '3%',
                marginTop: '5%',
              }}
            >
              <View>
                <TouchableOpacity
                  style={styles.radioButtonContainer}
                  onPress={() => handleOptionChange('Received')}
                  activeOpacity={1}
                >
                  <View style={{ marginLeft: 10 }}>
                    <RadioButton isActive={option === 'Received'} />
                  </View>
                  <Text style={styles.radioButtonText}>Received</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.radioButtonContainer1}
                  onPress={() => handleOptionChange('Expenditure')}
                  activeOpacity={1}
                >
                  <View style={{ marginLeft: 10 }}>
                    <RadioButton isActive={option === 'Expenditure'} />
                  </View>
                  <Text style={styles.radioButtonText}>Expenditure</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.buttonContainer} onPress={handleApply}>
                <PrimaryGradient styleProp={[styles.button, Layout.rowHCenter]}>
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightLarge,
                      { color: Colors.homeScreenSmallBtnText },
                    ]}
                  >
                    Apply
                  </Text>
                  <AntDesign name="arrowright" size={20} color="black" />
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CoinHistoryBottomSheet;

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
    height: 320,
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

  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 10,
    paddingTop: 11,
    width: '100%',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '5%',
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    backgroundColor: '#22222F',
    borderRadius: 12,
    height: 52,
    marginTop: 5,
    width: '100%',
  },
  radioButtonContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    backgroundColor: '#22222F',
    borderRadius: 12,
    height: 52,
    marginTop: 8,
    width: '100%',
  },
  radioButtonContainer2: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    backgroundColor: '#22222F',
    borderRadius: 12,
    height: 52,
    marginTop: 8,
  },
  radioButtonText: {
    marginLeft: 8,
    color: Colors.white,
  },
});
