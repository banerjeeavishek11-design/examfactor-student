import { StyleSheet, Text, View, Modal, TouchableOpacity, Image, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { CommonButton } from '../../theme';
import Rightarrow from 'react-native-vector-icons/AntDesign';
import MakePaymentBottomSheet from './MakePaymentBottomSheet';

const CoinRedemptionBottomsheet = (props) => {
  const { setCoinRedemptionBottomSheetVisible, coinRedemptionBottomSheetVisible } = props;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const isTablet = Dimensions.get('window').width >= 600;
  const getCoinFromRedux = useSelector((state) => state.coinStore.coinContainer);
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] = useState(false);

  const handleSlideDown = () => {
    setCoinRedemptionBottomSheetVisible(false);
  };

  const openMakePaymentBottomSheet = () => {
    setCoinRedemptionBottomSheetVisible(false);
    setTimeout(() => {
      setmakePaymentBottomSheetVisible(true);
    }, 0);
  };

  const openAssessmentScreen = () => {
    setCoinRedemptionBottomSheetVisible(false);
    setTimeout(() => {
      navigation.navigate('AssessmentTab');
    }, 0);
  };
  return (
    <View style={styles.container}>
      <Modal visible={coinRedemptionBottomSheetVisible} animationType="slide" transparent={true}>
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
            <View style={[Layout.rowHCenter, { marginTop: '5%' }]}>
              <Image
                style={{ width: 28, height: 28, marginRight: '2%' }}
                source={Images.header.coin}
                resizeMode={'contain'}
              />
              <Text
                style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}
              >
                You have {getCoinFromRedux} coins to redeem
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                paddingBottom: '5%',
              }}
            >
              <View>
                <CommonButton
                  title={'Buy Tests'}
                  // onPress={() => }
                  onPress={openAssessmentScreen}
                  icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} />}
                  titleColor={Colors.white}
                />
              </View>
              <View>
                <CommonButton
                  title={'Subscribe to practice tools'}
                  onPress={openMakePaymentBottomSheet}
                  icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} />}
                  titleColor={Colors.white}
                />
              </View>
            </View>
          </View>
        </View>
      </Modal>
      <MakePaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
        keyFeature={'PRACTICE'}
      />
    </View>
  );
};

export default CoinRedemptionBottomsheet;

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
