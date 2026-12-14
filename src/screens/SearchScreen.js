import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import VehiclePicker from '../components/VehiclePicker';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { MAKES_PATH, MODELS_PATH } from '../api/nhtsa';

// Model years from next year back to 1990
const thisYear = new Date().getFullYear();
const YEARS = [];
for (let y = thisYear + 1; y >= 1990; y--) {
  YEARS.push(y);
}

export default function SearchScreen({ navigation }) {
  const [year, setYear] = useState(null);
  const [make, setMake] = useState(null);
  const [model, setModel] = useState(null);

  // Makes load after a year is picked, models after a make is picked
  const makes = useApiData(year ? MAKES_PATH : null, { modelYear: year, issueType: 'r' });
  const models = useApiData(year && make ? MODELS_PATH : null, { modelYear: year, make: make, issueType: 'r' });

  const makeList = makes.data ? makes.data.results.map((r) => r.make) : [];
  const modelList = models.data ? [...new Set(models.data.results.map((r) => r.model))] : [];

  const chooseYear = (value) => {
    setYear(value);
    setMake(null);
    setModel(null);
  };

  const chooseMake = (value) => {
    setMake(value);
    setModel(null);
  };

  const search = () => {
    navigation.navigate('RecallList', { year, make, model });
  };

  const ready = year && make && model;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={styles.title}>Check your vehicle for recalls</Text>
        <Text style={styles.subtitle}>Pick the year, make and model to see safety recalls and crash ratings.</Text>
      </View>

      <View style={styles.form}>
        <VehiclePicker
          label="Model Year"
          value={year}
          items={YEARS}
          onSelect={chooseYear}
          placeholder="Select a year"
        />
        <VehiclePicker
          label="Make"
          value={make}
          items={makeList}
          onSelect={chooseMake}
          disabled={!year}
          loading={makes.loading}
          placeholder={year ? 'Select a make' : 'Pick a year first'}
        />
        <VehiclePicker
          label="Model"
          value={model}
          items={modelList}
          onSelect={setModel}
          disabled={!make}
          loading={models.loading}
          placeholder={make ? 'Select a model' : 'Pick a make first'}
        />

        {makes.error ? <ErrorMessage message={makes.error} onRetry={makes.reload} /> : null}
        {models.error ? <ErrorMessage message={models.error} onRetry={models.reload} /> : null}

        <TouchableOpacity
          style={[styles.button, !ready && styles.buttonDisabled]}
          onPress={search}
          disabled={!ready}
        >
          <Ionicons name="search" size={20} color="#fff" />
          <Text style={styles.buttonText}>Search Recalls</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.source}>Data from NHTSA (U.S. National Highway Traffic Safety Administration)</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  content: {
    padding: 20,
  },
  banner: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e6fd9',
    borderRadius: 8,
    height: 50,
    marginTop: 5,
  },
  buttonDisabled: {
    backgroundColor: '#9bbcec',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  source: {
    textAlign: 'center',
    color: '#888',
    fontSize: 12,
    marginTop: 20,
  },
});
