import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Shows a rating like "4" as 4 out of 5 stars
export default function StarRating({ label, rating }) {
  const stars = parseInt(rating, 10);

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {isNaN(stars) ? (
        <Text style={styles.notRated}>Not Rated</Text>
      ) : (
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Ionicons key={n} name={n <= stars ? 'star' : 'star-outline'} size={20} color="#f1a400" />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 15,
    color: '#333',
  },
  stars: {
    flexDirection: 'row',
  },
  notRated: {
    color: '#888',
    fontStyle: 'italic',
  },
});
