import { StyleSheet } from 'react-native';
import { CommonParams } from '../../../@types/theme';

export default function <C>({ Colors, Gutters, Layout }: CommonParams<C>) {
  const base = {
    ...Layout.center,
    ...Gutters.regularHPadding,
    height: 40,
    backgroundColor: Colors.primary,
  };
  const rounded = {
    ...base,
    borderRadius: 10,
  };
  const circle = {
    ...Layout.center,
    height: 70,
    width: 70,
    borderRadius: 35,
    backgroundColor: Colors.circleButtonBackground,
    color: Colors.circleButtonColor,
    fill: Colors.circleButtonColor,
  };

  const outline = {
    ...base,
    backgroundColor: Colors.transparent,
    borderWidth: 2,
    borderColor: Colors.primary,
  };

  const commonButton = {
    // flex: 1,
    borderRadius: 16,
    ...Layout.row,
    ...Layout.fullWidth,
    ...Layout.autoHeight,
    // height: 60,
    // ...Layout.justifyContentBetween,
    // ...Layout.alignItemsCenter,
    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
    // borderWidth: 1,
    padding: '5%',
    paddingTop: '3%',
    marginTop: '5%',
    // borderColor:'red'
  };

  return StyleSheet.create({
    base,
    rounded,
    circle,
    outline,
    commonButton,
    // outline: {
    //   ...base,
    //   backgroundColor: Colors.transparent,
    //   borderWidth: 2,
    //   borderColor: Colors.primary,
    // },
    outlineRounded: {
      ...rounded,
      backgroundColor: Colors.transparent,
      borderWidth: 2,
      borderColor: Colors.primary,
    },
  });
}
