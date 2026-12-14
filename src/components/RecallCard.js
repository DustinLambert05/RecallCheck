import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Picks an icon based on the part of the vehicle the recall is for
export function getComponentIcon(component = '') {
  const c = component.toUpperCase();
  if (c.includes('AIR BAG')) return 'shield-checkmark';
  if (c.includes('BRAKE')) return 'disc';
  if (c.includes('FUEL')) return 'flame';
  if (c.includes('ELECTRICAL')) return 'flash';
  if (c.includes('LIGHT')) return 'bulb';
  if (c.includes('POWER TRAIN') || c.includes('ENGINE')) return 'cog';
  if (c.includes('STEERING') || c.includes('SUSPENSION')) return 'car';
  if (c.includes('SPEED')) return 'speedometer';
  return 'warning';
}

export default function RecallCard({ recall, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconBox}>
        <Ionicons name={getComponentIcon(recall.Component)} size={26} color="#c0392b" />
      </View>
      <View style={styles.info}>
        <Text style={styles.component} numberOfLines={2}>{recall.Component}</Text>
        <Text style={styles.detail}>Campaign {recall.NHTSACampaignNumber}</Text>
        <Text style={styles.detail}>Reported: {recall.ReportReceivedDate}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color="#999" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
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
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fdecea',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  component: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  detail: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
});
