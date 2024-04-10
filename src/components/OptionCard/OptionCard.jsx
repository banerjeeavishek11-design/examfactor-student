import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';

const OptionCard = ({ type, optionNum, optionValue }) => {
  const { Layout, Images, Fonts } = useTheme();

  const getBorderColor = () => {
    switch (type) {
      case 'normal':
        return '1px solid rgba(255, 255, 255, 0.2);';
      case 'selected':
        return Colors.buttonTextColor;
      case 'correct':
        return Colors.correctAnswerColor;
      case 'incorrect':
        return Colors.othersProgressbarColor;
      default:
        return '1px solid rgba(255, 255, 255, 0.2);';
    }
  };

  const showIcon = () => {
    return type === 'correct' || type === 'incorrect';
  };

  const getIcon = () => {
    if (type === 'correct') return Images.report.tick;
    return Images.report.cross;
  };

  return (
    <View
      style={[
        styles.SectionStyle,
        {
          borderColor: getBorderColor(),
        },
      ]}
    >
      <View style={[Layout.row]}>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, flex: 1, marginLeft: '8%' },
          ]}
        >
          {optionNum}
        </Text>
        <Text
          style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, flex: 10 }]}
        >
          {optionValue}
        </Text>
      </View>
      {showIcon() && (
        <Image
          style={[
            styles.imageStyle,
            {
              tintColor: getBorderColor(),
            },
          ]}
          source={getIcon()}
          resizeMode={'contain'}
        />
      )}
    </View>
  );
};

export default OptionCard;

const styles = StyleSheet.create({
  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    width: '100%',
    height: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingRight: '6%',
  },
  imageStyle: {
    width: 25,
    height: 25,
    top: -1,
  },
});
