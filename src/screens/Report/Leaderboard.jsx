import { StyleSheet, Text, View, Image, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { moderateScale } from 'react-native-size-matters';
const Leaderboard = () => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const navigation = useNavigation();
  const route = useRoute();
  const displayedData = route.params?.displayedData || [];
  const specificStudentId = route.params?.specificStudentId || [];

  const backToReportScreen = () => {
    navigation.goBack();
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
          <View
            style={[
              styles.content,
              {
                marginTop: isTablet ? moderateScale(12) : '5%',
              },
            ]}
          >
            <View style={styles.header}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>
                {specificStudentId?.studentName || '-'}
              </Text>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>
                (your rank) {specificStudentId?.percentile || '-'}
              </Text>
            </View>
            {displayedData.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.row,
                  index % 2 === 0 ? styles.evenRow : styles.oddRow,
                  index === displayedData.length - 1 && styles.lastRow,
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { opacity: 0.7, color: Colors.white },
                  ]}
                >
                  {item?.studentName || '-'}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { opacity: 0.7, color: Colors.white },
                  ]}
                >
                  {item?.percentile || '-'}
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
