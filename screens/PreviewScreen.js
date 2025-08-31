import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  Linking,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Card,
  Title,
  Text,
  Button,
  ActivityIndicator,
  Chip,
  IconButton,
  Divider,
} from 'react-native-paper';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';

const { width: screenWidth } = Dimensions.get('window');

const PreviewScreen = ({ route, navigation }) => {
  const { document } = route.params;
  const { logout } = useApp();
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const isImage = document.mimeType?.startsWith('image/');
  const isPDF = document.mimeType === 'application/pdf';
  const isSupported = isImage || isPDF;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      if (document.uri.startsWith('mock://')) {
        // Mock download for demo
        Alert.alert(
          'Download Complete',
          `${document.name} would be downloaded in a real app`
        );
        return;
      }

      const fileUri = FileSystem.documentDirectory + document.name;
      const downloadResult = await FileSystem.downloadAsync(
        document.uri,
        fileUri
      );

      if (downloadResult.status === 200) {
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(downloadResult.uri);
        } else {
          Alert.alert('Download Complete', `File saved to ${downloadResult.uri}`);
        }
      } else {
        throw new Error('Download failed');
      }
    } catch (error) {
      Alert.alert('Download Failed', error.message || 'Failed to download file');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    try {
      if (document.uri.startsWith('mock://')) {
        Alert.alert('Share', 'File sharing would work in a real app');
        return;
      }

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(document.uri);
      } else {
        Alert.alert('Share Unavailable', 'Sharing is not available on this device');
      }
    } catch (error) {
      Alert.alert('Share Failed', error.message || 'Failed to share file');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: () => {
            logout();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          }
        },
      ]
    );
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown size';
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;
    
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }
    
    return `${size.toFixed(1)} ${units[unitIndex]}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        />
        <Title style={styles.title}>Document Preview</Title>
        <IconButton
          icon="logout"
          size={24}
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.documentName}>
            {document.name}
          </Text>

          <View style={styles.metaContainer}>
            <View style={styles.metaRow}>
              <Text variant="bodyMedium" style={styles.metaLabel}>Type:</Text>
              <Chip mode="outlined" compact style={styles.typeChip}>
                {document.type}
              </Chip>
            </View>

            <View style={styles.metaRow}>
              <Text variant="bodyMedium" style={styles.metaLabel}>Category:</Text>
              <Chip mode="outlined" compact style={styles.categoryChip}>
                {document.category}
              </Chip>
            </View>

            <View style={styles.metaRow}>
              <Text variant="bodyMedium" style={styles.metaLabel}>Date:</Text>
              <Text variant="bodyMedium">
                {new Date(document.date).toLocaleDateString()}
              </Text>
            </View>

            <View style={styles.metaRow}>
              <Text variant="bodyMedium" style={styles.metaLabel}>Size:</Text>
              <Text variant="bodyMedium">
                {formatFileSize(document.size)}
              </Text>
            </View>
          </View>

          {document.tags && document.tags.length > 0 && (
            <View style={styles.tagsSection}>
              <Text variant="titleMedium" style={styles.sectionTitle}>Tags</Text>
              <View style={styles.tagsContainer}>
                {document.tags.map((tag) => (
                  <Chip key={tag} mode="flat" compact style={styles.tagChip}>
                    {tag}
                  </Chip>
                ))}
              </View>
            </View>
          )}

          {document.remarks && (
            <View style={styles.remarksSection}>
              <Text variant="titleMedium" style={styles.sectionTitle}>Remarks</Text>
              <Text variant="bodyMedium" style={styles.remarks}>
                {document.remarks}
              </Text>
            </View>
          )}

          <Divider style={styles.divider} />

          <View style={styles.previewSection}>
            <Text variant="titleMedium" style={styles.sectionTitle}>Preview</Text>
            
            {isSupported ? (
              <View style={styles.previewContainer}>
                {isImage ? (
                  <Image
                    source={{ uri: document.uri }}
                    style={styles.imagePreview}
                    resizeMode="contain"
                  />
                ) : isPDF ? (
                  <View style={styles.pdfPlaceholder}>
                    <IconButton icon="file-pdf-box" size={80} />
                    <Text variant="bodyLarge" style={styles.pdfText}>
                      PDF Document
                    </Text>
                    <Text variant="bodySmall" style={styles.pdfSubtext}>
                      {document.name}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : (
              <View style={styles.unsupportedContainer}>
                <IconButton icon="file-question" size={60} />
                <Text variant="bodyLarge" style={styles.unsupportedText}>
                  Preview not supported
                </Text>
                <Text variant="bodySmall" style={styles.unsupportedSubtext}>
                  File type: {document.mimeType || 'Unknown'}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.actionButtons}>
            <Button
              mode="contained"
              onPress={handleDownload}
              style={styles.downloadButton}
              loading={downloading}
              disabled={downloading}
              icon="download"
            >
              {downloading ? 'Downloading...' : 'Download'}
            </Button>

            <Button
              mode="outlined"
              onPress={handleShare}
              style={styles.shareButton}
              disabled={downloading}
              icon="share"
            >
              Share
            </Button>
          </View>

          <View style={styles.navigationButtons}>
            <Button
              mode="text"
              onPress={() => navigation.navigate('Upload')}
              style={styles.navButton}
              icon="upload"
            >
              Upload More
            </Button>
            <Button
              mode="text"
              onPress={() => navigation.navigate('Search')}
              style={styles.navButton}
              icon="magnify"
            >
              Search Again
            </Button>
          </View>
        </Card.Content>
      </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  backButton: {
    margin: 0,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  logoutButton: {
    margin: 0,
  },
  card: {
    margin: 16,
    elevation: 4,
  },
  documentName: {
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  metaContainer: {
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metaLabel: {
    fontWeight: '500',
    flex: 1,
  },
  typeChip: {
    backgroundColor: '#e3f2fd',
  },
  categoryChip: {
    backgroundColor: '#f3e5f5',
  },
  tagsSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tagChip: {
    backgroundColor: '#e8f5e8',
    marginRight: 4,
    marginBottom: 4,
  },
  remarksSection: {
    marginBottom: 16,
  },
  remarks: {
    fontStyle: 'italic',
    color: '#666',
  },
  divider: {
    marginVertical: 16,
  },
  previewSection: {
    marginBottom: 24,
  },
  previewContainer: {
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 8,
    padding: 16,
  },
  imagePreview: {
    width: screenWidth - 64,
    height: (screenWidth - 64) * 0.75,
    borderRadius: 8,
  },
  pdfPlaceholder: {
    alignItems: 'center',
    padding: 32,
  },
  pdfText: {
    marginTop: 8,
    fontWeight: 'bold',
  },
  pdfSubtext: {
    marginTop: 4,
    color: '#666',
    textAlign: 'center',
  },
  unsupportedContainer: {
    alignItems: 'center',
    padding: 32,
  },
  unsupportedText: {
    marginTop: 8,
    color: '#666',
  },
  unsupportedSubtext: {
    marginTop: 4,
    color: '#999',
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  downloadButton: {
    flex: 2,
  },
  shareButton: {
    flex: 1,
  },
  navigationButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  navButton: {
    flex: 1,
  },
});

export default PreviewScreen;
