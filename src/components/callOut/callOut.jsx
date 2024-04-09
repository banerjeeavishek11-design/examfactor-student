import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Callout = () => {
  return (
    <View style={styles.calloutContainer}>
      <View style={styles.calloutArrow} />
      <View style={styles.calloutArrow2} />
      <View style={{ display: 'flex', flexDirection: 'row' }}>
        <Text style={styles.calloutText}>500</Text>
        <Text style={styles.calloutText}>500</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  calloutContainer: {
    width: 80,
    height: 30,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 25,
  },
  calloutArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    borderTopColor: 'red',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -10,
    left: 10,
    borderWidth: 2,
    borderColor: 'red',
  },
  calloutArrow2: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderTopWidth: 11,
    borderRightWidth: 11,
    borderBottomWidth: 0,
    borderLeftWidth: 11,
    borderTopColor: '#fff',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -9,
    left: 10,
  },
  calloutText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Callout;
