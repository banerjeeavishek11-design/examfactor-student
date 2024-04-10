// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Bellshape = () => {
//   return (
//     <View>
//       <Text>Bellshape</Text>
//     </View>
//   )
// }

// export default Bellshape

// const styles = StyleSheet.create({})

import React, { useRef, useState, useEffect } from 'react';
import { View, Animated } from 'react-native';
import Svg, { Path } from 'react-native-svg';
const BellCurve = ({ width, height, fillColor, borderColor, borderWidth }) => {
  const animatedHeight = useRef(new Animated.Value(height)).current;

  // Function to update the animated height
  const updateAnimatedHeight = (newHeight) => {
    Animated.spring(animatedHeight, {
      toValue: newHeight,
      useNativeDriver: false,
    }).start();
  };

  useEffect(() => {
    updateAnimatedHeight(height);
  }, [height]);

  const bellCurvePath = `
    M0,${height}
    C${width / 4},${height},${width / 4},${height * 0.3},${width / 2},${height * 0.3}
    C${(width * 3) / 4},${height * 0.3},${(width * 3) / 4},${height},${width},${height}
    Z
  `;

  return (
    <View>
      <Svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        borderColor={borderColor}
        borderWidth={borderWidth}
      >
        <Path d={bellCurvePath} fill={fillColor} />
      </Svg>
    </View>
  );
};

export default BellCurve;
