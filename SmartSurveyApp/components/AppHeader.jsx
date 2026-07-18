import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';

export default function AppHeader({ title, subtitle, showMenu = true, showBack = false, rightAction }) {
  const navigation = useNavigation();
  const theme = AppColors.dark;

  const handleMenuPress = () => navigation.dispatch(DrawerActions.openDrawer());
  const handleBackPress = () => navigation.goBack();

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      <View style={styles.leftSection}>
        {showBack ? (
          <TouchableOpacity onPress={handleBackPress} style={styles.iconButton} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
        ) : showMenu ? (
          <TouchableOpacity onPress={handleMenuPress} style={styles.iconButton} activeOpacity={0.7}>
            <Ionicons name="menu" size={26} color={theme.text} />
          </TouchableOpacity>
        ) : null}
        <View style={styles.logoDot}>
          <View style={styles.logoDotInner} />
        </View>
      </View>

      <View style={styles.titleSection}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: theme.textMuted }]} numberOfLines={1}>{subtitle}</Text>
        ) : null}
      </View>

      <View style={styles.rightSection}>
        {rightAction ? (
          <TouchableOpacity onPress={rightAction.onPress} style={styles.iconButton} activeOpacity={0.7}>
            <Ionicons name={rightAction.icon} size={24} color={AppColors.primary} />
          </TouchableOpacity>
        ) : (
          <View style={styles.avatarBadge}>
            <Text style={styles.avatarText}>AJ</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 10 : 50,
    paddingBottom: 14,
    paddingHorizontal: 16,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.dark.divider,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  leftSection: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  titleSection: { flex: 1 },
  rightSection: { alignItems: 'flex-end' },
  iconButton: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: AppColors.dark.card,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 18, fontWeight: '700', letterSpacing: 0.2 },
  subtitle: { fontSize: 12, marginTop: 1, fontWeight: '400' },
  logoDot: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: AppColors.primary + '40',
    alignItems: 'center', justifyContent: 'center',
  },
  logoDotInner: { width: 6, height: 6, borderRadius: 3, backgroundColor: AppColors.primary },
  avatarBadge: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: AppColors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 13, fontWeight: '700', letterSpacing: 0.5 },
});
