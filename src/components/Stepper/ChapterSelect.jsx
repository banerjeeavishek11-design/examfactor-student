import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { TouchableOpacity } from 'react-native-gesture-handler';
import AntDesign from 'react-native-vector-icons/AntDesign';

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
            transform: [{ translateX: -85 }],
          },
        ]}
      >
        <TouchableOpacity
          disabled={true}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            right: 10,
          }}
          onPress={() => buttonClick()}
        >
          <Text
            style={[
              Fonts.fontSizeSmall,
              {
                width: 70,
                paddingRight: 2,
                color: getColor(),
                textAlign: 'right',
              },
            ]}
            numberOfLines={3}
          >
            {name}
          </Text>
          <AntDesign name="right" color={'white'} size={10} style={{ opacity: 0.7 }} />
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
        <TouchableOpacity
          disabled={true}
          onPress={() => buttonClick()}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            left: 10,
          }}
        >
          <Text
            style={[
              Fonts.fontSizeSmall,
              {
                width: 70,
                paddingLeft: 3,
                color: getColor(),
              },
            ]}
            numberOfLines={3}
          >
            {name}
          </Text>
          <AntDesign name="right" color={'white'} size={10} style={{ opacity: 0.7 }} />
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
