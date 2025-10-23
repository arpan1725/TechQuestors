import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const ProfileScreen = () => {
  const [userInfo, setUserInfo] = useState({
    name: 'Dr. Priya Sharma',
    role: 'District Health Officer',
    location: 'Majuli Island, Assam',
    phone: '+91 98765 43210',
    email: 'priya.sharma@health.assam.gov.in',
    organization: 'Assam Health Department',
    licenseNumber: 'AHD-2023-001',
  });

  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    smsAlerts: false,
    dataSharing: true,
    locationServices: true,
    offlineMode: false,
  });

  const [isEditing, setIsEditing] = useState(false);

  const stats = {
    reportsSubmitted: 247,
    casesResolved: 189,
    alertsSent: 56,
    communitiesServed: 12,
  };

  const recentActivity = [
    {
      id: 1,
      type: 'report',
      title: 'Health Report Submitted',
      description: 'Cholera case reported in Kamalabari',
      timestamp: '2 hours ago',
      icon: 'document-text',
      color: theme.colors.primary,
    },
    {
      id: 2,
      type: 'alert',
      title: 'Alert Sent',
      description: 'Water contamination warning issued',
      timestamp: '5 hours ago',
      icon: 'warning',
      color: theme.colors.warning,
    },
    {
      id: 3,
      type: 'review',
      title: 'Report Reviewed',
      description: 'Approved medical team deployment',
      timestamp: '1 day ago',
      icon: 'checkmark-circle',
      color: theme.colors.success,
    },
  ];

  const achievements = [
    {
      id: 1,
      title: 'Quick Responder',
      description: 'Responded to 50+ alerts within 1 hour',
      icon: 'flash',
      color: theme.colors.warning,
      earned: true,
    },
    {
      id: 2,
      title: 'Health Hero',
      description: 'Submitted 200+ health reports',
      icon: 'medal',
      color: theme.colors.primary,
      earned: true,
    },
    {
      id: 3,
      title: 'Community Guardian',
      description: 'Served 10+ communities',
      icon: 'shield-checkmark',
      color: theme.colors.success,
      earned: true,
    },
    {
      id: 4,
      title: 'Data Champion',
      description: 'Maintain 99% data accuracy',
      icon: 'analytics',
      color: theme.colors.info,
      earned: false,
    },
  ];

  const updateProfile = () => {
    Alert.alert('Profile Updated', 'Your profile information has been updated successfully.');
    setIsEditing(false);
  };

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const StatCard = ({ title, value, icon, color }) => (
    <Animatable.View animation="fadeInUp" duration={600} style={[styles.statCard, shadows.medium]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </Animatable.View>
  );

  const ActivityItem = ({ item }) => (
    <View style={styles.activityItem}>
      <View style={[styles.activityIcon, { backgroundColor: item.color + '20' }]}>
        <Ionicons name={item.icon} size={16} color={item.color} />
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{item.title}</Text>
        <Text style={styles.activityDescription}>{item.description}</Text>
        <Text style={styles.activityTime}>{item.timestamp}</Text>
      </View>
    </View>
  );

  const AchievementBadge = ({ achievement }) => (
    <View style={[
      styles.achievementBadge,
      { opacity: achievement.earned ? 1 : 0.5 }
    ]}>
      <View style={[styles.achievementIcon, { backgroundColor: achievement.color + '20' }]}>
        <Ionicons 
          name={achievement.earned ? achievement.icon : 'lock-closed'} 
          size={20} 
          color={achievement.earned ? achievement.color : theme.colors.placeholder} 
        />
      </View>
      <Text style={styles.achievementTitle}>{achievement.title}</Text>
      <Text style={styles.achievementDescription}>{achievement.description}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.profileHeader}>
          <Image
            source={{ uri: 'https://via.placeholder.com/100x100/2E8B57/FFFFFF?text=PS' }}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userInfo.name}</Text>
            <Text style={styles.profileRole}>{userInfo.role}</Text>
            <Text style={styles.profileLocation}>{userInfo.location}</Text>
          </View>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => setIsEditing(!isEditing)}
          >
            <Ionicons name={isEditing ? "checkmark" : "pencil"} size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Statistics */}
        <View style={styles.statsContainer}>
          <StatCard
            title="Reports Submitted"
            value={stats.reportsSubmitted}
            icon="document-text"
            color={theme.colors.primary}
          />
          <StatCard
            title="Cases Resolved"
            value={stats.casesResolved}
            icon="checkmark-circle"
            color={theme.colors.success}
          />
          <StatCard
            title="Alerts Sent"
            value={stats.alertsSent}
            icon="warning"
            color={theme.colors.warning}
          />
          <StatCard
            title="Communities Served"
            value={stats.communitiesServed}
            icon="people"
            color={theme.colors.info}
          />
        </View>

        {/* Profile Information */}
        <Animatable.View animation="fadeInUp" duration={800} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Full Name</Text>
            {isEditing ? (
              <TextInput
                style={styles.editInput}
                value={userInfo.name}
                onChangeText={(text) => setUserInfo(prev => ({ ...prev, name: text }))}
              />
            ) : (
              <Text style={styles.infoValue}>{userInfo.name}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Organization</Text>
            {isEditing ? (
              <TextInput
                style={styles.editInput}
                value={userInfo.organization}
                onChangeText={(text) => setUserInfo(prev => ({ ...prev, organization: text }))}
              />
            ) : (
              <Text style={styles.infoValue}>{userInfo.organization}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            {isEditing ? (
              <TextInput
                style={styles.editInput}
                value={userInfo.phone}
                onChangeText={(text) => setUserInfo(prev => ({ ...prev, phone: text }))}
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.infoValue}>{userInfo.phone}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Email</Text>
            {isEditing ? (
              <TextInput
                style={styles.editInput}
                value={userInfo.email}
                onChangeText={(text) => setUserInfo(prev => ({ ...prev, email: text }))}
                keyboardType="email-address"
              />
            ) : (
              <Text style={styles.infoValue}>{userInfo.email}</Text>
            )}
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>License Number</Text>
            <Text style={styles.infoValue}>{userInfo.licenseNumber}</Text>
          </View>

          {isEditing && (
            <TouchableOpacity style={styles.updateButton} onPress={updateProfile}>
              <Text style={styles.updateButtonText}>Update Profile</Text>
            </TouchableOpacity>
          )}
        </Animatable.View>

        {/* App Settings */}
        <Animatable.View animation="fadeInUp" duration={1000} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          
          {Object.entries(settings).map(([key, value]) => (
            <View key={key} style={styles.settingItem}>
              <Text style={styles.settingLabel}>
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </Text>
              <Switch
                value={value}
                onValueChange={() => toggleSetting(key)}
                thumbColor={value ? theme.colors.primary : '#f4f3f4'}
                trackColor={{ false: '#767577', true: theme.colors.primary + '40' }}
              />
            </View>
          ))}
        </Animatable.View>

        {/* Recent Activity */}
        <Animatable.View animation="fadeInUp" duration={1200} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {recentActivity.map((item) => (
            <ActivityItem key={item.id} item={item} />
          ))}
        </Animatable.View>

        {/* Achievements */}
        <Animatable.View animation="fadeInUp" duration={1400} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <AchievementBadge key={achievement.id} achievement={achievement} />
            ))}
          </View>
        </Animatable.View>

        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" duration={1600} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: theme.colors.primary }]}>
              <Ionicons name="download" size={20} color="#fff" />
              <Text style={styles.quickActionText}>Export Data</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: theme.colors.secondary }]}>
              <Ionicons name="sync" size={20} color="#fff" />
              <Text style={styles.quickActionText}>Sync Data</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: theme.colors.warning }]}>
              <Ionicons name="help-circle" size={20} color="#fff" />
              <Text style={styles.quickActionText}>Help & Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickActionButton, { backgroundColor: theme.colors.error }]}>
              <Ionicons name="log-out" size={20} color="#fff" />
              <Text style={styles.quickActionText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        </Animatable.View>

        <View style={styles.bottomPadding} />
      </ScrollView>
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 2,
  },
  profileLocation: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.7,
  },
  editButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: spacing.sm,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: -spacing.lg,
    marginBottom: spacing.md,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    width: '48%',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: theme.colors.placeholder,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.md,
  },
  infoItem: {
    marginBottom: spacing.md,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.placeholder,
    marginBottom: spacing.sm,
  },
  infoValue: {
    fontSize: 16,
    color: theme.colors.text,
  },
  editInput: {
    borderWidth: 1,
    borderColor: theme.colors.light,
    borderRadius: theme.roundness,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  updateButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: spacing.md,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.light,
  },
  settingLabel: {
    fontSize: 16,
    color: theme.colors.text,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.light,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 10,
    color: theme.colors.placeholder,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementBadge: {
    width: '48%',
    backgroundColor: theme.colors.light,
    padding: spacing.md,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  achievementTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 10,
    color: theme.colors.placeholder,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: theme.roundness,
    marginBottom: spacing.sm,
  },
  quickActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  bottomPadding: {
    height: spacing.xl,
  },
});

export default ProfileScreen;