import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import Header from '../components/Header';
import CustomBottomTabs from '../components/CustomBottomTabs';

// Import your screens
import DashboardScreen from '../components/DashboardScreen'; // Using this for 'Home'

// --- Create these placeholder files ---
const CalendarScreen = () => null; // Placeholder for 'Calender'
const AddScreen = () => null; // Placeholder for 'Add'
const HelpScreen = () => null; // Placeholder for 'Help'
const SettingScreen = () => null; //Placeholder for 'Setting'
// ------------------------------------

const Tab = createBottomTabNavigator();

const MainNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      // Use your custom component for the tab bar
      tabBar={props => <CustomBottomTabs {...props} />}
      screenOptions={({ route }) => ({
        header: () => <Header title={route.name} />,
      })}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Calender" component={CalendarScreen} />
      <Tab.Screen name="Add" component={AddScreen} />
      <Tab.Screen name="Help" component={HelpScreen} />
      <Tab.Screen name="Setting" component={SettingScreen} />
    </Tab.Navigator>
  );
};

export default MainNavigator;