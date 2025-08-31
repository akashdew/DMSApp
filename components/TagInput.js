import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Chip, Button } from 'react-native-paper';
import { useApp } from '../context/AppContext';

const TagInput = ({ selectedTags, onTagsChange }) => {
  const { state, addTag } = useApp();
  const [newTag, setNewTag] = useState('');

  const handleAddTag = () => {
    if (newTag.trim() && !selectedTags.includes(newTag.trim())) {
      const trimmedTag = newTag.trim().toLowerCase();
      onTagsChange([...selectedTags, trimmedTag]);
      addTag(trimmedTag);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    onTagsChange(selectedTags.filter(tag => tag !== tagToRemove));
  };

  const handleSelectPredefinedTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      onTagsChange([...selectedTags, tag]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          label="Add Tag"
          value={newTag}
          onChangeText={setNewTag}
          mode="outlined"
          style={styles.input}
          onSubmitEditing={handleAddTag}
          returnKeyType="done"
        />
        <Button
          mode="contained"
          onPress={handleAddTag}
          style={styles.addButton}
          disabled={!newTag.trim() || selectedTags.includes(newTag.trim().toLowerCase())}
          compact
        >
          Add
        </Button>
      </View>

      {/* Predefined Tags */}
      <View style={styles.section}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {state.tags.map((tag) => (
            <Chip
              key={tag}
              mode="outlined"
              onPress={() => handleSelectPredefinedTag(tag)}
              style={[
                styles.chip,
                selectedTags.includes(tag) && styles.selectedChip,
              ]}
              disabled={selectedTags.includes(tag)}
            >
              {tag}
            </Chip>
          ))}
        </ScrollView>
      </View>

      {/* Selected Tags */}
      {selectedTags.length > 0 && (
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {selectedTags.map((tag) => (
              <Chip
                key={tag}
                mode="flat"
                onClose={() => handleRemoveTag(tag)}
                style={styles.selectedTagChip}
              >
                {tag}
              </Chip>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
  },
  addButton: {
    alignSelf: 'flex-end',
    marginBottom: 4,
  },
  section: {
    marginTop: 12,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  selectedChip: {
    backgroundColor: '#e3f2fd',
  },
  selectedTagChip: {
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#4caf50',
  },
});

export default TagInput;
