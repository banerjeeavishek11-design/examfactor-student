/**
 * This file contains the application's variables.
 *
 * Define color, sizes, etc. here instead of duplicating them throughout the components.
 * That allows to change them more easily later on.
 */

import { ThemeNavigationColors } from '../../@types/theme';

/**
 * Colors
 */
export const Colors = {
  //screenBackgroundColor
  screenBackgroundColor: '#09070E',
  transparent: 'rgba(0,0,0,0)',
  inputBackground: '#FFFFFF',
  white: '#ffffff',
  black: '#22222D',
  //Typography
  textGray800: '#000000',
  textGray400: '#23232D',
  textGray200: '#A1A1A1',
  textGray: '#8F8F94',
  seeAllTextColor: '#27D4FA',
  primary: '#E14032',
  success: '#28a745',
  error: '#dc3545',
  //ComponentColors
  circleButtonBackground: '#E1E1EF',
  circleButtonColor: '#44427D',
  //ButtonColor
  buttonTextColor: '#27D4FA',
  toptabbuttontextColor: '#35D9FB',
  buttonBackgroundColor: '#7AF4FC',
  buttonBorderColor: '#7AF4FC',
  crossButtonColor: '#262F56',

  //HomeScreenAllColor
  memberTookTestCardBorderColor: '#27FA55',
  memberTookTestTextColor: '#3DD598',
  memberTookTestCardBackgroundColor: '#222230',
  progresJourneyCardBorderColor: '#FFAB48',
  progresJourneyCardBackgroundColor: 'rgba(255, 171, 72, 0.2)',
  getRewardCardBackgroundColor: '#C112FF',
  earnAdisCountCOuponText: '#FFAB48',
  streakTextColor: '#96A7AF',
  dayStreakBackgroundColor: '#3DD598',
  dayStreakTextColor: '#3DD598',
  homeScreenSmallBtnText: '#31313F',
  offersSmallCardBackgroundColor: '#FFD2ED',
  offersSmallCardTextColor: '#5A5A69',
  coinTextColor: '#FEE98D',
  //CategoryScreenButtonColor
  categoryScreenbuttonBackgroundColor: '#222230',
  //BottomTabBar
  bottomTabBackgroundColor: '#1C1827',
  borderTopColor: 'gray',
  //DownArrowColor
  downArrowColor: '#FFFFFF',
  //progressBarBackgroundColor
  progressbarBackgroundColor: '#FF575F',
  //mocksSubTitleColor
  mocksSubTitleColor: '#FFAB48',
  //AllCardBackgroundColor
  CardBackgroundColor: '#222230',
  commonCardBackgroundColor: '#22222E',
  //coinScreenColor
  coinScreenCardColor: '#22222F',
  becomeAMemberText: '#77747D',
  smallStarColor: '#FFE0D2',
  thisWeekProgressbarColor: '#3DD598',
  lastWeekProgressBarColor: '#FFAB48',
  othersProgressbarColor: '#FF575F',
  referAndEarnText: '#0C0C1A',
  referAndEarnButton: '#F0C654',
  //Login
  inputFieldTextColor: '#94939B',
  leaderBoardCellBackgroundColor: '#2C2C39',
  coinsScreenMembersText: '#69788C',
  shareText: '#8F8F94',
  /////NEO/////
  correctAnswerColor: '#3DD598',
  purple: '#B557FF',
};

export const NavigationColors: Partial<ThemeNavigationColors> = {
  primary: Colors.primary,
  background: '#EFEFEF',
  card: '#EFEFEF',
};

/**
 * FontSize
 */
export const FontSize = {
  tooSmall: 10,
  small: 12,
  tiny: 14,
  extraSmall: 16,
  regular: 18,
  extraRegular: 24,
  large: 20,
  mediumLarge: 22,
  extraLarge: 32,
};

/**
 * Metrics Sizes
 */
const tiny = 10;
const small = tiny * 2; // 20
const regular = tiny * 3; // 30
const large = regular * 2; // 60
export const MetricsSizes = {
  tiny,
  small,
  regular,
  large,
};
/**
 * FontWeight
 */
export const FontWeight = {
  small: 400,
  tiny: 500,
  regular: 600,
  large: 700,
};

// export const BorderWidth = [

// ]
export const Opacity = {
  opacity: 0.6,
  tinyOpacity: 0.6,
};

export default {
  Colors,
  NavigationColors,
  FontSize,
  MetricsSizes,
  FontWeight,
  Opacity,
};
