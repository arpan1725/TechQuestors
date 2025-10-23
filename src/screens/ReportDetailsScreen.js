import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const ReportDetailsScreen = ({ route, navigation }) => {
  const { report } = route.params || {};

  // Mock data if no report provided
  const mockReport = {
    patientName: 'Ram Kumar',
    age: '35',
    symptoms: ['Diarrhea', 'Fever', 'Vomiting'],
    location: 'Majuli Island, Assam',
    images: [
      { uri: 'https://via.placeholder.com/200x150/FF6B35/FFFFFF?text=Symptom+Photo', id: 1 },
      { uri: 'https://via.placeholder.com/200x150/4169E1/FFFFFF?text=Environment', id: 2 },
    ],
    reporterName: 'Priya Devi',
    reporterRole: 'asha',
    timestamp: new Date().toISOString(),
    additionalNotes: 'Patient reports severe dehydration. Has not been able to keep fluids down for 2 days. Local water source appears contaminated.',
    status: 'pending',
    priority: 'high',
  };

  const reportData = report || mockReport;

  const getRoleLabel = (role) => {
    const roles = {
      asha: 'ASHA Worker',
      volunteer: 'Community Volunteer',
      official: 'Health Official',
      doctor: 'Doctor',
      nurse: 'Nurse',
    };
    return roles[role] || role;
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pending':
        return { color: theme.colors.warning, backgroundColor: theme.colors.warning + '20', label: 'Pending Review' };
      case 'reviewing':
        return { color: theme.colors.info, backgroundColor: theme.colors.info + '20', label: 'Under Review' };
      case 'completed':
        return { color: theme.colors.success, backgroundColor: theme.colors.success + '20', label: 'Completed' };
      case 'urgent':
        return { color: theme.colors.error, backgroundColor: theme.colors.error + '20', label: 'Urgent' };
      default:
        return { color: theme.colors.placeholder, backgroundColor: theme.colors.light, label: 'Unknown' };
    }
  };

  const getPriorityConfig = (priority) => {
    switch (priority) {
      case 'high':
        return { color: theme.colors.error, icon: 'alert-circle' };
      case 'medium':
        return { color: theme.colors.warning, icon: 'warning' };
      case 'low':
        return { color: theme.colors.success, icon: 'checkmark-circle' };
      default:
        return { color: theme.colors.placeholder, icon: 'information-circle' };
    }
  };

  const statusConfig = getStatusConfig(reportData.status);
  const priorityConfig = getPriorityConfig(reportData.priority);

  const ImageThumbnail = ({ item }) => (
    <TouchableOpacity
      style={styles.imageThumbnail}
      onPress={() => navigation.navigate('ImageGallery', { images: reportData.images })}
    >
      <Image source={{ uri: item.uri }} style={styles.thumbnailImage} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Details</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status and Priority */}
        <Animatable.View animation="fadeInUp" duration={600} style={[styles.statusCard, shadows.medium]}>
          <View style={styles.statusContainer}>
            <View style={[styles.statusBadge, { backgroundColor: statusConfig.backgroundColor }]}>
              <Text style={[styles.statusText, { color: statusConfig.color }]}>{statusConfig.label}</Text>
            </View>
            <View style={styles.priorityContainer}>
              <Ionicons name={priorityConfig.icon} size={16} color={priorityConfig.color} />
              <Text style={[styles.priorityText, { color: priorityConfig.color }]}>
                {reportData.priority?.toUpperCase()} PRIORITY
              </Text>
            </View>
          </View>
          <Text style={styles.reportId}>Report ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</Text>
          <Text style={styles.reportDate}>
            Submitted: {new Date(reportData.timestamp).toLocaleString()}
          </Text>
        </Animatable.View>

        {/* Patient Information */}
        <Animatable.View animation="fadeInUp" duration={800} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Patient Information</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Ionicons name="person" size={20} color={theme.colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Name</Text>
                <Text style={styles.infoValue}>{reportData.patientName}</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="calendar" size={20} color={theme.colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Age</Text>
                <Text style={styles.infoValue}>{reportData.age} years</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="location" size={20} color={theme.colors.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Location</Text>
                <Text style={styles.infoValue}>{reportData.location}</Text>
              </View>
            </View>
          </View>
        </Animatable.View>

        {/* Symptoms */}
        <Animatable.View animation="fadeInUp" duration={1000} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Reported Symptoms</Text>
          <View style={styles.symptomsContainer}>
            {reportData.symptoms?.map((symptom, index) => (
              <View key={index} style={styles.symptomChip}>
                <Ionicons name="medical" size={14} color={theme.colors.error} />
                <Text style={styles.symptomText}>{symptom}</Text>
              </View>
            ))}
          </View>
          {reportData.additionalNotes && (
            <View style={styles.notesContainer}>
              <Text style={styles.notesLabel}>Additional Notes:</Text>
              <Text style={styles.notesText}>{reportData.additionalNotes}</Text>
            </View>
          )}
        </Animatable.View>

        {/* Reporter Information */}
        <Animatable.View animation="fadeInUp" duration={1200} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Reported By</Text>
          <View style={styles.reporterInfo}>
            <View style={styles.reporterIcon}>
              <Ionicons name="person-circle" size={40} color={theme.colors.primary} />
            </View>
            <View style={styles.reporterDetails}>
              <Text style={styles.reporterName}>{reportData.reporterName}</Text>
              <Text style={styles.reporterRole}>{getRoleLabel(reportData.reporterRole)}</Text>
            </View>
          </View>
        </Animatable.View>

        {/* Supporting Images */}
        {reportData.images && reportData.images.length > 0 && (
          <Animatable.View animation="fadeInUp" duration={1400} style={[styles.section, shadows.medium]}>
            <View style={styles.imagesHeader}>
              <Text style={styles.sectionTitle}>Supporting Images ({reportData.images.length})</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('ImageGallery', { images: reportData.images })}
              >
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={reportData.images}
              renderItem={({ item }) => <ImageThumbnail item={item} />}
              keyExtractor={(item, index) => item.id?.toString() || index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.imagesList}
            />
          </Animatable.View>
        )}

        {/* Actions */}
        <Animatable.View animation="fadeInUp" duration={1600} style={[styles.actionsSection, shadows.medium]}>
          <Text style={styles.sectionTitle}>Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.success }]}>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Mark as Reviewed</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.warning }]}>
              <Ionicons name="alert-circle" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Escalate</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.info }]}>
              <Ionicons name="chatbubble" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Contact Reporter</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.secondary }]}>
              <Ionicons name="medical" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Send Medical Team</Text>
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
    backgroundColor: theme.colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    marginRight: spacing.md,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  shareButton: {
    padding: spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  statusCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginTop: -spacing.lg,
    marginBottom: spacing.md,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  reportId: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 2,
  },
  reportDate: {
    fontSize: 12,
    color: theme.colors.placeholder,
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
  infoGrid: {
    gap: spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoContent: {
    marginLeft: spacing.md,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  symptomsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  symptomChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.error + '10',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    margin: 2,
  },
  symptomText: {
    fontSize: 14,
    color: theme.colors.error,
    marginLeft: 4,
    fontWeight: '500',
  },
  notesContainer: {
    backgroundColor: theme.colors.light,
    padding: spacing.md,
    borderRadius: theme.roundness,
  },
  notesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  notesText: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
  },
  reporterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reporterIcon: {
    marginRight: spacing.md,
  },
  reporterDetails: {
    flex: 1,
  },
  reporterName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 2,
  },
  reporterRole: {
    fontSize: 14,
    color: theme.colors.placeholder,
  },
  imagesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  viewAllText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  imagesList: {
    marginVertical: spacing.sm,
  },
  imageThumbnail: {
    marginRight: spacing.sm,
  },
  thumbnailImage: {
    width: 80,
    height: 80,
    borderRadius: theme.roundness,
  },
  actionsSection: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: theme.roundness,
    marginBottom: spacing.sm,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: spacing.sm,
    textAlign: 'center',
  },
  bottomPadding: {
    height: spacing.xl,
  },
});

export default ReportDetailsScreen;