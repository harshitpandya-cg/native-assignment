import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';

const PRIORITY_CONFIG = {
  HIGH:   { color: AppColors.Priority.HIGH.color,   bg: AppColors.Priority.HIGH.bg,   icon: 'alert-circle' },
  MEDIUM: { color: AppColors.Priority.MEDIUM.color, bg: AppColors.Priority.MEDIUM.bg, icon: 'time' },
  LOW:    { color: AppColors.Priority.LOW.color,    bg: AppColors.Priority.LOW.bg,    icon: 'checkmark-circle' },
};

export default function SurveyCard({ survey, onDelete, compact = false }) {
  const theme = AppColors.dark;
  const pConfig = PRIORITY_CONFIG[survey.priority];

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      {/* Top row */}
      <View style={styles.topRow}>
        <View style={styles.siteInfo}>
          <View style={[styles.priorityBadge, { backgroundColor: pConfig.bg }]}>
            <Ionicons name={pConfig.icon} size={12} color={pConfig.color} />
            <Text style={[styles.priorityText, { color: pConfig.color }]}>{survey.priority}</Text>
          </View>
          <Text style={[styles.date, { color: theme.textMuted }]}>{formatDate(survey.date)}</Text>
        </View>
        {onDelete && (
          <TouchableOpacity
            onPress={() => onDelete(survey.id)}
            style={styles.deleteBtn}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={16} color={AppColors.danger} />
          </TouchableOpacity>
        )}
      </View>

      {/* Site Name */}
      <Text style={[styles.siteName, { color: theme.text }]} numberOfLines={1}>
        {survey.siteName}
      </Text>

      {/* Client */}
      <View style={styles.row}>
        <Ionicons name="person-outline" size={13} color={theme.textMuted} />
        <Text style={[styles.metaText, { color: theme.textSecondary }]} numberOfLines={1}>
          {survey.clientName}
        </Text>
      </View>

      {!compact && (
        <>
          <Text style={[styles.description, { color: theme.textMuted }]} numberOfLines={2}>
            {survey.description}
          </Text>
          {survey.location ? (
            <View style={styles.row}>
              <Ionicons name="location-outline" size={13} color={theme.textMuted} />
              <Text style={[styles.metaText, { color: theme.textMuted }]} numberOfLines={1}>
                {survey.location}
              </Text>
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6, elevation: 3,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  siteInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  priorityBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  priorityText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  date: { fontSize: 11, fontWeight: '500' },
  siteName: { fontSize: 16, fontWeight: '700', marginBottom: 6, letterSpacing: 0.1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 4 },
  metaText: { fontSize: 13, flex: 1, fontWeight: '500' },
  description: { fontSize: 13, lineHeight: 18, marginTop: 6, marginBottom: 4 },
  deleteBtn: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: AppColors.danger + '18',
    alignItems: 'center', justifyContent: 'center',
  },
});
