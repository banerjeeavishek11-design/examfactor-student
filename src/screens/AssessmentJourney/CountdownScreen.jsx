import { StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { Colors } from '../../theme/Variables';
import * as Animatable from 'react-native-animatable';

const CountdownModal = ({ navigation }) => {
  const route = useRoute();
  const { assessmentDetails, assessmentId, assessmentName } = route.params;
  const [time, setTime] = useState(3);

  useEffect(() => {
    timesOut();
  }, []);

  const timesOut = () => {
    setTimeout(() => {
      setTime(2);
    }, 2000);
    setTimeout(() => {
      setTime(1);
    }, 3000);
    setTimeout(() => {
      navigation.replace('Assessment', {
        assessmentDetails,
        assessmentId,
        assessmentName,
      });
      setTime(null);
    }, 3500);
  };

  // console.log('assessmentDetails', JSON.stringify(assessmentDetails, 2, 4));
  const renderCountdown = () => {
    return (
      <Animatable.Text animation="zoomInDown" duration={5000} style={styles.countdownText}>
        {time}
      </Animatable.Text>
    );
  };

  return <View style={styles.container}>{time !== null ? renderCountdown() : null}</View>;
};

export default CountdownModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownText: {
    fontSize: 90,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
});
