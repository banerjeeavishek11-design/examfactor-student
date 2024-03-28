import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import { Example, Startup } from '@/screens';
import { useTheme } from '@/theme';

import type { ApplicationStackParamList } from '@/types/navigation';
import UnAuthorizedStack from './UnAuthorizedStack';
import AuthorizedStack from './AuthorizedStack';

const Stack = createStackNavigator<ApplicationStackParamList>();

function ApplicationNavigator() {
  const { variant, navigationTheme } = useTheme();

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Startup" component={Startup} />
        <Stack.Screen name="Example" component={Example} />
        <Stack.Screen name="UnAuthorizedStack" component={UnAuthorizedStack} />
        <Stack.Screen name="AuthorizedStack" component={AuthorizedStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default ApplicationNavigator;
