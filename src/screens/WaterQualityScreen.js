import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  Switch,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ProgressChart, BarChart } from 'react-native-chart-kit';
import * as Animatable from 'react-native-animatable';
import * as ImagePicker from 'expo-image-picker';

import { theme, spacing, shadows } from '../theme/theme';

const WaterQualityScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [testLocation, setTestLocation] = useState('');
  const [pH, setPH] = useState('');
  const [turbidity, setTurbidity] = useState('');
  const [chlorine, setChlorine] = useState('');
  const [bacteria, setBacteria] = useState('');
  const [temperature, setTemperature] = useState('');
  const [waterImages, setWaterImages] = useState([]);

  // Mock IoT sensor data
  const [sensorData, setSensorData] = useState({
    pH: 7.2,
    turbidity: 15,
    chlorine: 0.8,
    bacteria: 25,
    temperature: 24.5,
    lastUpdated: new Date(),
  });

  // Water quality thresholds
  const qualityThresholds = {
    pH: { min: 6.5, max: 8.5, unit: '' },
    turbidity: { min: 0, max: 5, unit: 'NTU' },
    chlorine: { min: 0.2, max: 1.0, unit: 'mg/L' },
    bacteria: { min: 0, max: 10, unit: 'CFU/100ml' },
    temperature: { min: 15, max: 30, unit: '°C' },
  };

  // Calculate water quality score
  const calculateQualityScore = (data) => {
    let totalScore = 0;
    let parameterCount = 0;

    Object.keys(qualityThresholds).forEach(param => {
      if (data[param] !== undefined) {
        const value = data[param];
        const threshold = qualityThresholds[param];
        let score = 0;

        if (param === 'pH') {
          score = value >= threshold.min && value <= threshold.max ? 100 : 50;
        } else if (param === 'turbidity' || param === 'bacteria') {
          score = value <= threshold.max ? 100 : Math.max(0, 100 - ((value - threshold.max) / threshold.max) * 100);
        } else {
          score = value >= threshold.min && value <= threshold.max ? 100 : 
                 value < threshold.min ? (value / threshold.min) * 100 : 
                 Math.max(0, 100 - ((value - threshold.max) / threshold.max) * 100);
        }

        totalScore += score;
        parameterCount++;
      }
    });

    return parameterCount > 0 ? Math.round(totalScore / parameterCount) : 0;
  };

  const overallScore = calculateQualityScore(sensorData);

  const getQualityStatus = (score) => {
    if (score >= 80) return { text: 'Excellent', color: theme.colors.success };
    if (score >= 60) return { text: 'Good', color: theme.colors.info };
    if (score >= 40) return { text: 'Fair', color: theme.colors.warning };
    return { text: 'Poor', color: theme.colors.error };
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate fetching new sensor data
    setTimeout(() => {
      setSensorData({
        ...sensorData,
        pH: 6.8 + Math.random() * 1.4,
        turbidity: Math.random() * 20,
        chlorine: 0.2 + Math.random() * 0.8,
        bacteria: Math.random() * 50,
        temperature: 20 + Math.random() * 15,
        lastUpdated: new Date(),
      });
      setRefreshing(false);
    }, 2000);
  }, []);

  const submitManualData = () => {
    if (!testLocation || !pH || !turbidity || !chlorine || !bacteria) {
      Alert.alert('Missing Data', 'Please fill in all required fields.');
      return;
    }

    const manualData = {
      pH: parseFloat(pH),
      turbidity: parseFloat(turbidity),
      chlorine: parseFloat(chlorine),
      bacteria: parseFloat(bacteria),
      temperature: temperature ? parseFloat(temperature) : null,
    };

    const score = calculateQualityScore(manualData);
    
    Alert.alert(
      'Test Submitted',
      `Water quality test submitted for ${testLocation}. Quality Score: ${score}%`,
      [{ text: 'OK', onPress: resetForm }]
    );
  };

  const resetForm = () => {
    setTestLocation('');
    setPH('');
    setTurbidity('');
    setChlorine('');
    setBacteria('');
    setTemperature('');
    setWaterImages([]);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setWaterImages([...waterImages, result.assets[0]]);
    }
  };

  const ParameterCard = ({ title, value, unit, status, icon }) => (
    <Animatable.View animation="fadeInUp" duration={600} style={[styles.parameterCard, shadows.medium]}>
      <View style={styles.parameterHeader}>
        <View style={[styles.parameterIcon, { backgroundColor: status.color + '20' }]}>
          <Ionicons name={icon} size={20} color={status.color} />
        </View>
        <View style={[styles.statusIndicator, { backgroundColor: status.color }]} />
      </View>
      <Text style={styles.parameterValue}>{value}{unit}</Text>
      <Text style={styles.parameterTitle}>{title}</Text>
      <Text style={[styles.parameterStatus, { color: status.color }]}>{status.text}</Text>
    </Animatable.View>
  );

  const qualityStatus = getQualityStatus(overallScore);

  const chartData = {
    labels: ['pH', 'Turbidity', 'Chlorine', 'Bacteria', 'Temp'],
    datasets: [{
      data: [
        (sensorData.pH / 8.5) * 100,
        Math.max(0, 100 - (sensorData.turbidity / 5) * 100),
        (sensorData.chlorine / 1.0) * 100,
        Math.max(0, 100 - (sensorData.bacteria / 10) * 100),
        (sensorData.temperature / 30) * 100,
      ],
    }],
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.secondary, theme.colors.info]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Water Quality Monitor</Text>
          <Text style={styles.headerSubtitle}>Real-time water testing & IoT sensors</Text>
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
        {/* Overall Quality Score */}
        <Animatable.View animation="fadeInUp" duration={600} style={[styles.scoreCard, shadows.large]}>
          <Text style={styles.scoreTitle}>Overall Water Quality</Text>
          <View style={styles.scoreContainer}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreValue}>{overallScore}%</Text>
              <Text style={[styles.scoreStatus, { color: qualityStatus.color }]}>{qualityStatus.text}</Text>
            </View>
            <View style={styles.lastUpdated}>
              <Ionicons name="time" size={16} color={theme.colors.placeholder} />
              <Text style={styles.lastUpdatedText}>
                Last updated: {sensorData.lastUpdated.toLocaleTimeString()}
              </Text>
            </View>
          </View>
        </Animatable.View>

        {/* Toggle between IoT and Manual Entry */}
        <Animatable.View animation="fadeInUp" duration={800} style={[styles.toggleCard, shadows.medium]}>
          <View style={styles.toggleContainer}>
            <Text style={styles.toggleLabel}>Manual Entry Mode</Text>
            <Switch
              value={isManualEntry}
              onValueChange={setIsManualEntry}
              thumbColor={isManualEntry ? theme.colors.primary : '#f4f3f4'}
              trackColor={{ false: '#767577', true: theme.colors.primary + '40' }}
            />
          </View>
          <Text style={styles.toggleDescription}>
            {isManualEntry ? 'Enter water test results manually' : 'Showing real-time IoT sensor data'}
          </Text>
        </Animatable.View>

        {!isManualEntry ? (
          <>
            {/* Real-time Parameters */}
            <View style={styles.parametersGrid}>
              <ParameterCard
                title="pH Level"
                value={sensorData.pH.toFixed(1)}
                unit=""
                status={getQualityStatus(sensorData.pH >= 6.5 && sensorData.pH <= 8.5 ? 100 : 50)}
                icon="flask"
              />
              <ParameterCard
                title="Turbidity"
                value={sensorData.turbidity.toFixed(1)}
                unit=" NTU"
                status={getQualityStatus(sensorData.turbidity <= 5 ? 100 : 50)}
                icon="eye"
              />
              <ParameterCard
                title="Chlorine"
                value={sensorData.chlorine.toFixed(2)}
                unit=" mg/L"
                status={getQualityStatus(sensorData.chlorine >= 0.2 && sensorData.chlorine <= 1.0 ? 100 : 50)}
                icon="shield-checkmark"
              />
              <ParameterCard
                title="Bacteria"
                value={Math.round(sensorData.bacteria)}
                unit=" CFU"
                status={getQualityStatus(sensorData.bacteria <= 10 ? 100 : 50)}
                icon="bug"
              />
            </View>

            {/* Quality Chart */}
            <Animatable.View animation="fadeInUp" duration={1000} style={[styles.chartCard, shadows.medium]}>
              <Text style={styles.chartTitle}>Parameter Performance</Text>
              <BarChart
                data={chartData}
                width={320}
                height={220}
                yAxisLabel=""
                yAxisSuffix="%"
                chartConfig={{
                  backgroundColor: '#ffffff',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(65, 105, 225, ${opacity})`,
                  style: {
                    borderRadius: 16,
                  },
                }}
                style={styles.chart}
              />
            </Animatable.View>
          </>
        ) : (
          /* Manual Entry Form */
          <Animatable.View animation="fadeInUp" duration={600} style={[styles.manualEntryCard, shadows.medium]}>
            <Text style={styles.sectionTitle}>Manual Water Test Entry</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Test Location *</Text>
              <TextInput
                style={styles.textInput}
                value={testLocation}
                onChangeText={setTestLocation}
                placeholder="Enter location (village, well, pond, etc.)"
                placeholderTextColor={theme.colors.placeholder}
              />
            </View>

            <View style={styles.inputRow}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>pH Level *</Text>
                <TextInput
                  style={styles.textInput}
                  value={pH}
                  onChangeText={setPH}
                  placeholder="6.5-8.5"
                  keyboardType="numeric"
                  placeholderTextColor={theme.colors.placeholder}
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Turbidity (NTU) *</Text>
                <TextInput
                  style={styles.textInput}
                  value={turbidity}
                  onChangeText={setTurbidity}
                  placeholder="0-5"
                  keyboardType="numeric"
                  placeholderTextColor={theme.colors.placeholder}
                />
              </View>
            </View>

            <View style={styles.inputRow}>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Chlorine (mg/L) *</Text>
                <TextInput
                  style={styles.textInput}
                  value={chlorine}
                  onChangeText={setChlorine}
                  placeholder="0.2-1.0"
                  keyboardType="numeric"
                  placeholderTextColor={theme.colors.placeholder}
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.inputLabel}>Bacteria (CFU) *</Text>
                <TextInput
                  style={styles.textInput}
                  value={bacteria}
                  onChangeText={setBacteria}
                  placeholder="0-10"
                  keyboardType="numeric"
                  placeholderTextColor={theme.colors.placeholder}
                />
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Temperature (°C)</Text>
              <TextInput
                style={styles.textInput}
                value={temperature}
                onChangeText={setTemperature}
                placeholder="Optional"
                keyboardType="numeric"
                placeholderTextColor={theme.colors.placeholder}
              />
            </View>

            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
              <Ionicons name="camera" size={24} color={theme.colors.secondary} />
              <Text style={styles.imageButtonText}>Add Water Source Photos</Text>
            </TouchableOpacity>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.submitButton} onPress={submitManualData}>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.submitButtonText}>Submit Test Results</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
                <Text style={styles.resetButtonText}>Reset Form</Text>
              </TouchableOpacity>
            </View>
          </Animatable.View>
        )}

        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" duration={1200} style={[styles.actionsCard, shadows.medium]}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.warning }]}>
              <Ionicons name="alert-circle" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Report Contamination</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.info }]}>
              <Ionicons name="location" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Find Nearest Test Center</Text>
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
  scoreCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.lg,
    marginTop: -spacing.lg,
    marginBottom: spacing.md,
  },
  scoreTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.light,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  scoreStatus: {
    fontSize: 16,
    fontWeight: '600',
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lastUpdatedText: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginLeft: 4,
  },
  toggleCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  toggleDescription: {
    fontSize: 14,
    color: theme.colors.placeholder,
  },
  parametersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  parameterCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    width: '48%',
    marginBottom: spacing.sm,
  },
  parameterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  parameterIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  parameterValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  parameterTitle: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginBottom: 2,
  },
  parameterStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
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
  manualEntryCard: {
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
  inputContainer: {
    marginBottom: spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  halfInput: {
    flex: 0.48,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  textInput: {
    borderWidth: 1,
    borderColor: theme.colors.light,
    borderRadius: theme.roundness,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  imageButton: {
    backgroundColor: theme.colors.light,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: theme.roundness,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: theme.colors.placeholder,
    borderStyle: 'dashed',
  },
  imageButtonText: {
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: spacing.sm,
  },
  buttonContainer: {
    marginTop: spacing.md,
  },
  submitButton: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: theme.roundness,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  resetButton: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  resetButtonText: {
    color: theme.colors.placeholder,
    fontSize: 14,
  },
  actionsCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 0.48,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: theme.roundness,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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

export default WaterQualityScreen;