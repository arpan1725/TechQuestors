import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');

const DashboardScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Mock data for charts
  const healthMetrics = {
    totalReports: 1248,
    activeCases: 67,
    recovered: 1156,
    highRiskAreas: 12,
  };

  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [15, 23, 18, 31, 28, 22, 19],
      color: (opacity = 1) => `rgba(46, 139, 87, ${opacity})`,
      strokeWidth: 3,
    }],
  };

  const diseaseDistribution = [
    {
      name: 'Diarrhea',
      population: 45,
      color: '#FF6B35',
      legendFontColor: '#2C3E50',
      legendFontSize: 12,
    },
    {
      name: 'Cholera',
      population: 25,
      color: '#4169E1',
      legendFontColor: '#2C3E50',
      legendFontSize: 12,
    },
    {
      name: 'Typhoid',
      population: 20,
      color: '#F39C12',
      legendFontColor: '#2C3E50',
      legendFontSize: 12,
    },
    {
      name: 'Hepatitis A',
      population: 10,
      color: '#E74C3C',
      legendFontColor: '#2C3E50',
      legendFontSize: 12,
    },
  ];

  const waterQualityData = {
    labels: ['pH', 'Turbidity', 'Bacteria', 'Chlorine'],
    datasets: [{
      data: [85, 70, 60, 90],
    }],
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const MetricCard = ({ title, value, icon, color, trend }) => (
    <Animatable.View animation="fadeInUp" duration={800} style={[styles.metricCard, shadows.medium]}>
      <View style={styles.metricHeader}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>
        {trend && (
          <View style={styles.trendContainer}>
            <Ionicons 
              name={trend > 0 ? 'trending-up' : 'trending-down'} 
              size={16} 
              color={trend > 0 ? theme.colors.success : theme.colors.error} 
            />
            <Text style={[styles.trendText, { color: trend > 0 ? theme.colors.success : theme.colors.error }]}>
              {Math.abs(trend)}%
            </Text>
          </View>
        )}
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricTitle}>{title}</Text>
    </Animatable.View>
  );

  const ChartCard = ({ title, children }) => (
    <Animatable.View animation="fadeInUp" duration={1000} style={[styles.chartCard, shadows.medium]}>
      <Text style={styles.chartTitle}>{title}</Text>
      {children}
    </Animatable.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Health Dashboard</Text>
          <Text style={styles.headerSubtitle}>Northeast India Health Monitor</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
            <Ionicons name="refresh" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Metrics */}
        <View style={styles.metricsContainer}>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Total Reports"
              value={healthMetrics.totalReports.toLocaleString()}
              icon="document-text"
              color={theme.colors.primary}
              trend={12}
            />
            <MetricCard
              title="Active Cases"
              value={healthMetrics.activeCases}
              icon="medical"
              color={theme.colors.error}
              trend={-5}
            />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Recovered"
              value={healthMetrics.recovered.toLocaleString()}
              icon="checkmark-circle"
              color={theme.colors.success}
              trend={8}
            />
            <MetricCard
              title="High Risk Areas"
              value={healthMetrics.highRiskAreas}
              icon="warning"
              color={theme.colors.warning}
              trend={-2}
            />
          </View>
        </View>

        {/* Disease Trends Chart */}
        <ChartCard title="Weekly Disease Reports">
          <LineChart
            data={weeklyData}
            width={screenWidth - 64}
            height={220}
            chartConfig={{
              backgroundColor: theme.colors.background,
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(46, 139, 87, ${opacity})`,
              style: {
                borderRadius: 16,
              },
            }}
            bezier
            style={styles.chart}
          />
        </ChartCard>

        {/* Disease Distribution */}
        <ChartCard title="Disease Distribution">
          <PieChart
            data={diseaseDistribution}
            width={screenWidth - 64}
            height={220}
            chartConfig={{
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            style={styles.chart}
          />
        </ChartCard>

        {/* Water Quality Status */}
        <ChartCard title="Water Quality Indicators">
          <BarChart
            data={waterQualityData}
            width={screenWidth - 64}
            height={220}
            yAxisLabel=""
            yAxisSuffix="%"
            chartConfig={{
              backgroundColor: theme.colors.background,
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(65, 105, 225, ${opacity})`,
              style: {
                borderRadius: 16,
              },
            }}
            style={styles.chart}
          />
        </ChartCard>

        {/* Quick Actions */}
        <View style={[styles.quickActions, shadows.medium]}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}>
              <Ionicons name="add-circle" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>New Report</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.secondary }]}>
              <Ionicons name="water" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>Water Test</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.warning }]}>
              <Ionicons name="alert-circle" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>Send Alert</Text>
            </TouchableOpacity>
          </View>
        </View>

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
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
    position: 'absolute',
    top: 30,
    left: 0,
  },
  refreshButton: {
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  metricsContainer: {
    marginTop: -spacing.lg,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  metricCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    flex: 0.48,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
  },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.md,
  },
  chart: {
    borderRadius: theme.roundness,
  },
  quickActions: {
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
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 0.3,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: theme.roundness,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  bottomPadding: {
    height: spacing.xl,
  },
});

export default DashboardScreen;