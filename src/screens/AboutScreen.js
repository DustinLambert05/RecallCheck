import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function Step({ number, text }) {
  return (
    <View style={styles.step}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{number}</Text>
      </View>
      <Text style={styles.stepText}>{text}</Text>
    </View>
  );
}

export default function AboutScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.top}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={styles.title}>RecallCheck</Text>
        <Text style={styles.version}>Version 1.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>
          RecallCheck lets vehicle owners and buyers quickly see if a vehicle has safety recalls and how it scored
          in crash tests.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>How to use</Text>
        <Step number="1" text="Pick the model year, make and model on the Search tab." />
        <Step number="2" text="Tap Search Recalls to see every recall for that vehicle." />
        <Step number="3" text="Tap a recall to see the problem, the risk and the fix." />
        <Step number="4" text="Tap View Safety Ratings to see the crash test stars." />
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Data source</Text>
        <View style={styles.sourceRow}>
          <Ionicons name="globe" size={20} color="#1e6fd9" />
          <Text style={styles.sourceText}>NHTSA API (api.nhtsa.gov)</Text>
        </View>
        <Text style={styles.note}>
          NHTSA covers vehicles sold in the U.S. Most models sold in Canada are the same.
        </Text>
      </View>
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
  top: {
    alignItems: 'center',
    marginBottom: 15,
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  version: {
    color: '#888',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: '#444',
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#1e6fd9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    color: '#444',
  },
  sourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sourceText: {
    marginLeft: 8,
    fontSize: 14,
  },
  note: {
    marginTop: 8,
    fontSize: 12,
    color: '#888',
  },
});
