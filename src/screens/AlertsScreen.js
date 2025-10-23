import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  FlatList,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const AlertsScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock alerts data
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'outbreak',
      severity: 'high',
      title: 'Cholera Outbreak Alert',
      message: 'Potential cholera outbreak detected in Majuli Island. 15 cases reported in last 48 hours.',
      location: 'Majuli Island, Assam',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false,
      actions: ['Contact Health Officials', 'View Details', 'Share Alert'],
    },
    {
      id: 2,
      type: 'water',
      severity: 'medium',
      title: 'Water Contamination Warning',
      message: 'High bacteria levels detected in community well. Boil water before consumption.',
      location: 'Karbi Anglong, Assam',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      read: true,
      actions: ['Find Alternative Source', 'Report Issue', 'View Test Results'],
    },
    {
      id: 3,
      type: 'health',
      severity: 'low',
      title: 'Health Advisory',
      message: 'Monsoon season approaching. Take preventive measures against water-borne diseases.',
      location: 'Northeast Region',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      read: true,
      actions: ['View Guidelines', 'Download Resources'],
    },
    {
      id: 4,
      type: 'system',
      severity: 'low',
      title: 'System Maintenance',
      message: 'IoT sensors will undergo maintenance on Sunday 2:00 AM - 4:00 AM.',
      location: 'System Wide',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      read: true,
      actions: ['Schedule Reminder'],
    },
    {
      id: 5,
      type: 'outbreak',
      severity: 'medium',
      title: 'Diarrhea Cases Increase',
      message: '8 new diarrhea cases reported. Monitor situation closely.',
      location: 'Imphal, Manipur',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      read: false,
      actions: ['Contact ASHA Workers', 'Send Medical Team', 'View Reports'],
    },
  ]);

  const categories = [
    { key: 'all', label: 'All Alerts', icon: 'notifications' },
    { key: 'outbreak', label: 'Disease Outbreaks', icon: 'medical' },
    { key: 'water', label: 'Water Quality', icon: 'water' },
    { key: 'health', label: 'Health Advisory', icon: 'information-circle' },
    { key: 'system', label: 'System', icon: 'settings' },
  ];

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'high':
        return { color: theme.colors.error, backgroundColor: theme.colors.error + '10', icon: 'alert-circle' };
      case 'medium':
        return { color: theme.colors.warning, backgroundColor: theme.colors.warning + '10', icon: 'warning' };
      case 'low':
        return { color: theme.colors.info, backgroundColor: theme.colors.info + '10', icon: 'information-circle' };
      default:
        return { color: theme.colors.placeholder, backgroundColor: theme.colors.light, icon: 'notifications' };
    }
  };

  const getTypeConfig = (type) => {
    switch (type) {
      case 'outbreak':
        return { icon: 'medical', color: theme.colors.error };
      case 'water':
        return { icon: 'water', color: theme.colors.secondary };
      case 'health':
        return { icon: 'heart', color: theme.colors.success };
      case 'system':
        return { icon: 'settings', color: theme.colors.placeholder };
      default:
        return { icon: 'notifications', color: theme.colors.primary };
    }
  };

  const filteredAlerts = selectedCategory === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === selectedCategory);

  const unreadCount = alerts.filter(alert => !alert.read).length;

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const markAsRead = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
  };

  const dismissAlert = (alertId) => {
    Alert.alert(
      'Dismiss Alert',
      'Are you sure you want to dismiss this alert?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Dismiss', 
          style: 'destructive',
          onPress: () => setAlerts(alerts.filter(alert => alert.id !== alertId))
        }
      ]
    );
  };

  const handleAlertAction = (action, alert) => {
    Alert.alert('Action Selected', `${action} for: ${alert.title}`);
  };

  const CategoryButton = ({ category, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        isSelected && styles.selectedCategoryButton
      ]}
      onPress={onPress}
    >
      <Ionicons 
        name={category.icon} 
        size={20} 
        color={isSelected ? '#fff' : theme.colors.placeholder} 
      />
      <Text style={[
        styles.categoryButtonText,
        isSelected && styles.selectedCategoryButtonText
      ]}>
        {category.label}
      </Text>
    </TouchableOpacity>
  );

  const AlertItem = ({ alert, index }) => {
    const severityConfig = getSeverityConfig(alert.severity);
    const typeConfig = getTypeConfig(alert.type);
    
    return (
      <Animatable.View 
        animation="fadeInUp" 
        duration={600} 
        delay={index * 100}
        style={[
          styles.alertItem, 
          shadows.medium,
          !alert.read && styles.unreadAlert
        ]}
      >
        <TouchableOpacity onPress={() => markAsRead(alert.id)}>
          <View style={styles.alertHeader}>
            <View style={styles.alertTypeContainer}>
              <View style={[styles.alertTypeIcon, { backgroundColor: typeConfig.color + '20' }]}>
                <Ionicons name={typeConfig.icon} size={20} color={typeConfig.color} />
              </View>
              <View style={styles.alertInfo}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                <Text style={styles.alertLocation}>{alert.location}</Text>
              </View>
            </View>
            <View style={styles.alertMeta}>
              <View style={[styles.severityBadge, { backgroundColor: severityConfig.backgroundColor }]}>
                <Ionicons name={severityConfig.icon} size={12} color={severityConfig.color} />
                <Text style={[styles.severityText, { color: severityConfig.color }]}>
                  {alert.severity.toUpperCase()}
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.dismissButton}
                onPress={() => dismissAlert(alert.id)}
              >
                <Ionicons name="close" size={16} color={theme.colors.placeholder} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.alertMessage}>{alert.message}</Text>
          
          <View style={styles.alertFooter}>
            <Text style={styles.alertTimestamp}>
              {alert.timestamp.toLocaleString()}
            </Text>
            {!alert.read && <View style={styles.unreadIndicator} />}
          </View>

          <View style={styles.alertActions}>
            {alert.actions.map((action, actionIndex) => (
              <TouchableOpacity
                key={actionIndex}
                style={styles.actionButton}
                onPress={() => handleAlertAction(action, alert)}
              >
                <Text style={styles.actionButtonText}>{action}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Animatable.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.accent, theme.colors.warning]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Health Alerts</Text>
            <Text style={styles.headerSubtitle}>
              {unreadCount} unread alerts • {alerts.length} total
            </Text>
          </View>
          <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
            <Ionicons name="refresh" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Category Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <CategoryButton
              key={category.key}
              category={category}
              isSelected={selectedCategory === category.key}
              onPress={() => setSelectedCategory(category.key)}
            />
          ))}
        </ScrollView>

        {/* Emergency Actions */}
        <Animatable.View animation="fadeInUp" duration={600} style={[styles.emergencyCard, shadows.medium]}>
          <Text style={styles.emergencyTitle}>Emergency Actions</Text>
          <View style={styles.emergencyButtons}>
            <TouchableOpacity style={[styles.emergencyButton, { backgroundColor: theme.colors.error }]}>
              <Ionicons name="call" size={20} color="#fff" />
              <Text style={styles.emergencyButtonText}>Emergency Hotline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.emergencyButton, { backgroundColor: theme.colors.warning }]}>
              <Ionicons name="megaphone" size={20} color="#fff" />
              <Text style={styles.emergencyButtonText}>Broadcast Alert</Text>
            </TouchableOpacity>
          </View>
        </Animatable.View>

        {/* Alerts List */}
        <FlatList
          data={filteredAlerts}
          renderItem={({ item, index }) => <AlertItem alert={item} index={index} />}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="notifications-off" size={64} color={theme.colors.placeholder} />
              <Text style={styles.emptyTitle}>No alerts</Text>
              <Text style={styles.emptySubtitle}>
                {selectedCategory === 'all' 
                  ? 'All clear! No health alerts at the moment.' 
                  : `No ${categories.find(c => c.key === selectedCategory)?.label.toLowerCase()} alerts.`
                }
              </Text>
            </View>
          }
          contentContainerStyle={filteredAlerts.length === 0 && styles.emptyListContainer}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    marginTop: 4,
  },
  refreshButton: {
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  content: {
    flex: 1,
  },
  categoriesContainer: {
    marginTop: -spacing.lg,
    marginBottom: spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: spacing.md,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.sm,
    ...shadows.small,
  },
  selectedCategoryButton: {
    backgroundColor: theme.colors.primary,
  },
  categoryButtonText: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginLeft: spacing.sm,
    fontWeight: '500',
  },
  selectedCategoryButtonText: {
    color: '#fff',
  },
  emergencyCard: {
    backgroundColor: '#fff',
    marginHorizontal: spacing.md,
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  emergencyButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  emergencyButton: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: theme.roundness,
  },
  emergencyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  alertItem: {
    backgroundColor: '#fff',
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: theme.roundness,
    padding: spacing.md,
  },
  unreadAlert: {
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  alertTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  alertTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  alertInfo: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  alertLocation: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  alertMeta: {
    alignItems: 'flex-end',
  },
  severityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 12,
    marginBottom: spacing.sm,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
  dismissButton: {
    padding: 4,
  },
  alertMessage: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  alertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  alertTimestamp: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },
  alertActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
  },
  actionButton: {
    backgroundColor: theme.colors.light,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 16,
    marginRight: spacing.sm,
    marginBottom: 4,
  },
  actionButtonText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  emptyListContainer: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.placeholder,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default AlertsScreen;