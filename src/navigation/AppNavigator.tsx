import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import AuthNavigator from './AuthNavigator';
import { View, ActivityIndicator } from 'react-native';
import MainNavigator from './MainNavigator';


const AppNavigator = () => {
  // We use the token to determine auth state.
  // Status could also be used to show a splash/loading screen.
  const { token, status } = useSelector((state: RootState) => state.auth);

  // Optional: Show a loading screen while checking auth status, e.g., on app start
  if (status === 'loading' && !token) {
    // This can be a dedicated splash screen component
    return <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}><ActivityIndicator size="large" /></View>;
  }

  return <NavigationContainer>{token ? <MainNavigator /> : <AuthNavigator />}</NavigationContainer>;
};

export default AppNavigator;