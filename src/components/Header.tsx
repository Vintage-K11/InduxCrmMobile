import React, { useState } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Appbar, useTheme, Avatar, Menu } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { logout } from '../store/authSlice';
import { RootStackParamList } from '../navigation/RootNavigator';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const theme = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [menuVisible, setMenuVisible] = useState(false);
  const openMenu = () => setMenuVisible(true);
  const closeMenu = () => setMenuVisible(false);

  const handleLogout = () => {
    closeMenu();
    dispatch(logout());
  };

  const handleProfile = () => {
    closeMenu();
    // Navigate to the Profile screen defined in the RootNavigator
    navigation.navigate('Profile');
  };

  // Get user initials for the avatar
  const userInitials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : '??';

  return (
    <Appbar.Header
      style={{ backgroundColor: theme.colors.surface }}
      statusBarHeight={0}
    >
      <Appbar.Content title={title} titleStyle={{ fontWeight: 'bold' }} />
      <Appbar.Action icon="bell-outline" onPress={() => { /* Handle notifications */ }} />

      <Menu
        visible={menuVisible}
        onDismiss={closeMenu}
        anchor={
          <Appbar.Action
            icon={() => <Avatar.Text size={32} label={userInitials} />}
            onPress={openMenu}
          />
        }
      >
        <Menu.Item onPress={handleProfile} title="Profile" />
        <Menu.Item onPress={handleLogout} title="Logout" />
      </Menu>
    </Appbar.Header>
  );
};

export default Header;