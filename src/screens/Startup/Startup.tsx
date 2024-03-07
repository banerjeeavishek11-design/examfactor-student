import { View } from 'react-native';

import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';

import type { ApplicationScreenProps } from '@/types/navigation';

function Startup({ navigation }: ApplicationScreenProps) {
  const { layout, gutters, fonts } = useTheme();

  return (
    <SafeScreen>
      <View
        style={[
          layout.flex_1,
          layout.col,
          layout.itemsCenter,
          layout.justifyCenter,
        ]}
      />
    </SafeScreen>
  );
}

export default Startup;
