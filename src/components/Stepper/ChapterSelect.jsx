import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { TouchableOpacity } from 'react-native-gesture-handler';

const ChapterSelect = ({ isStarted, isCompleted, reverse, name }) => {
  const { Images, Fonts } = useTheme();

  const getColor = () => {
    if (isStarted) return Colors.buttonTextColor;
    else if (isCompleted) return Colors.thisWeekProgressbarColor;
    else return Colors.white;
  };

  const buttonClick = () => {};

  if (reverse) {
    return (
      <View
        style={[
          styles.chapter,
          {
            transform: [{ translateX: -75 }],
          },
        ]}
      >
        <TouchableOpacity disabled={true} style={{}} onPress={() => buttonClick()}>
          <Text
            style={[
              Fonts.fontSizeSmall,
              {
                width: 70,
                paddingRight: 15,
                color: getColor(),
                textAlign: 'right',
              },
            ]}
            numberOfLines={3}
          >
            {name}
          </Text>
        </TouchableOpacity>
        <Image
          style={[styles.image]}
          source={
            isCompleted ? Images.practiceJourney.completedIcon : Images.practiceJourney.lockedIcon
          }
          resizeMode={'contain'}
        />
      </View>
    );
  } else {
    return (
      <View
        style={[
          styles.chapter,
          {
            transform: [{ translateX: -5 }],
          },
        ]}
      >
        <Image
          style={[styles.image]}
          source={
            isCompleted ? Images.practiceJourney.completedIcon : Images.practiceJourney.lockedIcon
          }
          resizeMode={'contain'}
        />
        <TouchableOpacity disabled={true} onPress={() => buttonClick()}>
          <Text
            style={[
              Fonts.fontSizeSmall,
              {
                width: 70,
                paddingLeft: 15,
                color: getColor(),
              },
            ]}
            numberOfLines={3}
          >
            {name}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
};

export default ChapterSelect;

const styles = StyleSheet.create({
  chapter: {
    flexDirection: 'row',
  },
  image: {
    width: 20,
    height: 20,
  },
});
