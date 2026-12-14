import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { safetyVariantsPath, safetyRatingPath } from '../api/nhtsa';

export default function SafetyRatingsScreen({ route }) {
  const { year, make, model } = route.params;
  const [vehicleId, setVehicleId] = useState(null);

  // Step 1: find the crash-tested versions of this vehicle
  const variants = useApiData(safetyVariantsPath(year, make, model));
  const variantList = variants.data && variants.data.Results ? variants.data.Results : [];

  // Pick the first version once the list loads
  useEffect(() => {
    if (variantList.length > 0) {
      setVehicleId(variantList[0].VehicleId);
    }
  }, [variants.data]);

  // Step 2: load the ratings for the selected version
  const ratings = useApiData(vehicleId ? safetyRatingPath(vehicleId) : null);
  const rating = ratings.data && ratings.data.Results ? ratings.data.Results[0] : null;

  if (variants.loading) return <LoadingSpinner message="Loading safety ratings..." />;
  if (variants.error) return <ErrorMessage message={variants.error} onRetry={variants.reload} />;

  if (variants.data && variantList.length === 0) {
    return (
      <View style={styles.screen}>
        <Header icon="star" title={`${year} ${make} ${model}`} />
        <View style={styles.empty}>
          <Ionicons name="information-circle" size={50} color="#888" />
          <Text style={styles.emptyText}>NHTSA has no crash test ratings for this vehicle.</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen}>
      <Header icon="star" title={`${year} ${make} ${model}`} subtitle="NHTSA 5-Star Safety Ratings" />

      {variantList.length > 1 ? (
        <FlatList
          horizontal
          data={variantList}
          keyExtractor={(item) => String(item.VehicleId)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, item.VehicleId === vehicleId && styles.chipSelected]}
              onPress={() => setVehicleId(item.VehicleId)}
            >
              <Text style={[styles.chipText, item.VehicleId === vehicleId && styles.chipTextSelected]}>
                {item.VehicleDescription}
              </Text>
            </TouchableOpacity>
          )}
        />
      ) : null}

      {ratings.loading ? <LoadingSpinner message="Loading ratings..." /> : null}
      {ratings.error ? <ErrorMessage message={ratings.error} onRetry={ratings.reload} /> : null}

      {rating ? (
        <View>
          <View style={styles.imageBox}>
            {rating.VehiclePicture ? (
              <Image source={{ uri: rating.VehiclePicture }} style={styles.image} resizeMode="contain" />
            ) : (
              <Ionicons name="car-sport" size={90} color="#1e6fd9" />
            )}
            <Text style={styles.description}>{rating.VehicleDescription}</Text>
          </View>

          <View style={styles.card}>
            <StarRating label="Overall" rating={rating.OverallRating} />
            <StarRating label="Frontal Crash" rating={rating.OverallFrontCrashRating} />
            <StarRating label="Side Crash" rating={rating.OverallSideCrashRating} />
            <StarRating label="Rollover" rating={rating.RolloverRating} />
          </View>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{rating.RecallsCount}</Text>
              <Text style={styles.statLabel}>Recalls</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{rating.ComplaintsCount}</Text>
              <Text style={styles.statLabel}>Complaints</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{rating.InvestigationCount}</Text>
              <Text style={styles.statLabel}>Investigations</Text>
            </View>
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  chips: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  chip: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: '#1e6fd9',
    borderColor: '#1e6fd9',
  },
  chipText: {
    color: '#333',
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  imageBox: {
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  image: {
    width: '100%',
    height: 160,
  },
  description: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 15,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e6fd9',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  empty: {
    alignItems: 'center',
    marginTop: 40,
    padding: 20,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 15,
    color: '#444',
    textAlign: 'center',
  },
});
