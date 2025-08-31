import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  FlatList,
  Alert,
  Image,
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
  TouchableRipple,
} from 'react-native-paper';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import DatePicker from '../components/DatePicker';
import CustomDropdown from '../components/CustomDropdown';
import TagInput from '../components/TagInput';

const SearchScreen = ({ navigation }) => {
  const { state, logout } = useApp();
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    tags: [],
    fromDate: null,
    toDate: null,
  });

  const documentTypes = ['', 'Personal', 'Professional'];
  const personalCategories = ['', 'John', 'Tom', 'Emily'];
  const professionalCategories = ['', 'HR', 'IT', 'Finance'];

  const getCategoryOptions = () => {
    const baseOptions = [''];
    if (filters.type === 'Personal') return [...baseOptions, ...personalCategories.slice(1)];
    if (filters.type === 'Professional') return [...baseOptions, ...professionalCategories.slice(1)];
    return baseOptions;
  };

  const handleTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      type,
      category: '', // Reset category when type changes
    }));
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const searchFilters = {
        ...filters,
        fromDate: filters.fromDate?.toISOString().split('T')[0],
        toDate: filters.toDate?.toISOString().split('T')[0],
      };
      
      // Remove empty filters
      Object.keys(searchFilters).forEach(key => {
        if (searchFilters[key] === '' || searchFilters[key] === null || 
            (Array.isArray(searchFilters[key]) && searchFilters[key].length === 0)) {
          delete searchFilters[key];
        }
      });

      const response = await apiService.searchDocuments(searchFilters);
      setSearchResults(response.data);
    } catch (error) {
      Alert.alert('Search Failed', error.message || 'Failed to search documents');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      category: '',
      tags: [],
      fromDate: null,
      toDate: null,
    });
    setSearchResults([]);
  };

  const handleDocumentPress = (document) => {
    navigation.navigate('Preview', { document });
  };

  const renderDocumentItem = ({ item }) => (
    <TouchableRipple onPress={() => handleDocumentPress(item)}>
      <Card style={styles.documentCard}>
        <Card.Content>
          <View style={styles.documentHeader}>
            <Text variant="titleMedium" style={styles.documentName}>
              {item.name}
            </Text>
            <Text variant="bodySmall" style={styles.documentDate}>
              {new Date(item.date).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.documentMeta}>
            <Chip mode="outlined" compact style={styles.typeChip}>
              {item.type}
            </Chip>
            <Chip mode="outlined" compact style={styles.categoryChip}>
              {item.category}
            </Chip>
          </View>

          {item.tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {item.tags.map((tag) => (
                <Chip key={tag} mode="flat" compact style={styles.tagChip}>
                  {tag}
                </Chip>
              ))}
            </View>
          )}

          {item.remarks && (
            <Text variant="bodySmall" style={styles.remarks}>
              {item.remarks}
            </Text>
          )}
        </Card.Content>
      </Card>
    </TouchableRipple>
  );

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
      <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Search Documents</Title>
        <IconButton
          icon="logout"
          size={24}
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </View>

      <ScrollView style={styles.filtersContainer}>
        <Card style={styles.filtersCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.filtersTitle}>
              Filters
            </Text>

            <CustomDropdown
              label="Document Type"
              value={filters.type}
              onSelect={handleTypeChange}
              options={documentTypes}
            />

            <CustomDropdown
              label="Category"
              value={filters.category}
              onSelect={(category) => setFilters(prev => ({ ...prev, category }))}
              options={getCategoryOptions()}
              disabled={!filters.type}
            />

            <TagInput
              selectedTags={filters.tags}
              onTagsChange={(tags) => setFilters(prev => ({ ...prev, tags }))}
            />

            <View style={styles.dateFilters}>
              <DatePicker
                label="From Date"
                value={filters.fromDate}
                onDateChange={(fromDate) => setFilters(prev => ({ ...prev, fromDate }))}
                style={styles.dateFilter}
              />
              <DatePicker
                label="To Date"
                value={filters.toDate}
                onDateChange={(toDate) => setFilters(prev => ({ ...prev, toDate }))}
                style={styles.dateFilter}
              />
            </View>

            <View style={styles.filterButtons}>
              <Button
                mode="contained"
                onPress={handleSearch}
                style={styles.searchButton}
                loading={loading}
                disabled={loading}
                icon="magnify"
              >
                Search
              </Button>
              <Button
                mode="outlined"
                onPress={clearFilters}
                style={styles.clearButton}
                disabled={loading}
              >
                Clear
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>

      <View style={styles.resultsContainer}>
        <View style={styles.resultsHeader}>
          <Text variant="titleMedium">
            Results ({searchResults.length})
          </Text>
          <Button
            mode="text"
            onPress={() => navigation.navigate('Upload')}
            compact
            icon="upload"
          >
            Upload
          </Button>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" />
            <Text style={styles.loadingText}>Searching...</Text>
          </View>
        ) : searchResults.length > 0 ? (
          <FlatList
            data={searchResults}
            renderItem={renderDocumentItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text variant="bodyLarge" style={styles.emptyText}>
              No documents found
            </Text>
            <Text variant="bodySmall" style={styles.emptySubtext}>
              Try adjusting your filters or upload some documents first
            </Text>
          </View>
        )}
      </View>
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoutButton: {
    margin: 0,
  },
  filtersContainer: {
    maxHeight: '40%',
  },
  filtersCard: {
    margin: 16,
    marginTop: 8,
    elevation: 4,
  },
  filtersTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  dateFilters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  dateFilter: {
    flex: 1,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  searchButton: {
    flex: 2,
  },
  clearButton: {
    flex: 1,
  },
  resultsContainer: {
    flex: 1,
    padding: 16,
    paddingTop: 0,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
  listContainer: {
    paddingBottom: 16,
  },
  documentCard: {
    marginBottom: 8,
    elevation: 2,
  },
  documentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  documentName: {
    flex: 1,
    fontWeight: 'bold',
    marginRight: 8,
  },
  documentDate: {
    color: '#666',
  },
  documentMeta: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  typeChip: {
    backgroundColor: '#e3f2fd',
  },
  categoryChip: {
    backgroundColor: '#f3e5f5',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 8,
  },
  tagChip: {
    backgroundColor: '#e8f5e8',
    marginRight: 4,
    marginBottom: 4,
  },
  remarks: {
    color: '#666',
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#999',
    textAlign: 'center',
  },
});

export default SearchScreen;
