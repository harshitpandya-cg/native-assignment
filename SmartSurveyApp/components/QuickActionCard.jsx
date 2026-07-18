import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';

export default function QuickActionCard({ title, subtitle, icon, color, onPress }) {
  const theme = AppColors.dark;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
      activeOpacity={0.75}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={26} color={color} />
      </View>
      <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]} numberOfLines={1}>{subtitle}</Text>
      <View style={[styles.arrow, { backgroundColor: color + '15' }]}>
        <Ionicons name="arrow-forward" size={14} color={color} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1, borderRadius: 18, padding: 16, borderWidth: 1,
    minHeight: 140, justifyContent: 'space-between',
    shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18, shadowRadius: 8, elevation: 4,
  },
  iconContainer: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  title: { fontSize: 14, fontWeight: '700', lineHeight: 18, flex: 1 },
  subtitle: { fontSize: 11, fontWeight: '400', marginTop: 2 },
  arrow: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginTop: 8, alignSelf: 'flex-end' },
});
