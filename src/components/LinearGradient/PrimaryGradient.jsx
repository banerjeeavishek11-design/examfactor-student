import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../theme/Variables';

const PrimaryGradient = ({ styleProp, children }) => {
  if (styleProp && styleProp.length) {
    return (
      <LinearGradient
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 1.0, y: 0.0 }}
        colors={[Colors.buttonBackgroundColor, Colors.buttonTextColor]}
        style={[...styleProp]}
      >
        {children}
      </LinearGradient>
    );
  } else {
    return (
      <LinearGradient
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 1.0, y: 0.0 }}
        colors={[Colors.buttonBackgroundColor, Colors.buttonTextColor]}
      >
        {children}
      </LinearGradient>
    );
  }
};

export default PrimaryGradient;
