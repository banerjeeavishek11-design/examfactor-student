import React from 'react';
import { View, Text } from 'react-native';
// import { CircularProgress } from "react-native-circular-progress";
import Svg, { Text as SvgText } from 'react-native-svg';
import CircularProgress from 'react-native-circular-progress-indicator';

const ProgressBar = ({ progress, fontColor, alignment }) => {
  // console.log('progress',progress)
  const getAlignment = () => {
    if (alignment === 'right') {
      return 'end';
    } else if (alignment === 'left') {
      return 'start';
    } else {
      return 'middle';
    }
  };

  return (
    // <View>
    //     <Svg>
    //         <CircularProgress
    //             size={70}
    //             width={5}
    //             fill={progress}
    //             tintColor="#3DD598"
    //             backgroundColor="#2F2F39"
    //             rotation={-90}
    //             lineCap="round"
    //             arcSweepAngle={360}
    //             style={{ transform: [{ rotateZ: '90deg' }] }}
    //         />
    //         <SvgText
    //             x="50%"
    //             y="50%"
    //             fontSize="18"
    //             fill={'#3DD598'}
    //             textAnchor={getAlignment()}
    //             alignmentBaseline="central"

    //         >
    //             {progress + '%'}
    //         </SvgText>
    //     </Svg>

    // </View>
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
