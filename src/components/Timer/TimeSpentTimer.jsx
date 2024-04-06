import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';

let interval;

const TimeSpentTimer = ({ pauseTime, scholarShipTestName, showScholarShipResult }) => {
  const { Images, Fonts, Layout } = useTheme();
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // to start the timer
  function startTimer() {
    interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  // to stop the timer
  function stopTimer() {
    clearInterval(interval);
  }

  useEffect(() => {
    // startTimer();
    return () => {
      setSeconds(0);
      setMinutes(0);
      setHours(0);
      stopTimer();
    };
  }, []);

  useEffect(() => {
    if (pauseTime) stopTimer();
    else startTimer();
  }, [pauseTime]);

  // timer useEffects
  useEffect(() => {
    if (seconds >= 60) {
      setSeconds(0);
      setMinutes((prev) => prev + 1);
    }
  }, [seconds]);

  useEffect(() => {
    if (minutes >= 60) {
      setMinutes(0);
      setHours((prev) => prev + 1);
    }
  }, [minutes]);

  useEffect(() => {
    if (hours >= 99) {
      setStart(false);
      setSeconds(60);
      setMinutes(60);
    }
  }, [hours]);

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time;
  };

  return (
    <View style={styles.container}>
      {!scholarShipTestName && !showScholarShipResult ? (
        <Text style={styles.text}>
          {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
        </Text>
      ) : (
        <View
          style={[
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 8,
              height: 210,
            },
          ]}
        >
          <View
            style={[
              Layout.paddingForCard,
              {
                backgroundColor: '#09070E',
                borderRadius: 8,
                height: 180,
                width: '100%',
                paddingTop: 0,
              },
            ]}
          >
            <View style={[Layout.rowHCenter, { width: '100%' }]}>
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      width: '80%',
                      marginTop: '4%',
                    },
                  ]}
                >
                  We are evaluating your test
                </Text>
              </View>
              <View>
                <Image
                  style={{ height: 85, width: 62 }}
                  source={Images.scholarShipTest.trophy}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={[Layout.rowHCenter, { width: '90%', marginLeft: '2%' }]}>
              <View style={{ marginLeft: '0%' }}>
                <View
                  style={[
                    Layout.paddingForCard,
                    {
                      width: 70,
                      height: 55,
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 10,
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeExtraLarge,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.buttonBorderColor,
                        textAlign: 'center',
                      },
                    ]}
                  >
                    {formatTime(hours)}
                  </Text>
                </View>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      textAlign: 'center',
                      top: 4,
                    },
                  ]}
                >
                  Hours
                </Text>
              </View>

              <View style={{ marginLeft: '2%' }}>
                <View
                  style={[
                    Layout.paddingForCard,
                    {
                      width: 70,
                      height: 55,
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 10,
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeExtraLarge,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.buttonBorderColor,
                        textAlign: 'center',
                      },
                    ]}
                  >
                    {formatTime(minutes)}
                  </Text>
                </View>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      textAlign: 'center',
                      top: 4,
                    },
                  ]}
                >
                  Mins
                </Text>
              </View>
              <View style={{ marginLeft: '2%' }}>
                <View
                  style={[
                    Layout.paddingForCard,
                    {
                      width: 70,
                      height: 55,
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 10,
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeExtraLarge,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.buttonBorderColor,
                        textAlign: 'center',
                      },
                    ]}
                  >
                    {formatTime(seconds)}
                  </Text>
                </View>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      textAlign: 'center',
                      top: 4,
                    },
                  ]}
                >
                  Secs
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
});

export default TimeSpentTimer;
