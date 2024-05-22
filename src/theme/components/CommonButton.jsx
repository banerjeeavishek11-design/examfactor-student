import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors, FontSize } from '../Variables';
import { formatMinutes } from '../../utils/date-time-utility';
import moment from 'moment';
import { moderateScale } from 'react-native-size-matters';

const CommonButton = ({
  title,
  time,
  Question,
  onPress,
  icon,
  live,
  text,
  titleColor,
  textItalic,
  subTitleColor,
  subTitle,
  subTitleOpacity,
  timeSubTitle,
  timeSubTitleColor,
  concepts,
  conceptsColor,
  subTitleFontFamily,
  hasBorder,
  formateDate,
}) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const borderColor = hasBorder ? { borderColor: '#27D4FA', borderWidth: 1 } : '';
  const originalDate = formateDate;
  const parsedDate = moment(originalDate);
  const formattedDate = parsedDate.format('MMM D, YYYY');
  const isTablet = Dimensions.get('window').width >= 600;

  return (
    <TouchableOpacity
      style={[Common.button.commonButton, borderColor]}
      onPress={onPress}
      activeOpacity={onPress ? 0.2 : 1}
    >
      <View
        style={[
          { display: 'flex', flex: isTablet ? moderateScale(35) : 10 },
          Layout.col,
          Layout.justifyContentCenter,
        ]}
      >
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: titleColor, marginTop: isTablet ? moderateScale(0) : '3%' },
          ]}
        >
          {title}
        </Text>
        {timeSubTitle ? (
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              { color: timeSubTitleColor, marginTop: isTablet ? moderateScale(0) : '2%' },
            ]}
          >
            {timeSubTitle}
          </Text>
        ) : null}
        <View style={[Layout.rowHCenter, { borderWidth: 1, borderColor: 'transparent' }]}>
          {subTitle ? (
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  color: subTitleColor,
                  opacity: subTitleOpacity,
                },
              ]}
            >
              {subTitle} {Question}
            </Text>
          ) : null}
          {live ? live : null}
          {time ? (
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  color: subTitleColor,
                  opacity: subTitleOpacity,
                },
              ]}
            >
              {formatMinutes(time)}
            </Text>
          ) : null}
          {formateDate ? (
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  color: subTitleColor,
                  opacity: subTitleOpacity,
                },
              ]}
            >
              on {formattedDate}
            </Text>
          ) : null}
        </View>
        {concepts ? (
          <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: conceptsColor }]}>
            {concepts}
          </Text>
        ) : null}
      </View>
      {text ? (
        <View
          style={{
            flex: 4,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {text}
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CommonButton;

const styles = StyleSheet.create({
  image: {
    width: 25,
    height: 12,
    marginLeft: '4%',
  },
});
