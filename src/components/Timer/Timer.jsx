import React, { useState, useEffect } from 'react';
import { View, Text, AppState, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

let interval;

const Timer = ({ totalDuration, goToFinishTestSuccessScreen, isTestSubmitted }) => {
  const [endTime, setEndTime] = useState(new Date());
  const [remainingTime, setRemainingTime] = useState(totalDuration * 60); // Convert minutes to seconds
  // const [remainingTime, setRemainingTime] = useState(10);
  const navigation = useNavigation();

  const calculateRemainingTime = () => {
    if (endTime) {
      const currentTime = new Date();
      const elapsedMilliseconds = currentTime - endTime;
      const elapsedSeconds = Math.floor(elapsedMilliseconds / 1000);
      const newRemainingTime = remainingTime - elapsedSeconds;
      setRemainingTime(Math.max(0, newRemainingTime));
      setEndTime(currentTime);
    }
  };

  const handleAppStateChange = (nextAppState) => {
    if (nextAppState === 'active') {
      // App has come to the foreground
      calculateRemainingTime();
    }
  };

  useEffect(() => {
    AppState.addEventListener('change', handleAppStateChange);

    return () => {
      if (AppState?.removeEventListener)
        AppState.removeEventListener('change', handleAppStateChange);
    };
  }, [endTime]);

  useEffect(() => {
    if (isTestSubmitted) {
      clearInterval(interval);
      return;
    }

    interval = setInterval(() => {
      calculateRemainingTime();
    }, 1000);

    setEndTime(new Date());
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [navigation, isTestSubmitted]);

  useEffect(() => {
    if (remainingTime <= 0) {
      if (interval) clearInterval(interval);
      goToFinishTestSuccessScreen();
    }
  }, [remainingTime]);

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time;
  };

  const hours = Math.floor(remainingTime / 3600);
  const minutes = Math.floor((remainingTime % 3600) / 60);
  const seconds = remainingTime % 60;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}
      </Text>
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

export default Timer;
