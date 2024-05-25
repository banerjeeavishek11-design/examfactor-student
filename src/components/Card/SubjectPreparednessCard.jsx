import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import Concentrix from '../Concentrix/Concentrix';
import Progressbar from '../Progressbar/Progressbar';
import { moderateScale } from 'react-native-size-matters';

const SubjectPreparednessCard = ({ item, hideAttemptHomework }) => {
  const navigation = useNavigation();
  const { Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;

  const handleImproveScore = () => {
    navigation.navigate('ChapterWisePreparation', {
      // subjectCode: item.subjectCode,
      subjectCode: 'Physics',
    });
  };

  return (
    <View
      style={[
        styles.subjectAchieveScoreView,
        {
          marginTop: isTablet ? moderateScale(0) : '3%',
          height: isTablet ? moderateScale(210) : 275,
          width: '100%',
        },
      ]}
    >
      <Text
        style={[
          Fonts.fontSizeLarge,
          Fonts.fontSizeExtraSmall,
          { color: Colors.white, marginTop: '5%' },
        ]}
      >
        {item ? item.subject : null}
      </Text>

      <View>
        <Concentrix scorePercentage={item ? item?.achievableScore.toFixed(2) : null} />
      </View>
      <Progressbar percentage={item?.completionPercentage || 0} />
      {hideAttemptHomework ? null : (
        <TouchableOpacity
          style={{ top: isTablet ? moderateScale(-30) : '-20%' }}
          onPress={handleImproveScore}
        >
          <Text
            style={[
              isTablet ? Fonts.fontSizeExtraSmall : Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            ATTEMPT HOMEWORK
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SubjectPreparednessCard;

const styles = StyleSheet.create({
  subjectAchieveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    alignItems: 'center',
    paddingBottom: '4%',
  },
});
