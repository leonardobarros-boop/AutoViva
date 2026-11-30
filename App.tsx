import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
  useFonts,
} from '@expo-google-fonts/space-grotesk';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider } from './features/auth/AuthContext';
import { ProfileScreen } from './features/auth/screens/ProfileScreen';
import { VehicleProvider } from './features/vehicles/VehicleContext';
import { VehicleDetailScreen } from './features/vehicles/screens/VehicleDetailScreen';
import { VehicleFormScreen } from './features/vehicles/screens/VehicleFormScreen';
import { VehicleListScreen } from './features/vehicles/screens/VehicleListScreen';
import { HomeScreen } from './features/vehicles/screens/HomeScreen';
import { LoginScreen } from './features/vehicles/screens/LoginScreen';
import { RootStackParamList } from './navigation/types';
import { colors, typography } from './theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({
    SpaceGrotesk_400Regular,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <AuthProvider>
      <VehicleProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: colors.surface },
              headerShadowVisible: false,
              headerTintColor: colors.text,
              headerTitleStyle: { fontFamily: typography.bold },
              contentStyle: { backgroundColor: colors.background },
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ title: 'Entrar' }}
            />
            <Stack.Screen
              name="Vehicles"
              component={VehicleListScreen}
              options={{ title: 'Viaturas' }}
            />
            <Stack.Screen
              name="VehicleDetail"
              component={VehicleDetailScreen}
              options={{ title: 'Detalhe' }}
            />
            <Stack.Screen
              name="VehicleForm"
              component={VehicleFormScreen}
              options={{ title: 'Nova viatura' }}
            />
            <Stack.Screen
              name="Profile"
              component={ProfileScreen}
              options={{ title: 'Perfil' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </VehicleProvider>
    </AuthProvider>
  );
}
