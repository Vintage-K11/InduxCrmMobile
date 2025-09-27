import React from 'react';
import { ScrollView, Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card, useTheme, Title } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Define primary, frequently used actions
const QUICK_ACTIONS = [
  { name: 'Leads', icon: 'account-star-outline' },
  { name: 'Customers', icon: 'account-group-outline' },
  { name: 'Sales', icon: 'point-of-sale' },
  { name: 'Jobs', icon: 'briefcase-outline' },
];

// All other features
const ALL_FEATURES = [
  { name: 'Dashboard', icon: 'view-dashboard-outline' },
  { name: 'AMCs', icon: 'file-document-outline' },
  { name: 'Sales Record', icon: 'history' },
  { name: 'Quotation', icon: 'format-quote-close-outline' },
  { name: 'Invoices', icon: 'receipt' },
  { name: 'Inventory', icon: 'package-variant-closed' },
  { name: 'Employees', icon: 'account-tie-outline' },
  { name: 'Tasks', icon: 'format-list-checks' },
  { name: 'Expenses', icon: 'cash-multiple' },
  { name: 'Tax Reminder', icon: 'calendar-alert' },
];

const DashboardScreen = () => {
  const theme = useTheme();

  return (
    <ScrollView style={styles.container}>
      {/* Quick Actions Section */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Quick Actions</Title>
        <View style={styles.quickActionsGrid}>
          {QUICK_ACTIONS.map((feature) => (
            <Card key={feature.name} style={styles.quickCard}>
              <TouchableOpacity
                style={styles.touchable}
                onPress={() => console.log(`Pressed ${feature.name}`)}
              >
                <Icon name={feature.icon} size={32} color={theme.colors.primary} />
                <Text style={styles.cardText}>{feature.name}</Text>
              </TouchableOpacity>
            </Card>
          ))}
        </View>
      </View>

      {/* All Modules Section */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>All Modules</Title>
        <View style={styles.grid}>
          {ALL_FEATURES.map((feature) => (
            <Card key={feature.name} style={styles.card}>
              <TouchableOpacity
                style={styles.touchable}
                onPress={() => console.log(`Pressed ${feature.name}`)}
              >
                <Icon name={feature.icon} size={30} color={theme.colors.primary} />
                <Text style={styles.cardText}>{feature.name}</Text>
              </TouchableOpacity>
            </Card>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  quickCard: {
    width: '23%',
    height: 100,
  },
  card: {
    width: '30%',
    height: 110,
    marginBottom: 10,
  },
  touchable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  cardText: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '500',
  },
});

export default DashboardScreen;