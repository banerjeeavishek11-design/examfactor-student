/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { Svg, Path } from 'react-native-svg';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useSelector } from 'react-redux';

const ReportsChart = () => {
  const { Layout, /*  Images, */ Fonts } = useTheme();
  const isTablet = Dimensions.get('window').width >= 600;
  const viewReportDetails = useSelector((state) => state.viewReportData.viewReportContainer);
  const [correct, setCorrect] = useState('');
  const [inCorrect, setIncorrect] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [unAttemptedCount, setUnAttemptedCount] = useState('');
  const [notVisited, setNotVisited] = useState('');

  useEffect(() => {
    setCorrect(viewReportDetails?.correctCount);
    setIncorrect(viewReportDetails?.incorrectCount);
    setUnAttemptedCount(viewReportDetails?.unAttemptedCount);
    setNotVisited(
      viewReportDetails?.numberOfQuestions -
        (viewReportDetails?.answeredCount || 0 + viewReportDetails?.unAttemptedCount || 0)
    );
  }, [viewReportDetails]);

  const questionStatus = {
    correct: correct,
    incorrect: inCorrect,
    // unAttemptedCount: unAttemptedCount,
    unAttemptedCount: 0,
    notVisited: notVisited || 0.000000000001,
  };
  const totalQuestions = Object.values(questionStatus).reduce((sum, value) => sum + value, 0);

  const values = Object.values(questionStatus).map((value) => (value / totalQuestions) * 100);

  const colors = ['#3DD598', '#FF575F', '#FFC542', '#3D3D4B'];

  // Calculate total value for all segments
  const totalValue = values.reduce((sum, value) => sum + value, 0.01);

  // Calculate angles for each segment
  const angles = values.map((value) => (value / totalValue) * Math.PI * 2);

  // Calculate cumulative angles for each segment
  const cumulativeAngles = angles.reduce((acc, angle) => {
    if (acc.length === 0) {
      return [angle];
    }
    const lastAngle = acc[acc.length - 1];
    return [...acc, lastAngle + angle];
  }, []);

  const renderSegments = () => {
    const centerX = 100; // X-coordinate of the center of the circle
    const centerY = 100; // Y-coordinate of the center of the circle
    const radius = 70; // Radius of the circle
    const strokeWidth = 10; // Width of the donut

    return angles.map((angle, index) => {
      const startAngle = index === 0 ? -Math.PI / 2 : cumulativeAngles[index - 1] - Math.PI / 2;
      const endAngle = cumulativeAngles[index] - Math.PI / 2;

      const startX = centerX + Math.cos(startAngle) * radius;
      const startY = centerY + Math.sin(startAngle) * radius;
      const endX = centerX + Math.cos(endAngle) * radius;
      const endY = centerY + Math.sin(endAngle) * radius;

      const largeArcFlag = angle > Math.PI ? 1 : 0;

      const pathData = `
            M ${startX} ${startY}
            A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}
            L ${centerX + Math.cos(endAngle) * (radius - strokeWidth)} ${
              centerY + Math.sin(endAngle) * (radius - strokeWidth)
            }
            A ${radius - strokeWidth} ${radius - strokeWidth} 0 ${largeArcFlag} 0 ${
              centerX + Math.cos(startAngle) * (radius - strokeWidth)
            } ${centerY + Math.sin(startAngle) * (radius - strokeWidth)}
            Z
          `;

      return <Path key={`segment-${index}`} d={pathData} fill={colors[index]} />;
    });
  };
  return (
    <View style={[Layout.row]}>
      <View style={{ width: '60%' }}>
        <Svg width={200} height={200}>
          {renderSegments()}
          <View>
            <Text
              x={100}
              y={100}
              fill="#000"
              style={[
                isTablet ? Fonts.fontSizeRegular : Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  textAlign: 'center',
                  justifyContent: 'center',
                  marginTop: '40%',
                  color: Colors.white,
                  opacity: Opacity.opacity,
                },
              ]}
            >
              {viewReportDetails?.numberOfQuestions || 0}
            </Text>
            <Text
              style={[
                isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                {
                  textAlign: 'center',
                  justifyContent: 'center',
                  color: Colors.white,
                  opacity: Opacity.opacity,
                },
              ]}
            >
              Questions
            </Text>
          </View>
        </Svg>
      </View>
      <View style={[{ marginTop: '0%', justifyContent: 'center', width: '40%' }]}>
        <View style={[Layout.rowHCenter, { left: 5 }]}>
          <View
            style={[
              {
                width: 15,
                height: 8,
                borderRadius: 16,
                backgroundColor: '#3DD598',
              },
            ]}
          ></View>
          <Text
            style={[
              isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                left: 5,
              },
            ]}
          >
            Correct ({viewReportDetails?.correctCount || 0})
          </Text>
        </View>
        <View style={[Layout.rowHCenter, { left: 5, marginTop: '10%' }]}>
          <View
            style={[
              {
                width: 15,
                height: 8,
                borderRadius: 16,
                backgroundColor: '#FF575F',
              },
            ]}
          ></View>
          <Text
            style={[
              isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall,

              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                left: 5,
              },
            ]}
          >
            Incorrect ({viewReportDetails?.incorrectCount || 0})
          </Text>
        </View>
        <View style={[Layout.rowHCenter, { left: 5, marginTop: '10%' }]}>
          <View
            style={[
              {
                width: 15,
                height: 8,
                borderRadius: 16,
                backgroundColor: '#FFC542',
              },
            ]}
          ></View>
          <Text
            style={[
              isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall,

              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                left: 5,
                // paddingLeft:2
              },
            ]}
          >
            {/* Unattempted ({viewReportDetails?.unAttemptedCount || 0}) */}
            Unattempted (0)
          </Text>
        </View>

        <View style={[Layout.rowHCenter, { left: 5, marginTop: '10%' }]}>
          <View
            style={[
              {
                width: 15,
                height: 8,
                borderRadius: 16,
                backgroundColor: '#3D3D4B',
              },
            ]}
          ></View>
          <Text
            style={[
              isTablet ? Fonts.fontSizeTiny : Fonts.fontSizeSmall,

              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                opacity: Opacity.opacity,
                left: 5,
                // paddingLeft:2
              },
            ]}
          >
            Not visited ({notVisited || 0})
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ReportsChart;
