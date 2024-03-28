import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useTheme } from '@/theme';
import { ImageVariant } from '@/components/atoms';
import Logo from '@/theme/assets/images/examfactorlogo.png';
import { SafeScreen } from '@/components/template';

const LandingScreen = ({ navigation }) => {
  const { layout, backgrounds } = useTheme();

  //   useEffect(() => {
  //     const timer = setTimeout(() => {
  //       navigation.navigate('LoginScreen');
  //     }, 1000);
  //     return () => clearTimeout(timer);
  //   }, [navigation]);

  return (
    <SafeScreen>
      <View style={[backgrounds.screenBackgroundColor, layout.flex_1]}>
        <View style={[layout.itemsCenter, layout.justifyCenter, { flex: 1 }]}>
          <ImageVariant
            testID="brand-img"
            style={{ width: 172, height: 175 }}
            source={Logo}
            resizeMode="contain"
          />
        </View>
      </View>
    </SafeScreen>
  );
};

export default LandingScreen;

const styles = StyleSheet.create({});
