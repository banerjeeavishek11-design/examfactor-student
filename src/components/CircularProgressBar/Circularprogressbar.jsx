import React from 'react';
import { View } from 'react-native';
// import { CircularProgress } from "react-native-circular-progress";
import CircularProgress from 'react-native-circular-progress-indicator';

const ProgressBar = ({ progress }) => {
  // console.log('progress',progress)
  // const getAlignment = () => {
  //   if (alignment === 'right') {
  //     return 'end';
  //   } else if (alignment === 'left') {
  //     return 'start';
  //   } else {
  //     return 'middle';
  //   }
  // };

  return (
    <View>
      <CircularProgress
        value={progress}
        radius={40}
        duration={1000}
        progressValueColor={'#3DD598'}
        maxValue={100}
        valueSuffix={'%'}
        activeStrokeColor={'#3DD598'}
        inActiveStrokeColor={'#2F2F39'}
      />
    </View>
  );
};

export default ProgressBar;
