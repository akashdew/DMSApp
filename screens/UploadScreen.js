import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  TextInput,
  Button,
  Card,
  Title,
  Text,
  ActivityIndicator,
  Snackbar,
  IconButton,
  Paragraph,
} from 'react-native-paper';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import DatePicker from '../components/DatePicker';
import CustomDropdown from '../components/CustomDropdown';
import TagInput from '../components/TagInput';

const UploadScreen = ({ navigation }) => {
  const { state, addDocument, logout } = useApp();
  const [documentDate, setDocumentDate] = useState(new Date());
  const [documentType, setDocumentType] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState([]);
  const [remarks, setRemarks] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const documentTypes = ['Personal', 'Professional'];
  const personalCategories = ['John', 'Tom', 'Emily'];
  const professionalCategories = ['HR', 'IT', 'Finance'];

  const getCategoryOptions = () => {
    if (documentType === 'Personal') return personalCategories;
    if (documentType === 'Professional') return professionalCategories;
    return [];
  };

  const handleDocumentTypeChange = (type) => {
    setDocumentType(type);
    setCategory(''); // Reset category when document type changes
  };

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Camera roll permission is required to select images.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Camera permission is required to take photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const showFilePickerOptions = () => {
    Alert.alert(
      'Select File',
      'Choose how to add your document',
      [
        { text: 'Take Photo', onPress: takePhoto },
        { text: 'Choose from Gallery', onPress: pickImage },
        { text: 'Pick Document', onPress: pickDocument },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select a file to upload');
      return;
    }
    if (!documentType) {
      Alert.alert('Error', 'Please select document type');
      return;
    }
    if (!category) {
      Alert.alert('Error', 'Please select category');
      return;
    }

    setUploading(true);
    try {
      const documentData = {
        name: selectedFile.name || `document_${Date.now()}`,
        type: documentType,
        category,
        tags,
        date: documentDate.toISOString().split('T')[0],
        remarks,
        uri: selectedFile.uri,
        mimeType: selectedFile.mimeType,
        size: selectedFile.size,
      };

      const response = await apiService.uploadDocument(documentData);
      addDocument(response.data);
      
      setSuccessMessage('Document uploaded successfully!');
      resetForm();
    } catch (error) {
      Alert.alert('Upload Failed', error.message || 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setDocumentDate(new Date());
    setDocumentType('');
    setCategory('');
    setTags([]);
    setRemarks('');
    setSelectedFile(null);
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Title style={styles.title}>Upload Document</Title>
        <IconButton
          icon="logout"
          size={24}
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <DatePicker
            label="Document Date"
            value={documentDate}
            onDateChange={setDocumentDate}
          />

          <CustomDropdown
            label="Select Document Type"
            value={documentType}
            onSelect={handleDocumentTypeChange}
            options={documentTypes}
          />

          <CustomDropdown
            label="Select Category"
            value={category}
            onSelect={setCategory}
            options={getCategoryOptions()}
            disabled={!documentType}
          />

          <TagInput
            selectedTags={tags}
            onTagsChange={setTags}
          />

          <TextInput
            label="Remarks"
            value={remarks}
            onChangeText={setRemarks}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.remarksInput}
          />

          <View style={styles.fileSection}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Document File
            </Text>
            
            {selectedFile ? (
              <View style={styles.selectedFileContainer}>
                <Card style={styles.fileCard}>
                  <Card.Content>
                    {selectedFile.mimeType?.startsWith('image/') && (
                      <Image
                        source={{ uri: selectedFile.uri }}
                        style={styles.imagePreview}
                        resizeMode="cover"
                      />
                    )}
                    <Text variant="bodyMedium" style={styles.fileName}>
                      {selectedFile.name || 'Selected file'}
                    </Text>
                    <Text variant="bodySmall" style={styles.fileInfo}>
                      {selectedFile.mimeType} • {(selectedFile.size / 1024).toFixed(1)} KB
                    </Text>
                  </Card.Content>
                </Card>
                <Button
                  mode="text"
                  onPress={() => setSelectedFile(null)}
                  style={styles.removeFileButton}
                >
                  Remove File
                </Button>
              </View>
            ) : (
              <Button
                mode="outlined"
                onPress={showFilePickerOptions}
                style={styles.filePickerButton}
                icon="file-upload"
              >
                Select File
              </Button>
            )}
          </View>

          <Button
            mode="contained"
            onPress={handleUpload}
            style={styles.uploadButton}
            disabled={uploading || !selectedFile || !documentType || !category}
            loading={uploading}
          >
            {uploading ? 'Uploading...' : 'Upload Document'}
          </Button>

          <View style={styles.navigationButtons}>
            <Button
              mode="outlined"
              onPress={() => navigation.navigate('Search')}
              style={styles.navButton}
              icon="magnify"
            >
              Search Documents
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Snackbar
        visible={!!successMessage}
        onDismiss={() => setSuccessMessage('')}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setSuccessMessage(''),
        }}
      >
        {successMessage}
      </Snackbar>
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
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoutButton: {
    margin: 0,
  },
  card: {
    elevation: 4,
  },
  remarksInput: {
    marginVertical: 8,
  },
  fileSection: {
    marginVertical: 16,
  },
  sectionTitle: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  selectedFileContainer: {
    marginTop: 8,
  },
  fileCard: {
    backgroundColor: '#f8f9fa',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
  },
  fileName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  fileInfo: {
    color: '#666',
  },
  removeFileButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  filePickerButton: {
    paddingVertical: 16,
    borderStyle: 'dashed',
  },
  uploadButton: {
    marginTop: 24,
    paddingVertical: 8,
  },
  navigationButtons: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  navButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default UploadScreen;
