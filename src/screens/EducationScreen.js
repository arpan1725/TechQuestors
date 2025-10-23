import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');

const EducationScreen = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [selectedCategory, setSelectedCategory] = useState('prevention');

  const languages = [
    { code: 'english', name: 'English', flag: '🇬🇧' },
    { code: 'assamese', name: 'অসমীয়া', flag: '🇮🇳' },
    { code: 'bengali', name: 'বাংলা', flag: '🇮🇳' },
    { code: 'hindi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'manipuri', name: 'মণিপুরী', flag: '🇮🇳' },
  ];

  const categories = [
    { key: 'prevention', label: 'Prevention', icon: 'shield-checkmark', color: theme.colors.success },
    { key: 'symptoms', label: 'Symptoms', icon: 'medical', color: theme.colors.error },
    { key: 'treatment', label: 'Treatment', icon: 'heart', color: theme.colors.primary },
    { key: 'hygiene', label: 'Hygiene', icon: 'water', color: theme.colors.secondary },
    { key: 'emergency', label: 'Emergency', icon: 'alert-circle', color: theme.colors.warning },
  ];

  const educationalContent = {
    prevention: [
      {
        id: 1,
        title: 'Safe Water Practices',
        description: 'Learn how to ensure your drinking water is safe and clean.',
        image: 'https://via.placeholder.com/300x200/2E8B57/FFFFFF?text=Safe+Water',
        duration: '5 min read',
        type: 'article',
        content: 'Always boil water for at least 1 minute before drinking. Use water purification tablets when boiling is not possible.',
      },
      {
        id: 2,
        title: 'Hand Hygiene Video',
        description: 'Proper handwashing techniques to prevent disease spread.',
        image: 'https://via.placeholder.com/300x200/4169E1/FFFFFF?text=Hand+Washing',
        duration: '3 min video',
        type: 'video',
        content: 'Step-by-step guide to proper handwashing with soap for 20 seconds.',
      },
      {
        id: 3,
        title: 'Food Safety Guidelines',
        description: 'Essential food safety practices during monsoon season.',
        image: 'https://via.placeholder.com/300x200/F39C12/FFFFFF?text=Food+Safety',
        duration: '4 min read',
        type: 'article',
        content: 'Cook food thoroughly, avoid street food, and store food properly to prevent contamination.',
      },
    ],
    symptoms: [
      {
        id: 4,
        title: 'Recognizing Cholera Symptoms',
        description: 'Early signs and symptoms of cholera infection.',
        image: 'https://via.placeholder.com/300x200/E74C3C/FFFFFF?text=Cholera+Signs',
        duration: '3 min read',
        type: 'article',
        content: 'Watch for severe diarrhea, vomiting, and dehydration. Seek immediate medical attention.',
      },
      {
        id: 5,
        title: 'Diarrhea Warning Signs',
        description: 'When to seek medical help for diarrhea.',
        image: 'https://via.placeholder.com/300x200/FF6B35/FFFFFF?text=Diarrhea+Alert',
        duration: '2 min read',
        type: 'article',
        content: 'Persistent diarrhea with blood, fever, or severe dehydration requires immediate medical care.',
      },
    ],
    treatment: [
      {
        id: 6,
        title: 'ORS Preparation',
        description: 'How to prepare Oral Rehydration Solution at home.',
        image: 'https://via.placeholder.com/300x200/27AE60/FFFFFF?text=ORS+Recipe',
        duration: '2 min video',
        type: 'video',
        content: 'Mix 1 tsp salt + 2 tbsp sugar in 1 liter of clean water. Give small, frequent sips.',
      },
      {
        id: 7,
        title: 'First Aid for Dehydration',
        description: 'Emergency treatment for severe dehydration.',
        image: 'https://via.placeholder.com/300x200/3498DB/FFFFFF?text=Dehydration+Aid',
        duration: '3 min read',
        type: 'article',
        content: 'Recognize signs of dehydration and provide immediate rehydration therapy.',
      },
    ],
    hygiene: [
      {
        id: 8,
        title: 'Community Sanitation',
        description: 'Maintaining clean environment in your community.',
        image: 'https://via.placeholder.com/300x200/9B59B6/FFFFFF?text=Sanitation',
        duration: '5 min read',
        type: 'article',
        content: 'Proper waste disposal, latrine maintenance, and community cleanliness practices.',
      },
    ],
    emergency: [
      {
        id: 9,
        title: 'Emergency Contacts',
        description: 'Important numbers for health emergencies.',
        image: 'https://via.placeholder.com/300x200/E67E22/FFFFFF?text=Emergency+Help',
        duration: '1 min read',
        type: 'reference',
        content: 'District Health Officer: 108, Ambulance: 102, Poison Control: 1066',
      },
    ],
  };

  const currentContent = educationalContent[selectedCategory] || [];

  const LanguageSelector = () => (
    <View style={styles.languageSelector}>
      <Text style={styles.languageSelectorTitle}>Select Language:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {languages.map((language) => (
          <TouchableOpacity
            key={language.code}
            style={[
              styles.languageButton,
              selectedLanguage === language.code && styles.selectedLanguageButton
            ]}
            onPress={() => setSelectedLanguage(language.code)}
          >
            <Text style={styles.languageFlag}>{language.flag}</Text>
            <Text style={[
              styles.languageText,
              selectedLanguage === language.code && styles.selectedLanguageText
            ]}>
              {language.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const CategoryCard = ({ category, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.categoryCard,
        isSelected && { backgroundColor: category.color + '20', borderColor: category.color }
      ]}
      onPress={onPress}
    >
      <View style={[styles.categoryIcon, { backgroundColor: category.color + '20' }]}>
        <Ionicons name={category.icon} size={24} color={category.color} />
      </View>
      <Text style={[
        styles.categoryLabel,
        isSelected && { color: category.color, fontWeight: '600' }
      ]}>
        {category.label}
      </Text>
    </TouchableOpacity>
  );

  const ContentCard = ({ item, index }) => (
    <Animatable.View
      animation="fadeInUp"
      duration={600}
      delay={index * 100}
      style={[styles.contentCard, shadows.medium]}
    >
      <Image source={{ uri: item.image }} style={styles.contentImage} />
      <View style={styles.contentInfo}>
        <View style={styles.contentHeader}>
          <Text style={styles.contentTitle}>{item.title}</Text>
          <View style={[styles.contentTypeBadge, { backgroundColor: getTypeColor(item.type) + '20' }]}>
            <Ionicons name={getTypeIcon(item.type)} size={12} color={getTypeColor(item.type)} />
            <Text style={[styles.contentTypeText, { color: getTypeColor(item.type) }]}>
              {item.type.toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={styles.contentDescription}>{item.description}</Text>
        <View style={styles.contentFooter}>
          <View style={styles.durationContainer}>
            <Ionicons name="time" size={14} color={theme.colors.placeholder} />
            <Text style={styles.durationText}>{item.duration}</Text>
          </View>
          <TouchableOpacity style={styles.readMoreButton}>
            <Text style={styles.readMoreText}>Read More</Text>
            <Ionicons name="arrow-forward" size={14} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </Animatable.View>
  );

  const getTypeColor = (type) => {
    switch (type) {
      case 'video': return theme.colors.error;
      case 'article': return theme.colors.primary;
      case 'reference': return theme.colors.warning;
      default: return theme.colors.placeholder;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return 'play-circle';
      case 'article': return 'document-text';
      case 'reference': return 'bookmark';
      default: return 'information-circle';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.success, theme.colors.primary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Health Education</Text>
        <Text style={styles.headerSubtitle}>Learn • Prevent • Stay Healthy</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Language Selector */}
        <Animatable.View animation="fadeInUp" duration={600} style={[styles.languageSelectorCard, shadows.medium]}>
          <LanguageSelector />
        </Animatable.View>

        {/* Categories */}
        <Animatable.View animation="fadeInUp" duration={800} style={[styles.categoriesCard, shadows.medium]}>
          <Text style={styles.sectionTitle}>Learning Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.key}
                category={category}
                isSelected={selectedCategory === category.key}
                onPress={() => setSelectedCategory(category.key)}
              />
            ))}
          </View>
        </Animatable.View>

        {/* Content List */}
        <View style={styles.contentSection}>
          <Text style={styles.contentSectionTitle}>
            {categories.find(c => c.key === selectedCategory)?.label} Resources
          </Text>
          {currentContent.map((item, index) => (
            <ContentCard key={item.id} item={item} index={index} />
          ))}
        </View>

        {/* Quick Tips */}
        <Animatable.View animation="fadeInUp" duration={1200} style={[styles.quickTipsCard, shadows.medium]}>
          <Text style={styles.sectionTitle}>Quick Health Tips</Text>
          <View style={styles.tipsList}>
            <View style={styles.tipItem}>
              <Ionicons name="water" size={16} color={theme.colors.secondary} />
              <Text style={styles.tipText}>Drink only boiled or purified water</Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="medical" size={16} color={theme.colors.error} />
              <Text style={styles.tipText}>Wash hands frequently with soap</Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="restaurant" size={16} color={theme.colors.warning} />
              <Text style={styles.tipText}>Cook food thoroughly before eating</Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="shield-checkmark" size={16} color={theme.colors.success} />
              <Text style={styles.tipText}>Report suspicious symptoms immediately</Text>
            </View>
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
  languageSelectorCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginTop: -spacing.lg,
    marginBottom: spacing.md,
  },
  languageSelector: {},
  languageSelectorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.sm,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.light,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedLanguageButton: {
    backgroundColor: theme.colors.primary + '20',
    borderColor: theme.colors.primary,
  },
  languageFlag: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  languageText: {
    fontSize: 14,
    color: theme.colors.text,
  },
  selectedLanguageText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  categoriesCard: {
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
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: theme.colors.light,
    padding: spacing.md,
    borderRadius: theme.roundness,
    alignItems: 'center',
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
    textAlign: 'center',
  },
  contentSection: {
    marginBottom: spacing.md,
  },
  contentSectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: spacing.md,
  },
  contentCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  contentImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  contentInfo: {
    padding: spacing.md,
  },
  contentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  contentTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginRight: spacing.sm,
  },
  contentTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  contentTypeText: {
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
  contentDescription: {
    fontSize: 14,
    color: theme.colors.placeholder,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  contentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    fontSize: 12,
    color: theme.colors.placeholder,
    marginLeft: 4,
  },
  readMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readMoreText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '500',
    marginRight: 4,
  },
  quickTipsCard: {
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  tipsList: {
    gap: spacing.sm,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.light,
    padding: spacing.sm,
    borderRadius: theme.roundness,
  },
  tipText: {
    fontSize: 14,
    color: theme.colors.text,
    marginLeft: spacing.sm,
    flex: 1,
  },
  bottomPadding: {
    height: spacing.xl,
  },
});

export default EducationScreen;