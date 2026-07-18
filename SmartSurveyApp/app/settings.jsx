// @ts-nocheck
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import AppHeader from '@/components/AppHeader';

export default function SettingsScreen() {
  const theme = AppColors.dark;

  const settings = [
    {
      section: 'App',
      items: [
        { icon: 'moon-outline', label: 'Dark Mode', value: 'Always On', color: AppColors.primary },
        { icon: 'language-outline', label: 'Language', value: 'English', color: AppColors.secondary },
        { icon: 'notifications-outline', label: 'Notifications', value: 'Enabled', color: AppColors.warning },
      ],
    },
    {
      section: 'Data',
      items: [
        { icon: 'shield-checkmark-outline', label: 'Privacy', value: 'Secure', color: AppColors.success },
        { icon: 'server-outline', label: 'Storage', value: 'Local Only', color: AppColors.info },
        { icon: 'sync-outline', label: 'Sync', value: 'Off', color: AppColors.danger },
      ],
    },
    {
      section: 'About',
      items: [
        { icon: 'phone-portrait-outline', label: 'App Version', value: '1.0.0', color: AppColors.primary },
        { icon: 'code-slash-outline', label: 'Built With', value: 'Expo + React Native', color: AppColors.secondary },
        { icon: 'school-outline', label: 'Purpose', value: 'Academic Project', color: AppColors.warning },
      ],
    },
  ];

  const handlePress = (label) => {
    Alert.alert(label, `"${label}" settings are managed by the system.`);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Settings" subtitle="App Preferences" showMenu />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* App Info Banner */}
        <View style={[styles.banner, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.appIcon, { backgroundColor: AppColors.primary }]}>
            <Ionicons name="clipboard" size={28} color="#fff" />
          </View>
          <View>
            <Text style={[styles.appName, { color: theme.text }]}>Smart Field Survey App</Text>
            <Text style={[styles.appSub, { color: theme.textMuted }]}>
              Built with Expo Camera, Location, Contacts & Clipboard
            </Text>
          </View>
        </View>

        {settings.map((group) => (
          <View key={group.section}>
            <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>{group.section.toUpperCase()}</Text>
            <View style={[styles.groupCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              {group.items.map((item, i) => (
                <View key={item.label}>
                  <TouchableOpacity
                    style={styles.settingRow}
                    onPress={() => handlePress(item.label)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.settingIcon, { backgroundColor: item.color + '20' }]}>
                      <Ionicons name={item.icon} size={18} color={item.color} />
                    </View>
                    <Text style={[styles.settingLabel, { color: theme.text }]}>{item.label}</Text>
                    <Text style={[styles.settingValue, { color: theme.textMuted }]}>{item.value}</Text>
                    <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
                  </TouchableOpacity>
                  {i < group.items.length - 1 && (
                    <View style={[styles.divider, { backgroundColor: theme.divider }]} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 20,
  },
  appIcon: {
    width: 52, height: 52, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, elevation: 6,
  },
  appName: { fontSize: 16, fontWeight: '700', marginBottom: 3 },
  appSub: { fontSize: 12, lineHeight: 16 },
  sectionTitle: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1.2,
    marginBottom: 8, marginTop: 4, paddingHorizontal: 4,
  },
  groupCard: {
    borderRadius: 16, borderWidth: 1, marginBottom: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 14, paddingVertical: 13,
  },
  settingIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  settingLabel: { flex: 1, fontSize: 14, fontWeight: '500' },
  settingValue: { fontSize: 13 },
  divider: { height: 1, marginLeft: 62 },
});
