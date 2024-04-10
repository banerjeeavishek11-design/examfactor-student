import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';

const HeaderCoin = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const coinVal = useSelector((state) => state.coinStore.coinContainer);

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  return (
    <View>
      <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
        <TouchableOpacity
          style={{ borderColor: 'transparent', borderWidth: 1 }}
          onPress={goToCoinScreen}
        >
          <View style={[styles.coinContainer]}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{coinVal}</Text>
            </View>
            <Image style={styles.icon} source={Images.header.coin} resizeMode="contain" />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HeaderCoin;

const styles = StyleSheet.create({
  coinContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  icon: {
    width: 38,
    height: 38,
    marginTop: '-12%',
  },
  badge: {
    backgroundColor: '#E53777',
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
    top: '5%',
    zIndex: 5,
    position: 'relative',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
});
