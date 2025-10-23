import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Modal,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { theme, spacing, shadows } from '../theme/theme';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const ImageGalleryScreen = ({ route, navigation }) => {
  const { images = [] } = route.params || {};
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Mock gallery data if no images provided
  const mockImages = [
    { uri: 'https://via.placeholder.com/300x200/2E8B57/FFFFFF?text=Water+Source+1', id: 1, title: 'Community Well', type: 'water' },
    { uri: 'https://via.placeholder.com/300x200/FF6B35/FFFFFF?text=Patient+Report+1', id: 2, title: 'Patient Symptoms', type: 'health' },
    { uri: 'https://via.placeholder.com/300x200/4169E1/FFFFFF?text=Water+Test+Kit', id: 3, title: 'Water Testing', type: 'water' },
    { uri: 'https://via.placeholder.com/300x200/F39C12/FFFFFF?text=Medical+Records', id: 4, title: 'Medical Records', type: 'health' },
    { uri: 'https://via.placeholder.com/300x200/E74C3C/FFFFFF?text=Contaminated+Area', id: 5, title: 'Contaminated Area', type: 'environment' },
    { uri: 'https://via.placeholder.com/300x200/27AE60/FFFFFF?text=Treatment+Center', id: 6, title: 'Treatment Center', type: 'facility' },
  ];

  const galleryImages = images.length > 0 ? images : mockImages;

  const openImageModal = (image) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  const closeImageModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'water': return theme.colors.secondary;
      case 'health': return theme.colors.error;
      case 'environment': return theme.colors.warning;
      case 'facility': return theme.colors.success;
      default: return theme.colors.primary;
    }
  };

  const ImageCard = ({ item, index }) => (
    <Animatable.View
      animation="fadeInUp"
      duration={600}
      delay={index * 100}
      style={[styles.imageCard, shadows.medium]}
    >
      <TouchableOpacity onPress={() => openImageModal(item)}>
        <Image source={{ uri: item.uri }} style={styles.thumbnailImage} />
        <View style={styles.imageOverlay}>
          <View style={[styles.typeIndicator, { backgroundColor: getTypeColor(item.type) }]}>
            <Text style={styles.typeText}>{item.type?.toUpperCase() || 'IMAGE'}</Text>
          </View>
          <TouchableOpacity style={styles.expandButton}>
            <Ionicons name="expand" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        {item.title && (
          <View style={styles.imageInfo}>
            <Text style={styles.imageTitle}>{item.title}</Text>
            <Text style={styles.imageDate}>
              {item.timestamp ? new Date(item.timestamp).toLocaleDateString() : 'Today'}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </Animatable.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Image Gallery</Text>
        <Text style={styles.headerSubtitle}>{galleryImages.length} images</Text>
      </View>

      <FlatList
        data={galleryImages}
        renderItem={({ item, index }) => <ImageCard item={item} index={index} />}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        numColumns={2}
        contentContainerStyle={styles.galleryContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="images" size={64} color={theme.colors.placeholder} />
            <Text style={styles.emptyTitle}>No Images</Text>
            <Text style={styles.emptySubtitle}>No images have been uploaded yet.</Text>
          </View>
        }
      />

      {/* Full Screen Image Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeImageModal}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalOverlay} onPress={closeImageModal} />
          {selectedImage && (
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{selectedImage.title || 'Image'}</Text>
                <TouchableOpacity onPress={closeImageModal} style={styles.closeButton}>
                  <Ionicons name="close" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
              <Image source={{ uri: selectedImage.uri }} style={styles.fullScreenImage} />
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="download" size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Download</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="share" size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Share</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="trash" size={20} color="#fff" />
                  <Text style={styles.actionButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.light,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: spacing.md,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
  },
  galleryContainer: {
    padding: spacing.sm,
  },
  imageCard: {
    flex: 0.5,
    backgroundColor: '#fff',
    borderRadius: theme.roundness,
    margin: spacing.sm,
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    padding: spacing.sm,
  },
  typeIndicator: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
  },
  typeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#fff',
  },
  expandButton: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 4,
    borderRadius: 12,
  },
  imageInfo: {
    padding: spacing.sm,
  },
  imageTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 2,
  },
  imageDate: {
    fontSize: 12,
    color: theme.colors.placeholder,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.placeholder,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    width: screenWidth * 0.9,
    maxHeight: screenHeight * 0.8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.roundness,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  closeButton: {
    padding: spacing.sm,
  },
  fullScreenImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: theme.roundness,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: spacing.sm,
  },
});

export default ImageGalleryScreen;