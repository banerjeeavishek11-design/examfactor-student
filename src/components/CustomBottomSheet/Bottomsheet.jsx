import { Text, View, TouchableOpacity, Animated, ScrollView } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { CommonButton } from '../../theme';
import Rightarrow from 'react-native-vector-icons/AntDesign';

const buttons = {
  CUET: {
    name: 'CUET',
    buttonDetails: [
      { id: 1, title: 'Science' },
      { id: 2, title: 'Commerce' },
      { id: 3, title: 'Humanities' },
      { id: 4, title: 'Compulsary' },
    ],
  },
  CBSE: {
    name: 'CBSE',
    buttonDetails: [
      { id: 5, title: 'Class IX' },
      { id: 6, title: 'Class X' },
    ],
  },
  ICSE: {
    name: 'ICSE',
    buttonDetails: [
      { id: 7, title: 'Class IX' },
      { id: 8, title: 'Class X' },
    ],
  },
};

const Bottomsheet = ({ isBottomSheetVisible, onDismiss /* , children */, height }) => {
  const [open, setOpen] = useState(isBottomSheetVisible);
  const bottom = useRef(new Animated.Value(-bottomSheetHeight)).current;
  const { /* Layout, Images, */ Fonts } = useTheme();
  const bottomSheetHeight = React.useMemo(() => new Animated.Value(0), []);
  const overlayOpacity = React.useMemo(() => new Animated.Value(0), []);

  React.useEffect(() => {
    if (isBottomSheetVisible) {
      Animated.timing(bottomSheetHeight, {
        toValue: 600,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(bottomSheetHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [isBottomSheetVisible, bottomSheetHeight, height]);

  const handleSlideDown = () => {
    onDismiss();
  };

  useEffect(() => {
    if (isBottomSheetVisible) {
      setOpen(isBottomSheetVisible);
      Animated.timing(bottom, {
        toValue: 0,
        duration: 600,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(bottom, {
        toValue: -bottomSheetHeight,
        duration: 500,
        useNativeDriver: false,
      }).start(() => {
        setOpen(false);
      });
    }
  }, [isBottomSheetVisible]);

  if (!open) {
    return null;
  }

  return (
    <View style={styles.container}>
      {isBottomSheetVisible && (
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onDismiss}>
          <Animated.View style={[styles.overlayBackground, { opacity: overlayOpacity }]} />
        </TouchableOpacity>
      )}
      <Animated.View style={[styles.bottomSheet, { height: bottomSheetHeight }]}>
        <View style={{ position: 'relative', zIndex: 390, top: -10, backgroundColor: 'black' }}>
          <TouchableOpacity onPress={onDismiss}>
            <AntDesign name="close" size={24} color="white" />
          </TouchableOpacity>
        </View>
        <View style={styles.center}>
          <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
            <AntDesign name="minus" size={24} color="#2F2B3A" />
          </TouchableOpacity>
        </View>
        <View>
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightLarge,
              { color: Colors.white, paddingBottom: '4%' },
            ]}
          >
            Choose your category
          </Text>
          <ScrollView showsVerticalScrollIndicator={false} style={{ paddingBottom: '10%' }}>
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>
                {buttons.CUET.name}
              </Text>
            </View>
            <View style={{}}>
              {buttons.CUET.buttonDetails.map((ele) => (
                <View key={ele.id}>
                  <CommonButton
                    title={ele.title}
                    subTitle={ele.subtitle}
                    // onPress={gotoDropdown}
                    icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} />}
                    titleColor={Colors.white}
                    // subTitleColor={Colors.buttonTextColor}
                  />
                </View>
              ))}
            </View>
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>
                {buttons.CBSE.name}
              </Text>
            </View>
            <View style={{}}>
              {buttons.CBSE.buttonDetails.map((ele) => (
                <View key={ele.id}>
                  <CommonButton
                    title={ele.title}
                    subTitle={ele.subtitle}
                    // onPress={() => console.log('category')}
                    icon={
                      <Rightarrow
                        name="arrowright"
                        color={'#27D4FA'}
                        size={20}
                        style={{ marginTop: '2%' }}
                      />
                    }
                    titleColor={Colors.white}
                  />
                </View>
              ))}
            </View>
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>
                {buttons.ICSE.name}
              </Text>
            </View>
            <View style={{ paddingBottom: '5%' }}>
              {buttons.ICSE.buttonDetails.map((ele) => (
                <View key={ele.id}>
                  <CommonButton
                    title={ele.title}
                    subTitle={ele.subtitle}
                    // onPress={() => console.log('category')}
                    icon={
                      <Rightarrow
                        name="arrowright"
                        color={'#27D4FA'}
                        size={20}
                        style={{ marginTop: '2%' }}
                      />
                    }
                    titleColor={Colors.white}
                  />
                </View>
              ))}
            </View>
            <View style={{ marginTop: '5%' }}>
              <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>
                {buttons.ICSE.name}
              </Text>
            </View>
            <View style={{ paddingBottom: '5%' }}>
              {buttons.ICSE.buttonDetails.map((ele) => (
                <View key={ele.id}>
                  <CommonButton
                    title={ele.title}
                    subTitle={ele.subtitle}
                    // onPress={() => console.log('category')}
                    icon={
                      <Rightarrow
                        name="arrowright"
                        color={'#27D4FA'}
                        size={20}
                        style={{ marginTop: '2%' }}
                      />
                    }
                    titleColor={Colors.white}
                  />
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </Animated.View>
    </View>
  );
};

export default Bottomsheet;

const styles = {
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  overlayBackground: {
    backgroundColor: 'black',
  },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -50,
    backgroundColor: '#1C1827',
    padding: 16,
    // minheight: '30%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    // borderTopWidth: 1,
    // borderTopColor: '#FFFFFF',
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  barIcon: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 3,
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: '#2F2B3A',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 10,
  },
  button: {
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
    width: '100%',
    height: 50,
    borderWidth: 1,
    paddingLeft: '4%',
    paddingRight: '4%',
    marginTop: '3%',
  },
  btnText: {
    color: 'white',
  },
  image: {
    width: 25,
    height: 12,
    marginLeft: '4%',
  },
  textstyle: {
    fontSize: 14,
    fontWeight: 700,
    color: Colors.white,
  },
};

// import React from 'react';
// import { View, Text, TouchableOpacity, Animated } from 'react-native';
// import AntDesign from 'react-native-vector-icons/AntDesign';

// const Bottomsheet = ({ isVisible, onClose, height }) => {
//   const bottomSheetHeight = React.useMemo(() => new Animated.Value(0), []);
//   const closeButtonPosition = React.useMemo(() => new Animated.Value(height), []);

//   React.useEffect(() => {
//     if (isVisible) {
//       Animated.timing(bottomSheetHeight, {
//         toValue: height,
//         duration: 300,
//         useNativeDriver: false,
//       }).start();
//       Animated.timing(closeButtonPosition, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: false,
//       }).start();
//     } else {
//       Animated.timing(bottomSheetHeight, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: false,
//       }).start();
//       Animated.timing(closeButtonPosition, {
//         toValue: height,
//         duration: 300,
//         useNativeDriver: false,
//       }).start();
//     }
//   }, [isVisible, bottomSheetHeight, height, closeButtonPosition]);

//   const handleSlideDown = () => {
//     onClose(); // Close the bottom sheet
//   };

//   return (
//     <View style={styles.container}>
//       {isVisible && (
//         <TouchableOpacity style={styles.overlay} onPress={onClose} />
//       )}
//       <Animated.View style={[styles.bottomSheet, { height: bottomSheetHeight }]}>
//         <TouchableOpacity onPress={handleSlideDown} style={styles.slideIndicator}>
//           <AntDesign name="minus" size={24} color="black" />
//         </TouchableOpacity>
//         <Text>Bottom Sheet Content</Text>
//         <TouchableOpacity onPress={onClose}>
//           <Text>Close</Text>
//         </TouchableOpacity>
//       </Animated.View>
//       <Animated.View style={[styles.closeButtonContainer, { top: closeButtonPosition }]}>
//         <TouchableOpacity style={styles.closeButton} onPress={onClose}>
//           <AntDesign name="close" size={24} color="black" />
//         </TouchableOpacity>
//       </Animated.View>
//     </View>
//   );
// };
// export default Bottomsheet;
// const styles = {
//   container: {
//     flex: 1,
//   },
//   overlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   },
//   bottomSheet: {
//     position: 'absolute',
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'white',
//     padding: 16,
//     borderWidth: 1,
//     borderColor: 'black',
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//   },
//   slideIndicator: {
//     alignSelf: 'center',
//     marginBottom: 10,
//   },
//   closeButtonContainer: {
//     position: 'absolute',
//     right: 16,
//   },
//   closeButton: {
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 8,
//   },
// };
