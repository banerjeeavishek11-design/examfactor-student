import React from 'react';
import { View, Text } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Rect, Defs, Stop, Line, LinearGradient } from 'react-native-svg';
import { Colors } from '../../theme/Variables';
import { Fonts } from '../../theme';

const ChapterInsightBarCard = ({
  data,
  colors,
  width,
  height,
  borderRadius,
  xAxisTitle,
  yAxisTitle,
}) => {
  const maxValue = Math.max(...data.flat()) * 1.05;
  const xAxisHeight = 25; // Height of the x-axis
  const yAxisWidth = 55; // Width of the y-axis
  const barWidth = (width - yAxisWidth) / data[0].length;
  const tickSize = 5;
  const singleBarWidth = 6;
  const spacing = 2;

  // Calculate y-axis labels
  const yAxisLabels = Array.from({ length: 5 }, (_, i) => (maxValue / 4) * (4 - i));

  return (
    <View
      style={{
        width: width + 30,
        height: height + 30,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 0,
        position: 'relative',
        backgroundColor: Colors.commonCardBackgroundColor,
        borderRadius: 12,
        marginTop: '3%',
      }}
    >
      <View
        style={{
          width,
          height,
          justifyContent: 'center',
          alignItems: 'center',
          position: 'absolute',
          backgroundColor: 'transparent',
        }}
      >
        {/* Draw x-axis title */}
        <Text style={{ position: 'absolute', left: width / 2 - 20, bottom: -2, color: '#BBBBBB' }}>
          {xAxisTitle}
        </Text>

        {/* Draw y-axis title */}
        <Text
          style={{
            position: 'absolute',
            left: -yAxisWidth,
            bottom: height / 2 - 20,
            transform: [{ rotate: '-90deg' }],
            color: '#BBBBBB',
          }}
        >
          {yAxisTitle}
        </Text>

        {/* Draw y-axis labels */}
        {yAxisLabels.reverse().map((label, index) => (
          <Text
            key={index}
            style={[
              {
                position: 'absolute',
                left: 25,
                bottom: (index / (yAxisLabels.length - 1)) * (height - xAxisHeight) + 16,
                color: '#BBBBBB',
                fontSize: 12,
              },
              Fonts.fontSizeRegular,
              Fonts.fontWeightLarge,
            ]}
          >
            {label.toFixed(0)}
          </Text>
        ))}
      </View>
      <View
        style={{
          width,
          height,
          justifyContent: 'center',
          alignItems: 'center',
          position: 'absolute',
          backgroundColor: 'transparent',
        }}
      ></View>
      <Svg width={width} height={height}>
        {/* Define gradient */}
        <Defs>
          {colors.map((_colors, idx) => (
            <LinearGradient
              id={`gradient-${idx}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
              key={`lg-k-${idx}`}
            >
              {_colors.map((color, index) => (
                <Stop
                  key={`st-lg-key-${index}`}
                  offset={`${(index / (_colors.length - 1)) * 100}%`}
                  stopColor={color}
                />
              ))}
            </LinearGradient>
          ))}
        </Defs>

        {/* Draw bars */}
        {data.map((series, oIndex) => {
          // if(oIndex == 0 ) return null;
          return series.map((value, index) => {
            return (
              <Rect
                key={index}
                x={
                  index * barWidth +
                  yAxisWidth +
                  barWidth / 2 +
                  oIndex * singleBarWidth +
                  oIndex * spacing -
                  (singleBarWidth * data.length) / 2 -
                  (data.length - 1) * spacing
                }
                y={height - (value / maxValue) * (height - xAxisHeight) - xAxisHeight - 1}
                width={singleBarWidth}
                height={(value / maxValue) * (height - xAxisHeight)}
                fill={`url(#gradient-${oIndex})`}
                rx={borderRadius}
                ry={borderRadius}
              />
            );
          });
        })}
        {/* data.map((_value, index) => {
          const value = _value * .56
          return <Rect
            key={index}
            x={index * barWidth + yAxisWidth + barWidth/2 +1}
            y={height - (value / maxValue) * (height - xAxisHeight) - xAxisHeight-1}
            width={singleBarWidth}
            height={(value / maxValue) * (height - xAxisHeight)}
            fill="url(#gradient)"
            rx={borderRadius}
            ry={borderRadius}
          />
        })  */}

        {/* Draw x-axis */}
        <Line
          x1={yAxisWidth}
          y1={height - xAxisHeight}
          x2={width}
          y2={height - xAxisHeight}
          stroke="white"
          strokeWidth={1}
        />

        {/* Draw y-axis */}
        <Line
          x1={yAxisWidth}
          y1={0}
          x2={yAxisWidth}
          y2={height - xAxisHeight}
          stroke="white"
          strokeWidth={1}
        />

        {/* Draw x-axis tick marks */}
        {data[0].map((_, index) => (
          <Line
            key={index}
            x1={index * barWidth + yAxisWidth + barWidth / 2}
            y1={height - xAxisHeight}
            x2={index * barWidth + yAxisWidth + barWidth / 2}
            y2={height - xAxisHeight + tickSize}
            stroke="#CCCCCC"
            strokeWidth={1}
          />
        ))}

        {/* Draw y-axis tick marks */}
        {yAxisLabels.map((_, index) => (
          <Line
            key={index}
            x1={yAxisWidth - tickSize}
            y1={(index / (yAxisLabels.length - 1)) * (height - xAxisHeight)}
            x2={yAxisWidth}
            y2={(index / (yAxisLabels.length - 1)) * (height - xAxisHeight)}
            stroke="#CCCCCC"
            strokeWidth={1}
          />
        ))}
      </Svg>
    </View>
  );
};

export default ChapterInsightBarCard;
