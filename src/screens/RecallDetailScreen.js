import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Header from '../components/Header';
import { getComponentIcon } from '../components/RecallCard';

// One labelled block of text (summary, consequence, remedy...)
function Section({ icon, title, text }) {
  if (!text) return null;
  return (
    <View style={styles.section}>
      <View style={styles.sectionTitleRow}>
        <Ionicons name={icon} size={18} color="#1e6fd9" />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <Text style={styles.sectionText}>{text}</Text>
    </View>
  );
}

export default function RecallDetailScreen({ route }) {
  const { recall } = route.params;

  return (
    <ScrollView style={styles.screen}>
      <Header
        icon={getComponentIcon(recall.Component)}
        title={recall.Component}
        subtitle={`${recall.ModelYear} ${recall.Make} ${recall.Model}`}
      />

      {recall.parkIt || recall.parkOutSide ? (
        <View style={styles.warning}>
          <Ionicons name="warning" size={22} color="#fff" />
          <Text style={styles.warningText}>
            {recall.parkIt ? 'NHTSA says do not drive this vehicle until it is repaired.' : 'NHTSA says park this vehicle outside until it is repaired.'}
          </Text>
        </View>
      ) : null}

      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Campaign #</Text>
          <Text style={styles.infoValue}>{recall.NHTSACampaignNumber}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Manufacturer</Text>
          <Text style={styles.infoValue}>{recall.Manufacturer}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Report Date</Text>
          <Text style={styles.infoValue}>{recall.ReportReceivedDate}</Text>
        </View>
      </View>

      <Section icon="document-text" title="Summary" text={recall.Summary} />
      <Section icon="alert-circle" title="Consequence" text={recall.Consequence} />
      <Section icon="construct" title="Remedy" text={recall.Remedy} />
      <Section icon="information-circle" title="Notes" text={recall.Notes} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#c0392b',
    margin: 15,
    marginBottom: 0,
    padding: 12,
    borderRadius: 8,
  },
  warningText: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  infoBox: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  infoLabel: {
    color: '#666',
  },
  infoValue: {
    flex: 1,
    textAlign: 'right',
    fontWeight: 'bold',
    color: '#222',
    marginLeft: 10,
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 6,
    color: '#222',
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#444',
  },
});
