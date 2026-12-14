import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// A dropdown-style field that opens a searchable list in a modal
export default function VehiclePicker({ label, value, items, onSelect, disabled, placeholder, loading }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');

  const shownItems = items.filter((item) => String(item).toUpperCase().includes(filter.toUpperCase()));

  const choose = (item) => {
    onSelect(item);
    setFilter('');
    setOpen(false);
  };

  let fieldText = value ? String(value) : placeholder;
  if (loading) fieldText = 'Loading...';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={[styles.field, (disabled || loading) && styles.fieldDisabled]}
        onPress={() => setOpen(true)}
        disabled={disabled || loading}
      >
        <Text style={value ? styles.value : styles.placeholder}>{fieldText}</Text>
        <Ionicons name="chevron-down" size={20} color="#666" />
      </TouchableOpacity>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select {label}</Text>
            <TouchableOpacity onPress={() => setOpen(false)}>
              <Ionicons name="close" size={28} color="#222" />
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.search}
            placeholder={`Search ${label.toLowerCase()}`}
            value={filter}
            onChangeText={setFilter}
            autoCapitalize="characters"
            autoCorrect={false}
          />

          <FlatList
            data={shownItems}
            keyExtractor={(item) => String(item)}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.item} onPress={() => choose(item)}>
                <Text style={styles.itemText}>{item}</Text>
                {item === value ? <Ionicons name="checkmark" size={20} color="#1e6fd9" /> : null}
              </TouchableOpacity>
            )}
            ListEmptyComponent={<Text style={styles.empty}>No matches</Text>}
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  field: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  fieldDisabled: {
    backgroundColor: '#eee',
  },
  value: {
    fontSize: 16,
    color: '#222',
  },
  placeholder: {
    fontSize: 16,
    color: '#999',
  },
  modal: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  search: {
    marginHorizontal: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 44,
    fontSize: 16,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemText: {
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
});
