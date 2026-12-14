import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import RecallCard from '../components/RecallCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { RECALLS_PATH } from '../api/nhtsa';

export default function RecallListScreen({ route, navigation }) {
  const { year, make, model } = route.params;
  const { data, loading, error, reload } = useApiData(RECALLS_PATH, { make, model, modelYear: year });

  const recalls = data && data.results ? data.results : [];
  const vehicleName = `${year} ${make} ${model}`;

  let subtitle = '';
  if (data) subtitle = recalls.length === 1 ? '1 recall found' : `${recalls.length} recalls found`;

  return (
    <View style={styles.screen}>
      <Header icon="car" title={vehicleName} subtitle={subtitle} />

      <TouchableOpacity
        style={styles.ratingsButton}
        onPress={() => navigation.navigate('SafetyRatings', { year, make, model })}
      >
        <Ionicons name="star" size={20} color="#f1a400" />
        <Text style={styles.ratingsText}>View Safety Ratings</Text>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </TouchableOpacity>

      {loading ? <LoadingSpinner message="Loading recalls..." /> : null}
      {error ? <ErrorMessage message={error} onRetry={reload} /> : null}

      {data ? (
        <FlatList
          data={recalls}
          keyExtractor={(item, index) => `${item.NHTSACampaignNumber}-${index}`}
          renderItem={({ item }) => (
            <RecallCard
              recall={item}
              onPress={() => navigation.navigate('RecallDetail', { recall: item })}
            />
          )}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="checkmark-circle" size={50} color="#27ae60" />
              <Text style={styles.emptyText}>No recalls found for this vehicle.</Text>
            </View>
          }
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  ratingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  ratingsText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  list: {
    paddingBottom: 20,
  },
  empty: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 15,
    color: '#444',
  },
});
