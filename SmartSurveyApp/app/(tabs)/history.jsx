// @ts-nocheck
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

const FILTERS = ['ALL', 'HIGH', 'MEDIUM', 'LOW'];

const PRIORITY_COLOR = {
  HIGH: AppColors.danger,
  MEDIUM: AppColors.warning,
  LOW: AppColors.success,
};

export default function HistoryScreen() {
  const { surveys, deleteSurvey } = useSurvey();
  const router = useRouter();
  const theme = AppColors.dark;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');

  const filtered = surveys.filter((s) => {
    const matchSearch =
      s.siteName.toLowerCase().includes(search.toLowerCase()) ||
      s.clientName.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'ALL' || s.priority === filter;
    return matchSearch && matchFilter;
  });

  const confirmDelete = (id, name) => {
    Alert.alert(
      '🗑 Delete Survey',
      `Delete "${name}"? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteSurvey(id) },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
      onPress={() => router.push(`/survey-preview?id=${item.id}`)}
      activeOpacity={0.8}
    >
      <View style={styles.cardTop}>
        <View style={[styles.priorityBadge, { backgroundColor: PRIORITY_COLOR[item.priority] + '20' }]}>
          <Ionicons
            name={item.priority === 'HIGH' ? 'alert-circle' : item.priority === 'MEDIUM' ? 'time' : 'checkmark-circle'}
            size={11}
            color={PRIORITY_COLOR[item.priority]}
          />
          <Text style={[styles.priorityText, { color: PRIORITY_COLOR[item.priority] }]}>
            {item.priority}
          </Text>
        </View>
        <Text style={[styles.dateText, { color: theme.textMuted }]}>{item.date}</Text>
        <TouchableOpacity
          onPress={() => confirmDelete(item.id, item.siteName)}
          style={[styles.deleteBtn, { backgroundColor: AppColors.danger + '18' }]}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={16} color={AppColors.danger} />
        </TouchableOpacity>
      </View>

      <Text style={[styles.siteName, { color: theme.text }]} numberOfLines={1}>
        {item.siteName}
      </Text>

      <View style={styles.row}>
        <Ionicons name="person-outline" size={13} color={theme.textMuted} />
        <Text style={[styles.metaText, { color: theme.textSecondary }]} numberOfLines={1}>
          {item.clientName}
        </Text>
      </View>

      {item.location ? (
        <View style={styles.row}>
          <Ionicons name="location-outline" size={13} color={theme.textMuted} />
          <Text style={[styles.metaText, { color: theme.textMuted }]} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
      ) : null}

      <View style={styles.viewRow}>
        <Text style={[styles.viewText, { color: AppColors.primary }]}>View Details →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader
        title="Survey History"
        subtitle={`${surveys.length} total surveys`}
        showMenu
      />

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBox, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Ionicons name="search-outline" size={18} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search by site or client..."
            placeholderTextColor={theme.placeholder}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={theme.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Priority Filter */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[
              styles.filterBtn,
              {
                backgroundColor: filter === f ? AppColors.primary : theme.card,
                borderColor: filter === f ? AppColors.primary : theme.cardBorder,
              },
            ]}
            activeOpacity={0.7}
          >
            <Text style={[styles.filterText, { color: filter === f ? '#fff' : theme.textMuted }]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
        <Text style={[styles.countText, { color: theme.textMuted }]}>
          {filtered.length} found
        </Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={[styles.empty, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Ionicons name="documents-outline" size={52} color={theme.textMuted} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Surveys Found</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              {search
                ? 'Try a different search term or clear the filter.'
                : 'Create your first survey to get started.'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderRadius: 14, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10,
  },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '500' },
  filterRow: {
    flexDirection: 'row', gap: 8, paddingHorizontal: 16,
    paddingVertical: 10, alignItems: 'center',
  },
  filterBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  filterText: { fontSize: 12, fontWeight: '700' },
  countText: { marginLeft: 'auto', fontSize: 12, fontWeight: '500' },
  listContent: { padding: 16, paddingTop: 4 },
  card: {
    borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12, elevation: 3,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  priorityBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  priorityText: { fontSize: 11, fontWeight: '700' },
  dateText: { flex: 1, fontSize: 11 },
  deleteBtn: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  siteName: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 3 },
  metaText: { fontSize: 13, flex: 1 },
  viewRow: { marginTop: 8, alignItems: 'flex-end' },
  viewText: { fontSize: 12, fontWeight: '700' },
  empty: {
    borderRadius: 18, padding: 40, alignItems: 'center',
    gap: 8, borderWidth: 1, marginTop: 20,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
  emptyText: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
});
