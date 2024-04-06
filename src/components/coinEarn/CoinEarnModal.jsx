import React from 'react';
import { View, Modal, StyleSheet, Text, Image } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';

const CoinEarnModal = (props) => {
  const { visible, onClose, addCoinMsg, addCoin, coinExpiryDate } = props;
  const formattedDate = moment(coinExpiryDate).format('DD MMM YYYY');
  const { Layout, Images, Fonts } = useTheme();
  return (
    <View style={styles.container}>
      <Modal visible={visible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={[{ position: 'relative' }]}>
            <View style={[{ position: 'absolute', zIndex: 10, bottom: 210, left: 120 }]}>
              <Image
                style={{
                  width: 86,
                  height: 86,
                  borderRadius: 100,
                }}
                source={Images.header.coin}
                resizeMode={'contain'}
              />
            </View>
            <LinearGradient
              start={{ x: 0.0, y: 0.0 }}
              end={{ x: 1.0, y: 0.0 }}
              colors={['#F0C654', '#F3D678', '#D6BDA6']}
              style={[styles.bottomSheetContent, Layout.paddingForCard]}
            >
              {/* dummy view for adding width and height to the */}
              <View style={[styles.center, { opacity: 0 }]}>
                <View
                  style={{
                    width: 86,
                    height: 86,
                    bottom: '60%',
                    borderRadius: 100,
                  }}
                />
              </View>
              <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                {addCoinMsg ? (
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightTiny,
                      {
                        color: Colors.black,
                        textAlign: 'center',
                        top: '-40%',
                        width: '80%',
                      },
                    ]}
                  >
                    {addCoinMsg}
                  </Text>
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightTiny,
                      {
                        color: Colors.black,
                        textAlign: 'center',
                        top: '-40%',
                        width: '80%',
                      },
                    ]}
                  >
                    Congratulations on your successful sign-up!
                  </Text>
                )}

                {addCoin ? (
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightLarge,
                      { color: Colors.black, textAlign: 'center' },
                    ]}
                  >
                    You've earned {addCoin} coins!
                  </Text>
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightLarge,
                      { color: Colors.black, textAlign: 'center' },
                    ]}
                  >
                    You've earned 50 coins!
                  </Text>
                )}
              </View>
              {coinExpiryDate ? (
                <View style={{ alignSelf: 'center', marginTop: '3%' }}>
                  <View
                    style={[
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: '#C3A759',
                        width: '60%',
                        height: 'auto',
                        borderRadius: 4,
                        paddingLeft: 6,
                        paddingRight: 6,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        Layout.textAlignCenter,
                        Layout.justifyContentCenter,
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightTiny,
                        { color: Colors.white },
                      ]}
                    >
                      Expire On {formattedDate}
                    </Text>
                  </View>
                </View>
              ) : null}
            </LinearGradient>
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
    justifyContent: 'flex-end',
    paddingLeft: '8%',
    paddingRight: '8%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  bottomSheetContent: {
    height: 260,
    borderRadius: 12,
    marginTop: '90%',
    paddingBottom: '10%',
    overflow: 'hidden',
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CoinEarnModal;
