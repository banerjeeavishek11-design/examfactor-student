import React from 'react';
import { View, Image } from 'react-native';
import { useTheme } from '../../hooks';

type Props = {
  height?: number | string;
  width?: number | string;
  mode?: 'contain' | 'cover' | 'stretch' | 'repeat' | 'center';
  leftAlign?: Boolean;
};

const Brand = ({ height, width, mode, leftAlign }: Props) => {
  const { Layout, Images } = useTheme();

  return (
    <View
      testID={'brand-img-wrapper'}
      style={{
        justifyContent: 'center',
        alignItems: leftAlign ? 'flex-start' : 'center',
      }}
    >
      <Image
        testID={'brand-img'}
        style={{ height: 64, width: 64 }}
        source={Images.logo}
        resizeMode={mode}
      />
    </View>
  );
};

Brand.defaultProps = {
  height: 200,
  width: 200,
  mode: 'contain',
};

export default Brand;
