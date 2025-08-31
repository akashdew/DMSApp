import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Button, Text } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';

const DatePicker = ({ label, value, onDateChange, style }) => {
  const [show, setShow] = useState(false);

  const onChange = (event, selectedDate) => {
    setShow(false);
    if (selectedDate) {
      onDateChange(selectedDate);
    }
  };

  const showDatepicker = () => {
    setShow(true);
  };

  const formatDate = (date) => {
    if (!date) return 'Select Date';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <View style={[styles.container, style]}>
      <Button
        mode="outlined"
        onPress={showDatepicker}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        {value ? formatDate(value) : label}
      </Button>
      
      {show && (
        <DateTimePicker
          value={value || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChange}
          maximumDate={new Date()}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  button: {
    justifyContent: 'flex-start',
    borderColor: '#666',
  },
  buttonContent: {
    justifyContent: 'flex-start',
    paddingVertical: 8,
  },
});

export default DatePicker;
