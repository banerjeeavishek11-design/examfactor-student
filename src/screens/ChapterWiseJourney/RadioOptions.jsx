import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import React, { useEffect } from 'react';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { ContentParser } from '../../components';

/* const mmlOptions = {
  styles: {
    '#formula': {
      color: 'white',
      'font-family': 'Poppins-SemiBold',
    },
  },
  jax: ['input/MathML'],
};
const mathjaxStyles = {
  mathjaxContainer: {
    backgroundColor: 'transparent',
  },
}; */

const RadioOptions = ({ options, setOptions, isSubmitted }) => {
  const { Layout, Images, Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;

  useEffect(() => {
    console.log('options', options);
    if (isSubmitted) {
      const temp = [...options];
      const modOptions = temp.map((option) => {
        console.log(getBorderColor(option, isSubmitted));
        option.borderColor = getBorderColor(option, isSubmitted);
        return option;
      });
      setOptions(modOptions);
    }
  }, [isSubmitted]);

  const handleOptionSelect = (ansId) => {
    const temp = [...options];
    const isAlreadySelected = temp.find((option) => option.ansId == ansId);
    if (isAlreadySelected && isAlreadySelected.isSelected) return;
    const modOptions = temp.map((option) => {
      if (option.ansId === ansId) {
        option.isSelected = true;
        option.borderColor = getBorderColor(option, isSubmitted);
      } else {
        option.isSelected = false;
        option.borderColor = '#ffffff33';
      }
      return option;
    });
    setOptions(modOptions);
  };

  const getBorderColor = (option, isSubmitted) => {
    if (isSubmitted) {
      if (option.correct) {
        return Colors.correctAnswerColor;
      }
      if (option.isSelected && !option.isCorrect) {
        return Colors.othersProgressbarColor;
      }
      return '#ffffff33';
    } else if (option.isSelected && !isSubmitted) {
      return Colors.buttonTextColor;
    } else {
      return '#ffffff33';
    }
  };

  const renderOption = (optionContent) => {
    return <ContentParser content={optionContent} />;
  };

  return (
    <View style={isTablet && styles.tabStyle}>
      {options.map((ans) => {
        return (
          <View key={ans.id}>
            <TouchableOpacity
              onPress={() => handleOptionSelect(ans.ansId)}
              style={{ marginTop: '3%' }}
              disabled={isSubmitted}
            >
              <View
                style={[
                  styles.SectionStyle,
                  {
                    borderColor: ans.borderColor,
                    width: isTablet ? Dimensions.get('window').width / 2.5 : '100%',
                  },
                ]}
              >
                <View style={[Layout.rowHCenter]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.white,
                        marginLeft: '5%',
                        marginRight: 10,
                      },
                    ]}
                  >
                    {ans.ansId}
                  </Text>
                  <View
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        flex: 11,
                      },
                    ]}
                    pointerEvents="none"
                  >
                    {/* <MathJax
                      mathJaxOptions={mmlOptions}
                      html={ans.ansContent}
                      style={[mathjaxStyles.mathjaxContainer]}
                    /> */}
                    {renderOption(ans.ansContent)}
                  </View>
                  {isSubmitted && (ans.isSelected || ans.correct) && (
                    <View
                      style={{
                        marginLeft: 5,
                        marginRight: 10,
                      }}
                    >
                      <Image
                        style={[styles.imageStyle]}
                        source={ans.correct ? Images.report.tick : Images.report.cross}
                        resizeMode={'contain'}
                      />
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
            {isSubmitted && (ans.isSelected || ans.correct) && (
              <Text
                style={[
                  {
                    color: ans.correct ? Colors.correctAnswerColor : Colors.othersProgressbarColor,
                    textAlign: 'right',
                  },
                ]}
              >
                {ans.correct ? 'Correct Answer' : 'Incorrect Answer'}
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );
};

export default RadioOptions;

const styles = StyleSheet.create({
  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 'auto',
    minHeight: 50,
    borderRadius: 10,
    // margin: 6,
    // marginLeft: 0,
    // paddingRight: "6%",
    // overflow: "hidden",
  },
  imageStyle: {
    width: 25,
    height: 25,
  },
  tabStyle: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
});
