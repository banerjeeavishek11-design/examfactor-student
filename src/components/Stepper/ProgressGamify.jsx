import { StyleSheet, View, Image } from 'react-native';
import React from 'react';
import Svg, { Path } from 'react-native-svg';
import ChapterSelect from './ChapterSelect';
import { useTheme } from '../../hooks';

const LeaderPathProperty = {
  width: 53,
  radius: 35,
};

function getPath(month, line) {
  let fullPath = 'M190 0 L210 50 Q220 80 180 80';
  const leftCurve = `a${line.radius} ${line.radius} 0 0 0 0 ${line.radius * 2}`;
  const rightCurve = `a${line.radius} ${line.radius} 0 0 1 0 ${line.radius * 2}`;
  let widthInc = 0;
  for (let i = 1; i < month; ++i) {
    widthInc += line.width * 0.4;
    if (i % 2 == 0) {
      if (i == 0) fullPath += `${rightCurve}`;
      else fullPath += `l${widthInc} 0 ${rightCurve}`;
    } else {
      fullPath += `l${-widthInc} 0 ${leftCurve}`;
    }
  }

  fullPath += month % 2 == 0 ? `l${widthInc} 0` : `l${-widthInc} 0`;

  return fullPath;
}

const ProgressGamify = ({ chaptersList }) => {
  const { Images } = useTheme();
  const [chapters, setChapters] = React.useState(chaptersList);
  const [arrowPosition, setArrowPosition] = React.useState({
    top: -10,
    left: 165,
    transform: [{ rotate: '-20deg' }],
  });
  const [flagPosition, setFlagPosition] = React.useState({
    top: 55,
    left: 180,
  });
  const initialPosition = {
    top: 55,
    left: 205,
  };
  const secondPosition = {
    top: 110,
    left: 120,
  };
  const flagInitialPosition = {
    top: 55,
    left: 180,
  };
  const [area, setArea] = React.useState('');

  const getHeight = () => {
    // 70px is the height value of the curve
    // 90px is the height value of top section
    const h = (chapters.length - 1) * 70 + 90;
    return h;
  };

  const calculatePosition = () => {
    const deltaVertical = 70;
    const deltaHorizontal = 90;
    const incFactor = 21.3;
    let top = secondPosition.top;
    let left = 0;
    let right = 0;
    const temp = chaptersList.map((val, index) => {
      if (index == 0) {
        val.top = initialPosition.top;
        val.left = initialPosition.left;
      } else if (index == 1) {
        val.top = secondPosition.top;
        val.left = secondPosition.left;
        left = secondPosition.left;
        right = secondPosition.left;
      } else {
        top += deltaVertical;
        val.top = top;
        if (index % 2 == 0) {
          right -= incFactor;
          val.left = left + deltaHorizontal + incFactor;
        } else {
          left = left + incFactor;
          val.left = right;
        }
      }
      return val;
    });
    let isStart = false;
    if (!chaptersList[0].completed && !chaptersList[0].isStarted) isStart = true;
    setArrowPosition({
      top: -10,
      left: 165,
      transform: [{ rotate: '-20deg' }],
      opacity: isStart ? 1 : 0,
    });
    setFlagPosition({
      top: 55,
      left: 180,
      opacity: isStart ? 1 : 0,
    });
    setChapters([...temp]);
  };

  const calculateArrowPosition = () => {
    if (chapters[chapters.length - 1].completed) return;
    if (chapters[0].isStarted && !chapters[0].completed) {
      setArrowPosition({
        top: 30,
        left: 175,
        opacity: 1,
      });
    } else {
      for (let i = 1; i < chapters.length; i++) {
        if (chapters[i].isStarted && !chapters[i].completed) {
          setArrowPosition({
            top: chapters[i].top - 25,
            left: chapters[i].left - 30,
            opacity: 1,
          });
          break;
        }
      }
    }
  };

  const calculateLastPosition = () => {
    const deltaVertical = 70;
    const deltaHorizontal = 20;
    const len = chapters.length - 1;
    let top = flagInitialPosition.top;
    let left = 0;
    let left1 = flagInitialPosition.left;
    let left2 = flagInitialPosition.left - 10;
    if (chapters.length == 1) {
      left = left1;
    } else if (chapters.length == 2) {
      left = left2;
    } else {
      for (let i = 0; i < chapters.length - 2; i++) {
        if (i % 2 != 0) {
          left = left2 + deltaHorizontal;
          left2 = left;
        } else {
          left = left1 - deltaHorizontal;
          left1 = left;
        }
      }
    }
    top = top + len * deltaVertical;
    if (chapters[chapters.length - 1].completed) {
      if (chapters.length % 2 == 0) {
        setArrowPosition({
          top: top - 15,
          left: left - 50,
          transform: [{ rotate: '-90deg' }],
          opacity: 1,
        });
      } else {
        setArrowPosition({
          top: top - 15,
          left: left,
          transform: [{ rotate: '90deg' }],
          opacity: 1,
        });
      }
    }
    setFlagPosition({
      top,
      left,
      opacity: 1,
    });
  };

  React.useEffect(() => {
    const path = getPath(chaptersList.length, LeaderPathProperty);
    setArea(path);
    calculatePosition();
  }, [chaptersList]);

  React.useEffect(() => {
    calculateArrowPosition();
    calculateLastPosition();
  }, [chapters]);

  return (
    <>
      <View style={{ width: '100%', height: 20 }}></View>
      <View style={[styles.progressContainer]}>
        <Image style={[styles.startLine]} source={Images.practiceJourney.startLine} />
        <Image
          source={Images.practiceJourney.stepperAnimatedIcon}
          style={[
            styles.stepper,
            {
              ...arrowPosition,
            },
          ]}
        />
        {chapters.map((val, index) => (
          <View
            key={val.id}
            style={[
              {
                position: 'absolute',
                top: val.top,
                left: val.left,
                zIndex: 5,
              },
            ]}
          >
            <ChapterSelect
              isStarted={val.isStarted}
              isCompleted={val.completed}
              reverse={index % 2 !== 0}
              name={val.name}
            />
          </View>
        ))}
        <Svg
          style={{
            width: '100%',
            height: getHeight(),
          }}
        >
          <Path
            d={area}
            stroke="white"
            strokeWidth={17}
            opacity="0.1"
            fill="none"
            fillRule="evenodd"
          />
          <Path
            d={area}
            stroke="white"
            strokeWidth={2}
            opacity="0.7"
            fill="none"
            fillRule="evenodd"
            strokeDasharray="7 7"
          />
        </Svg>
        <Image
          style={[
            styles.finishLine,
            {
              ...flagPosition,
            },
          ]}
          source={Images.practiceJourney.finishFlag}
        />
      </View>
    </>
  );
};

export default ProgressGamify;

const styles = StyleSheet.create({
  progressContainer: {
    width: '100%',
    position: 'relative',
  },
  startLine: {
    width: 32,
    height: 32,
    position: 'absolute',
    top: -20,
    left: 177,
  },
  stepper: {
    width: 70,
    height: 70,
    position: 'absolute',
    zIndex: 10,
  },
  finishLine: {
    width: 28,
    height: 28,
    position: 'absolute',
    zIndex: 5,
  },
});
