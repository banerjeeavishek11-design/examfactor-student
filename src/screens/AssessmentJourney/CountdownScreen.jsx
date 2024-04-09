import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import * as Animatable from 'react-native-animatable';

const CountdownModal = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const route = useRoute();
  const {
    assessmentDetails,
    assessmentId,
    productId,
    scholarShipTestName,
    assessmentName,
    getIdFromInstruction,
    type,
    scholarShipTestSubjectId,
  } = route.params;
  const [time, setTime] = useState(3);
  const [modalVisible, setModalVisible] = React.useState(false);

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
        productId,
        scholarShipTestName,
        assessmentName,
        getIdFromInstruction,
        type: type,
        scholarShipTestSubjectId,
      });
      setTime(null);
    }, 3500);
  };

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
