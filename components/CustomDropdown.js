import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Menu, Button, Divider } from 'react-native-paper';

const CustomDropdown = ({ 
  label, 
  value, 
  onSelect, 
  options = [], 
  style, 
  disabled = false 
}) => {
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleSelect = (selectedValue) => {
    onSelect(selectedValue);
    closeMenu();
  };

  return (
    <View style={[styles.container, style]}>
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
          <Button
            mode="outlined"
            onPress={openMenu}
            style={styles.button}
            contentStyle={styles.buttonContent}
            disabled={disabled}
          >
            {value || label}
          </Button>
        }
        contentStyle={styles.menuContent}
      >
        {options.map((option, index) => (
          <View key={option}>
            <Menu.Item
              onPress={() => handleSelect(option)}
              title={option}
              titleStyle={[
                styles.menuItem,
                value === option && styles.selectedMenuItem,
              ]}
            />
            {index < options.length - 1 && <Divider />}
          </View>
        ))}
      </Menu>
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
  menuContent: {
    backgroundColor: 'white',
    borderRadius: 4,
    elevation: 4,
  },
  menuItem: {
    fontSize: 16,
  },
  selectedMenuItem: {
    fontWeight: 'bold',
    color: '#6200ee',
  },
});

export default CustomDropdown;
