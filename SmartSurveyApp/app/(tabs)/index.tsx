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
  const { student, surveys, todaySurveyCount } = useSurvey();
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

  const initials = student.name.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Dashboard" subtitle={formatDate()} showMenu />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Welcome Banner */}
        <View style={[styles.welcomeBanner, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.welcomeLeft}>
            <Text style={[styles.greetingText, { color: theme.textMuted }]}>{getGreeting()}</Text>
            <Text style={[styles.welcomeName, { color: theme.text }]}>{student.name}!</Text>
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
          <View style={styles.detailGrid}>
            <DetailItem icon="id-card-outline"    label="Roll No."  value={student.rollNumber} />
            <DetailItem icon="git-branch-outline" label="Branch"    value={student.branch} />
            <DetailItem icon="layers-outline"     label="Semester"  value={student.semester} />
            <DetailItem icon="book-outline"       label="Subject"   value={student.subject} />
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

function DetailItem({ icon, label, value }) {
  const theme = AppColors.dark;
  return (
    <View style={styles.detailItem}>
      <View style={styles.detailRow}>
        <Ionicons name={icon} size={14} color={AppColors.primary} />
        <Text style={[styles.detailLabel, { color: theme.textMuted }]}>{label}</Text>
      </View>
      <Text style={[styles.detailValue, { color: theme.text }]} numberOfLines={2}>{value}</Text>
    </View>
  );
}

function StatCard({ icon, label, value, color }) {
  const theme = AppColors.dark;
  return (
    <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.textMuted }]}>{label}</Text>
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
  welcomeSub: { fontSize: 12, marginTop: 4, lineHeight: 16 },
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
  detailGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  detailItem: { width: '47%' },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  detailLabel: { fontSize: 11, fontWeight: '500', letterSpacing: 0.3 },
  detailValue: { fontSize: 13, fontWeight: '600', lineHeight: 18 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1, borderRadius: 16, padding: 14, alignItems: 'center', borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, elevation: 2,
  },
  statIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '800' },
  statLabel: { fontSize: 10, fontWeight: '500', textAlign: 'center', marginTop: 2, letterSpacing: 0.3 },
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
