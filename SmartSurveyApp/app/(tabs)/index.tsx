// @ts-nocheck
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';
import QuickActionCard from '@/components/QuickActionCard';
import SurveyCard from '@/components/SurveyCard';

const QUICK_ACTIONS = [
  { title: 'New Survey',   subtitle: 'Create inspection', icon: 'clipboard-outline', color: AppColors.primary,   route: '/create'   },
  { title: 'Camera',       subtitle: 'Capture site photo', icon: 'camera-outline',   color: AppColors.secondary, route: '/camera'   },
  { title: 'Contacts',     subtitle: 'Browse clients',     icon: 'people-outline',   color: AppColors.warning,   route: '/contacts' },
  { title: 'Location',     subtitle: 'GPS coordinates',    icon: 'location-outline', color: AppColors.danger,    route: '/location' },
];

export default function DashboardScreen() {
  const { student, surveys } = useSurvey();
  const router = useRouter();
  const theme = AppColors.dark;
  const recentSurveys = surveys.slice(0, 3);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '☀️ Good Morning';
    if (hour < 17) return '🌤 Good Afternoon';
    return '🌙 Good Evening';
  };

  const formatDate = () =>
    new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' });

  const initials = student.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title={student.name} subtitle={formatDate()} showMenu />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Welcome Banner */}
        <View style={[styles.welcomeBanner, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.welcomeLeft}>
            <Text style={[styles.greetingText, { color: theme.textMuted }]}>{getGreeting()}</Text>
            <Text style={[styles.welcomeName, { color: theme.text }]}>{student.name}</Text>
          </View>
          <View style={styles.bigAvatar}>
            <Text style={styles.bigAvatarText}>{initials}</Text>
          </View>
        </View>

        {/* Student Details Card */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.cardHeader}>
            <Ionicons name="school-outline" size={18} color={AppColors.primary} />
            <Text style={[styles.cardTitle, { color: theme.text }]}>Student Details</Text>
          </View>
          <View style={styles.detailColumn}>
            <Text style={[styles.detailText, { color: theme.text }]}>Name: {student.name}</Text>
            <Text style={[styles.detailText, { color: theme.text }]}>Roll No: {student.rollNumber}</Text>
            <Text style={[styles.detailText, { color: theme.text }]}>Project: {student.subject}</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {QUICK_ACTIONS.map(action => (
            <View key={action.route} style={styles.quickActionItem}>
              <QuickActionCard
                title={action.title}
                subtitle={action.subtitle}
                icon={action.icon}
                color={action.color}
                onPress={() => router.push(action.route)}
              />
            </View>
          ))}
        </View>

        {/* Recent Surveys */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Surveys</Text>
          <TouchableOpacity
            onPress={() => router.push('/create')}
            style={[styles.seeAllBtn, { backgroundColor: AppColors.primary + '20' }]}
          >
            <Text style={[styles.seeAllText, { color: AppColors.primary }]}>+ New</Text>
          </TouchableOpacity>
        </View>

        {recentSurveys.length === 0 ? (
          <View style={[styles.emptyState, { backgroundColor: theme.card }]}>
            <Ionicons name="clipboard-outline" size={48} color={theme.textMuted} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Surveys Yet</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              Start by creating your first field survey.
            </Text>
          </View>
        ) : (
          recentSurveys.map(survey => <SurveyCard key={survey.id} survey={survey} />)
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollView: { flex: 1 },
  content: { padding: 16 },
  welcomeBanner: {
    borderRadius: 20, padding: 20, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between',
    marginBottom: 14, borderWidth: 1,
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12, shadowRadius: 12, elevation: 5,
  },
  welcomeLeft: { flex: 1, paddingRight: 12 },
  greetingText: { fontSize: 13, fontWeight: '500', marginBottom: 4 },
  welcomeName: { fontSize: 22, fontWeight: '800', letterSpacing: 0.2 },
  bigAvatar: {
    width: 72, height: 72, borderRadius: 24,
    backgroundColor: AppColors.primary,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 10, elevation: 8,
  },
  bigAvatarText: { color: '#fff', fontSize: 26, fontWeight: '800', letterSpacing: 1 },
  card: {
    borderRadius: 18, padding: 16, marginBottom: 14, borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12, shadowRadius: 6, elevation: 3,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  cardTitle: { fontSize: 15, fontWeight: '700' },
  detailColumn: { flexDirection: 'column', gap: 8 },
  detailText: { fontSize: 15, fontWeight: '500' },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 12, letterSpacing: 0.2 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  seeAllBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  seeAllText: { fontSize: 13, fontWeight: '700' },
  quickActionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
  quickActionItem: { width: '47%' },
  emptyState: { borderRadius: 18, padding: 36, alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
  emptyText: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
});
