import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import Concentrix from '../Concentrix/Concentrix';
import Progressbar from '../Progressbar/Progressbar';

const SubjectPreparednessCard = ({ item }) => {
  const navigation = useNavigation();
  const { Layout, Images, Fonts } = useTheme();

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
        { height:275, width: '100%' },
      ]}
    >
      <Text
        style={[
          Fonts.fontSizeLarge,
          Fonts.fontSizeExtraSmall,
          { color: Colors.white, marginTop: '5%' },
        ]}
      >
         {/* {item ? item.subject : null} */} Physics
      </Text>

      <View >
        {/* <Concentrix scorePercentage={item ? item?.achievableScore.toFixed(2) : null} /> */}
        <Concentrix scorePercentage={75}/>
      </View>
      <Progressbar percentage={60} />
      <TouchableOpacity 
      style={{ top: '-20%' }}
       onPress={handleImproveScore}>
        {item?.completionPercentage === 0 ? (
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            CHECK YOUR SCORE
          </Text>
        ) : (
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            {/* Attempt Homework */}
            ATTEMPT HOMEWORK
          </Text>
        )}
      </TouchableOpacity>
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
