import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import Concentrix from '../Concentrix/Concentrix';
import Progressbar from '../Progressbar/Progressbar';

const SubjectPreparednessCard = ({ item, hideAttemptHomework }) => {
  const navigation = useNavigation();
  const { Fonts } = useTheme();

  // console.log("item",item)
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
        // Layout.fullWidth,
        { height: 275, width: '100%' },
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
        <TouchableOpacity style={{ top: '-20%' }} onPress={handleImproveScore}>
          <Text
            style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor }]}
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
    marginTop: '3%',
    alignItems: 'center',
    paddingBottom: '4%',
  },
});
