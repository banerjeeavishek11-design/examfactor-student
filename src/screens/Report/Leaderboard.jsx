import { StyleSheet, Text, View, Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
// import leaderboardData from '../../data/leaderboardData'

const leaderboardData = [
  { name: 'John Doe', rank: 2 },
  { name: 'Jane Smith', rank: 3 },
  { name: 'Alice Johnson', rank: 4 },
  { name: 'Bob Brown', rank: 5 },
  { name: 'Eve White', rank: 7 },
  { name: 'Eve John', rank: 8 },
  { name: 'John White', rank: 9 },
  { name: 'Eve White', rank: 10 },
  { name: 'John White', rank:11 },
  { name: 'Eve John', rank: 12 },
  { name: 'John White', rank: 13},
  { name: 'Eve John', rank: 14},

];

const Leaderboard = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  // const leaderboardData = route.params?.leaderboardData || [];

  // console.log('leaderboardDataaaaaaaaaa',leaderboardData)

  const backToReportScreen = () => {
    navigation.goBack();
  };
  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };
  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
        <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
          <TouchableOpacity onPress={backToReportScreen}>
            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
              <Image
                style={{
                  width: 7,
                  height: 11,
                  tintColor: Colors.streakTextColor,
                  top: -1,
                }}
                source={Images.header.backArrow}
                resizeMode={'contain'}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: '5%' },
                ]}
              >
                Leaderboard
              </Text>
            </View>
          </TouchableOpacity>
        
        </View>
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingTop: '0%', paddingBottom: '10%' }]}>
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>
                Avishek
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>
               {'(your rank) 1'}
              </Text>
            </View>
            {leaderboardData.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.row,
                  index % 2 === 0 ? styles.evenRow : styles.oddRow,
                  index === leaderboardData.length - 1 && styles.lastRow,
                ]}
              >
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, {opacity: 0.7, color: Colors.white }]}>
                  {item.name}
                </Text>
                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, {opacity: 0.7, color: Colors.white }]}>
                  {item.rank}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Leaderboard;

const styles = StyleSheet.create({
  content: {
    borderRadius: 14,
    marginTop: '5%',
  },
  header: {
    backgroundColor: '#2C2C39',
    height: 45,
    borderRadius: 14,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 45,
    paddingHorizontal: 16,
  },
  headerRow: {
    // backgroundColor: '#2C3E50',
    // color: '#FFFFFF',
  },
  evenRow: {
    backgroundColor: '#222230',
  },
  oddRow: {
    backgroundColor: '#2C2C39',
  },
  lastRow: {
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
});
