import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/colors';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'error' | 'default';
}

export const Badge = ({ label, variant = 'default' }: BadgeProps) => (
  <View style={[styles.badge, styles[variant]]}>
    <Text style={styles.text}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, alignSelf: 'flex-start' },
  default: { backgroundColor: Colors.surfaceLight },
  success: { backgroundColor: '#166534' },
  warning: { backgroundColor: '#78350f' },
  error: { backgroundColor: '#7f1d1d' },
  text: { color: Colors.text, fontSize: 12, fontWeight: '600' },
});
