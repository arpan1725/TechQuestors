import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const HealthReportScreen = ({ navigation }) => {
  const [reportType, setReportType] = useState('symptom');
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [location, setLocation] = useState('');
  const [images, setImages] = useState([]);
  const [reporterName, setReporterName] = useState('');
  const [reporterRole, setReporterRole] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const reporterRoles = [
    { label: 'ASHA Worker', value: 'asha' },
    { label: 'Community Volunteer', value: 'volunteer' },
    { label: 'Health Official', value: 'official' },
    { label: 'Doctor', value: 'doctor' },
    { label: 'Nurse', value: 'nurse' },
  ];

  const symptomsList = [
    'Diarrhea', 'Vomiting', 'Fever', 'Abdominal Pain', 'Dehydration',
    'Nausea', 'Headache', 'Fatigue', 'Loss of Appetite', 'Jaundice'
  ];

  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImages([...images, result.assets[0]]);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImages([...images, result.assets[0]]);
    }
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
  };

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const submitReport = () => {
    if (!patientName || !age || selectedSymptoms.length === 0 || !location || !reporterName || !reporterRole) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }

    Alert.alert(
      'Report Submitted',
      'Health report has been successfully submitted and will be reviewed by health officials.',
      [
        {
          text: 'View Reports',
          onPress: () => navigation.navigate('ReportDetails', {
            report: {
              patientName,
              age,
              symptoms: selectedSymptoms,
              location,
              images,
              reporterName,
              reporterRole,
              timestamp: new Date().toISOString(),
            }
          })
        },
        { text: 'New Report', onPress: resetForm }
      ]
    );
  };

  const resetForm = () => {
    setPatientName('');
    setAge('');
    setSymptoms('');
    setLocation('');
    setImages([]);
    setReporterName('');
    setReporterRole(null);
    setSelectedSymptoms([]);
  };

  const InputField = ({ label, value, onChangeText, placeholder, multiline = false, keyboardType = 'default' }) => (
    <Animatable.View animation="fadeInUp" duration={600} style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={[styles.textInput, multiline && styles.multilineInput]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.placeholder}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        keyboardType={keyboardType}
      />
    </Animatable.View>
  );

  const ImagePreview = ({ item, index }) => (
    <View style={styles.imagePreview}>
      <Image source={{ uri: item.uri }} style={styles.previewImage} />
      <TouchableOpacity
        style={styles.removeImageButton}
        onPress={() => removeImage(index)}
      >
        <Ionicons name="close-circle" size={24} color={theme.colors.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Health Report</Text>
        <Text style={styles.headerSubtitle}>Submit community health data</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Reporter Information */}
        <Animatable.View animation="fadeInUp" duration={600} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Reporter Information</Text>
          
          <InputField
            label="Reporter Name *"
            value={reporterName}
            onChangeText={setReporterName}
            placeholder="Enter your name"
          />

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Role *</Text>
            <DropDownPicker
              open={dropdownOpen}
              value={reporterRole}
              items={reporterRoles}
              setOpen={setDropdownOpen}
              setValue={setReporterRole}
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              textStyle={styles.dropdownText}
              placeholder="Select your role"
            />
          </View>
        </Animatable.View>

        {/* Patient Information */}
        <Animatable.View animation="fadeInUp" duration={800} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Patient Information</Text>
          
          <InputField
            label="Patient Name *"
            value={patientName}
            onChangeText={setPatientName}
            placeholder="Enter patient name"
          />

          <InputField
            label="Age *"
            value={age}
            onChangeText={setAge}
            placeholder="Enter age"
            keyboardType="numeric"
          />

          <InputField
            label="Location *"
            value={location}
            onChangeText={setLocation}
            placeholder="Village/Area name"
          />
        </Animatable.View>

        {/* Symptoms */}
        <Animatable.View animation="fadeInUp" duration={1000} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Symptoms *</Text>
          <Text style={styles.sectionSubtitle}>Select all applicable symptoms</Text>
          
          <View style={styles.symptomsContainer}>
            {symptomsList.map((symptom, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.symptomChip,
                  selectedSymptoms.includes(symptom) && styles.selectedSymptomChip
                ]}
                onPress={() => toggleSymptom(symptom)}
              >
                <Text style={[
                  styles.symptomText,
                  selectedSymptoms.includes(symptom) && styles.selectedSymptomText
                ]}>
                  {symptom}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <InputField
            label="Additional Symptoms/Notes"
            value={symptoms}
            onChangeText={setSymptoms}
            placeholder="Describe any additional symptoms or observations..."
            multiline={true}
          />
        </Animatable.View>

        {/* Image Upload Section */}
        <Animatable.View animation="fadeInUp" duration={1200} style={[styles.section, shadows.medium]}>
          <Text style={styles.sectionTitle}>Supporting Images</Text>
          <Text style={styles.sectionSubtitle}>Add photos of symptoms, conditions, or environment</Text>
          
          <View style={styles.imageButtonsContainer}>
            <TouchableOpacity style={styles.imageButton} onPress={takePhoto}>
              <Ionicons name="camera" size={24} color={theme.colors.primary} />
              <Text style={styles.imageButtonText}>Take Photo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
              <Ionicons name="images" size={24} color={theme.colors.secondary} />
              <Text style={styles.imageButtonText}>Choose from Gallery</Text>
            </TouchableOpacity>
          </View>

          {images.length > 0 && (
            <View style={styles.imagesPreviewContainer}>
              <Text style={styles.previewTitle}>Selected Images ({images.length})</Text>
              <FlatList
                data={images}
                renderItem={({ item, index }) => <ImagePreview item={item} index={index} />}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.imagesList}
              />
            </View>
          )}
        </Animatable.View>

        {/* Submit Button */}
        <Animatable.View animation="fadeInUp" duration={1400} style={styles.submitContainer}>
          <TouchableOpacity style={styles.submitButton} onPress={submitReport}>
            <Ionicons name="paper-plane" size={20} color="#fff" />
            <Text style={styles.submitButtonText}>Submit Health Report</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
            <Text style={styles.resetButtonText}>Reset Form</Text>
          </TouchableOpacity>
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
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginVertical: spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
    marginBottom: spacing.md,
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: 16,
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
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  dropdown: {
    borderColor: theme.colors.light,
    borderRadius: theme.roundness,
  },
  dropdownContainer: {
    borderColor: theme.colors.light,
    borderRadius: theme.roundness,
  },
  dropdownText: {
    fontSize: 16,
    color: theme.colors.text,
  },
  symptomsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  symptomChip: {
    backgroundColor: theme.colors.light,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    margin: 4,
    borderWidth: 1,
    borderColor: theme.colors.placeholder,
  },
  selectedSymptomChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  symptomText: {
    fontSize: 14,
    color: theme.colors.text,
  },
  selectedSymptomText: {
    color: '#fff',
  },
  imageButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.md,
  },
  imageButton: {
    flex: 0.45,
    backgroundColor: theme.colors.light,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: theme.roundness,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.placeholder,
    borderStyle: 'dashed',
  },
  imageButtonText: {
    fontSize: 14,
    color: theme.colors.text,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  imagesPreviewContainer: {
    marginTop: spacing.md,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  imagesList: {
    marginVertical: spacing.sm,
  },
  imagePreview: {
    marginRight: spacing.sm,
    position: 'relative',
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: theme.roundness,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  submitContainer: {
    marginVertical: spacing.lg,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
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
  bottomPadding: {
    height: spacing.xl,
  },
});

export default HealthReportScreen;