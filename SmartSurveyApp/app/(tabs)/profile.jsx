// @ts-nocheck
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

export default function ProfileScreen() {
  const { student, surveys, photos, todaySurveyCount } = useSurvey();
  const theme = AppColors.dark;

  const initials = student.name.split(' ').map((n) => n[0]).join('').slice(0, 2);

  const copyRollNumber = async () => {
    await Clipboard.setStringAsync(student.rollNumber);
    Alert.alert('📋 Copied!', `Roll No. "${student.rollNumber}" copied to clipboard.`);
  };

  const statsData = [
    { label: 'Total Surveys',  value: String(surveys.length),                                    icon: 'documents-outline',    color: AppColors.primary   },
    { label: "Today's",        value: String(todaySurveyCount),                                   icon: 'today-outline',        color: AppColors.secondary },
    { label: 'High Priority',  value: String(surveys.filter((s) => s.priority === 'HIGH').length), icon: 'alert-circle-outline', color: AppColors.danger    },
    { label: 'Photos Taken',   value: String(photos.length),                                      icon: 'camera-outline',       color: AppColors.warning   },
  ];

  const profileDetails = [
    { icon: 'person-outline',     label: 'Full Name',   value: student.name },
    { icon: 'id-card-outline',    label: 'Roll Number', value: student.rollNumber },
    { icon: 'git-branch-outline', label: 'Branch',      value: student.branch },
    { icon: 'layers-outline',     label: 'Semester',    value: student.semester },
    { icon: 'school-outline',     label: 'Institution', value: student.college },
    { icon: 'book-outline',       label: 'Subject',     value: student.subject },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="My Profile" subtitle="Student & App Information" showMenu />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Profile Hero */}
        <View style={[styles.heroCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.avatarGlow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.onlineBadge}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Active</Text>
            </View>
          </View>

          <Text style={[styles.heroName, { color: theme.text }]}>{student.name}</Text>
          <Text style={[styles.heroRole, { color: AppColors.primary }]}>Field Survey Inspector</Text>
          <Text style={[styles.heroBranch, { color: theme.textMuted }]}>{student.branch}</Text>

          <TouchableOpacity
            onPress={copyRollNumber}
            style={[styles.rollBadge, {
              backgroundColor: AppColors.primary + '18',
              borderColor: AppColors.primary + '40',
            }]}
            activeOpacity={0.7}
          >
            <Ionicons name="id-card-outline" size={14} color={AppColors.primary} />
            <Text style={[styles.rollText, { color: AppColors.primary }]}>{student.rollNumber}</Text>
            <Ionicons name="copy-outline" size={14} color={AppColors.primary} />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Survey Statistics</Text>
        <View style={styles.statsGrid}>
          {statsData.map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
            >
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <Ionicons name={stat.icon} size={18} color={stat.color} />
              </View>
              <Text style={[styles.statValue, { color: theme.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.textMuted }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Academic Details */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Academic Details</Text>
        <View style={[styles.detailsCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          {profileDetails.map((d, i) => (
            <View key={d.label}>
              <View style={styles.detailRow}>
                <View style={[styles.detailIcon, { backgroundColor: AppColors.primary + '15' }]}>
                  <Ionicons name={d.icon} size={16} color={AppColors.primary} />
                </View>
                <View style={styles.detailTextArea}>
                  <Text style={[styles.detailLabel, { color: theme.textMuted }]}>{d.label}</Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>{d.value}</Text>
                </View>
              </View>
              {i < profileDetails.length - 1 && (
                <View style={[styles.divider, { backgroundColor: theme.divider }]} />
              )}
            </View>
          ))}
        </View>

        {/* App Info */}
        <View style={[styles.appInfoCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.appInfoIcon, { backgroundColor: AppColors.primary + '20' }]}>
            <Ionicons name="phone-portrait-outline" size={22} color={AppColors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.appInfoTitle, { color: theme.text }]}>Smart Field Survey App</Text>
            <Text style={[styles.appInfoSub, { color: theme.textMuted }]}>
              Version 1.0.0 · Built with Expo & React Native
            </Text>
            <Text style={[styles.appInfoSub, { color: theme.textMuted }]}>
              Camera · Location · Contacts · Clipboard
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  heroCard: {
    borderRadius: 22, padding: 24, alignItems: 'center',
    borderWidth: 1, marginBottom: 20,
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, elevation: 4,
  },
  avatarGlow: { alignItems: 'center', marginBottom: 14 },
  avatar: {
    width: 88, height: 88, borderRadius: 28,
    backgroundColor: AppColors.primary,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5, shadowRadius: 14, elevation: 10,
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '800', letterSpacing: 1 },
  onlineBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: AppColors.success },
  onlineText: { fontSize: 12, color: AppColors.success, fontWeight: '600' },
  heroName: { fontSize: 22, fontWeight: '800', letterSpacing: 0.2, textAlign: 'center' },
  heroRole: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  heroBranch: { fontSize: 13, marginTop: 3, textAlign: 'center' },
  rollBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14,
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1,
  },
  rollText: { fontSize: 13, fontWeight: '700', letterSpacing: 0.5 },
  sectionTitle: { fontSize: 15, fontWeight: '800', marginBottom: 12, letterSpacing: 0.2 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  statCard: { width: '47%', borderRadius: 14, padding: 14, alignItems: 'center', borderWidth: 1 },
  statIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  statValue: { fontSize: 22, fontWeight: '800' },
  statLabel: { fontSize: 11, fontWeight: '500', marginTop: 2, textAlign: 'center' },
  detailsCard: { borderRadius: 16, padding: 4, borderWidth: 1, marginBottom: 16 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  detailIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  detailTextArea: { flex: 1 },
  detailLabel: { fontSize: 11, fontWeight: '500', marginBottom: 2, letterSpacing: 0.3 },
  detailValue: { fontSize: 14, fontWeight: '600', lineHeight: 18 },
  divider: { height: 1, marginLeft: 60 },
  appInfoCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 14,
    borderRadius: 16, padding: 16, borderWidth: 1,
  },
  appInfoIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  appInfoTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  appInfoSub: { fontSize: 12, lineHeight: 17 },
});
