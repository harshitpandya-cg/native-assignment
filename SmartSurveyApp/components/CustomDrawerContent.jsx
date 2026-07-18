import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Platform, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { AppColors } from '@/constants/theme';
import { useSurvey } from './SurveyContext';

const DRAWER_ITEMS = [
  { label: 'Dashboard',     route: '/',          icon: 'home-outline',        activeIcon: 'home'           },
  { label: 'Survey',        route: '/create',    icon: 'clipboard-outline',   activeIcon: 'clipboard'      },
  { label: 'Camera',        route: '/camera',    icon: 'camera-outline',      activeIcon: 'camera'         },
  { label: 'Contacts',      route: '/contacts',  icon: 'people-outline',      activeIcon: 'people'         },
  { label: 'Location',      route: '/location',  icon: 'navigate-outline',    activeIcon: 'navigate'       },
  { label: 'Clipboard',     route: '/clipboard', icon: 'clipboard-outline',   activeIcon: 'clipboard'      },
  { label: 'Settings',      route: '/settings',  icon: 'settings-outline',    activeIcon: 'settings'       },
];

export default function CustomDrawerContent(props) {
  const router = useRouter();
  const pathname = usePathname();
  const { student, surveys, todaySurveyCount } = useSurvey();
  const theme = AppColors.dark;

  const isActive = (route) => {
    if (route === '/') return pathname === '/' || pathname === '/index';
    return pathname.includes(route.replace('/(tabs)', ''));
  };

  const initials = student.name.split(' ').map((n) => n[0]).join('').slice(0, 2);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <View style={styles.avatarWrapper}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.onlineDot} />
        </View>
        <Text style={[styles.studentName, { color: theme.text }]}>{student.name}</Text>
        <Text style={[styles.rollNumber, { color: theme.textMuted }]}>{student.rollNumber}</Text>
        <Text style={[styles.branch, { color: AppColors.primary }]} numberOfLines={1}>
          {student.branch}
        </Text>
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: theme.card }]}>
            <Text style={[styles.statValue, { color: AppColors.primary }]}>{surveys.length}</Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>Total</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: theme.card }]}>
            <Text style={[styles.statValue, { color: AppColors.secondary }]}>{todaySurveyCount}</Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>Today</Text>
          </View>
        </View>
      </View>

      {/* Nav Items */}
      <ScrollView style={styles.navList} showsVerticalScrollIndicator={false}>
        <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>NAVIGATION</Text>
        {DRAWER_ITEMS.map((item) => {
          const active = isActive(item.route);
          return (
            <TouchableOpacity
              key={item.route + item.label}
              style={[styles.navItem, active && { backgroundColor: AppColors.primary + '18' }]}
              onPress={() => {
                router.push(item.route);
                props.navigation.closeDrawer();
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.navIconContainer, { backgroundColor: active ? AppColors.primary + '22' : theme.card }]}>
                <Ionicons
                  name={active ? item.activeIcon : item.icon}
                  size={20}
                  color={active ? AppColors.primary : theme.textMuted}
                />
              </View>
              <Text style={[
                styles.navLabel,
                { color: active ? AppColors.primary : theme.textSecondary },
                active && { fontWeight: '700' },
              ]}>
                {item.label}
              </Text>
              {active && <View style={[styles.activeBar, { backgroundColor: AppColors.primary }]} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { borderTopColor: theme.divider }]}>
        <View style={styles.footerContent}>
          <Ionicons name="shield-checkmark-outline" size={16} color={theme.textMuted} />
          <Text style={[styles.footerText, { color: theme.textMuted }]}>Smart Field Survey App v1.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 20 : 55,
    paddingBottom: 20, paddingHorizontal: 20,
    borderBottomWidth: 1, borderBottomColor: AppColors.dark.divider,
  },
  avatarWrapper: { position: 'relative', alignSelf: 'flex-start', marginBottom: 12 },
  avatar: {
    width: 64, height: 64, borderRadius: 22,
    backgroundColor: AppColors.primary,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 8, elevation: 6,
  },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '800', letterSpacing: 1 },
  onlineDot: {
    position: 'absolute', bottom: 2, right: 2,
    width: 14, height: 14, borderRadius: 7,
    backgroundColor: AppColors.success,
    borderWidth: 2, borderColor: AppColors.dark.surface,
  },
  studentName: { fontSize: 18, fontWeight: '800', letterSpacing: 0.2 },
  rollNumber: { fontSize: 12, marginTop: 2, fontWeight: '500', letterSpacing: 0.3 },
  branch: { fontSize: 12, fontWeight: '600', marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  statBox: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 10, fontWeight: '500', marginTop: 2, letterSpacing: 0.5 },
  navList: { flex: 1, paddingTop: 12, paddingHorizontal: 12 },
  sectionLabel: {
    fontSize: 10, fontWeight: '700', letterSpacing: 1.5,
    paddingHorizontal: 8, paddingVertical: 8,
  },
  navItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 12, paddingHorizontal: 10,
    borderRadius: 14, marginBottom: 4,
  },
  navIconContainer: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  navLabel: { fontSize: 15, fontWeight: '500', flex: 1 },
  activeBar: { width: 4, height: 24, borderRadius: 2 },
  footer: { borderTopWidth: 1, paddingVertical: 16, paddingHorizontal: 20 },
  footerContent: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  footerText: { fontSize: 12 },
});
