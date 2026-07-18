import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, Alert, ActivityIndicator, RefreshControl,
} from 'react-native';
import * as Contacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

export default function ContactsScreen() {
  const { setLastContactNumber } = useSurvey();
  const [contacts, setContacts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [permission, setPermission] = useState(null);
  const theme = AppColors.dark;

  const loadContacts = async () => {
    setLoading(true);
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      setPermission(status);
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Contacts access is needed to display your contacts list.');
        setLoading(false);
        return;
      }
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],
      });
      const sorted = [...data].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      setContacts(sorted);
      setFiltered(sorted);
    } catch {
      Alert.alert('Error', 'Failed to load contacts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadContacts(); }, []);

  useEffect(() => {
    if (!search.trim()) { setFiltered(contacts); return; }
    const q = search.toLowerCase();
    setFiltered(contacts.filter(c =>
      (c.name || '').toLowerCase().includes(q) ||
      (c.phoneNumbers?.[0]?.number || '').includes(q)
    ));
  }, [search, contacts]);

  const copyToClipboard = async (contact) => {
    const phone = contact.phoneNumbers?.[0]?.number || '';
    const email = contact.emails?.[0]?.email || '';
    const text = `Name: ${contact.name}\nPhone: ${phone}${email ? `\nEmail: ${email}` : ''}`;
    await Clipboard.setStringAsync(text);
    if (phone) setLastContactNumber(phone);
    Alert.alert('📋 Copied!', `${contact.name}'s details copied to clipboard.`);
  };

  const getInitials = (name) =>
    (name || '?').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const getAvatarColor = (name) => {
    const colors = [AppColors.primary, AppColors.secondary, AppColors.warning, AppColors.danger, AppColors.success];
    const idx = (name || '').charCodeAt(0) % colors.length;
    return colors[idx];
  };

  const renderItem = ({ item }) => {
    const phone = item.phoneNumbers?.[0]?.number || 'No number';
    const email = item.emails?.[0]?.email;
    const avatarColor = getAvatarColor(item.name);

    return (
      <View style={[styles.contactCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={[styles.avatar, { backgroundColor: avatarColor + '25' }]}>
          <Text style={[styles.avatarText, { color: avatarColor }]}>{getInitials(item.name)}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Text style={[styles.contactName, { color: theme.text }]} numberOfLines={1}>{item.name || 'Unknown'}</Text>
          <View style={styles.contactRow}>
            <Ionicons name="call-outline" size={12} color={theme.textMuted} />
            <Text style={[styles.contactSub, { color: theme.textMuted }]}>{phone}</Text>
          </View>
          {email ? (
            <View style={styles.contactRow}>
              <Ionicons name="mail-outline" size={12} color={theme.textMuted} />
              <Text style={[styles.contactSub, { color: theme.textMuted }]} numberOfLines={1}>{email}</Text>
            </View>
          ) : null}
        </View>
        <TouchableOpacity
          onPress={() => copyToClipboard(item)}
          style={[styles.copyBtn, { backgroundColor: AppColors.primary + '18' }]}
          activeOpacity={0.7}
        >
          <Ionicons name="copy-outline" size={18} color={AppColors.primary} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Contacts" subtitle="Device contact list" showMenu />

      <View style={styles.content}>
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Ionicons name="search-outline" size={18} color={theme.textMuted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search by name or phone..."
            placeholderTextColor={theme.placeholder}
            style={[styles.searchInput, { color: theme.text }]}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={theme.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Count Bar */}
        <View style={styles.countBar}>
          <Text style={[styles.countText, { color: theme.textMuted }]}>
            {filtered.length} contact{filtered.length !== 1 ? 's' : ''}
          </Text>
          <TouchableOpacity onPress={loadContacts} style={styles.reloadBtn} activeOpacity={0.7}>
            <Ionicons name="refresh-outline" size={16} color={AppColors.primary} />
            <Text style={[styles.reloadText, { color: AppColors.primary }]}>Refresh</Text>
          </TouchableOpacity>
        </View>

        {/* List / States */}
        {loading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={AppColors.primary} />
            <Text style={[styles.loadingText, { color: theme.textMuted }]}>Loading contacts...</Text>
          </View>
        ) : permission === 'denied' ? (
          <View style={styles.centered}>
            <Ionicons name="lock-closed-outline" size={56} color={theme.textMuted} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>Permission Required</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>Grant contacts permission to view your contacts.</Text>
            <TouchableOpacity onPress={loadContacts} style={[styles.retryBtn, { backgroundColor: AppColors.primary }]}>
              <Text style={styles.retryText}>Grant Permission</Text>
            </TouchableOpacity>
          </View>
        ) : filtered.length === 0 ? (
          <View style={styles.centered}>
            <Ionicons name="people-outline" size={56} color={theme.textMuted} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Contacts Found</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>Try a different search term.</Text>
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item, i) => item.id || String(i)}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 30 }}
            refreshControl={
              <RefreshControl
                refreshing={loading}
                onRefresh={loadContacts}
                tintColor={AppColors.primary}
                colors={[AppColors.primary]}
              />
            }
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flex: 1, padding: 16 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 14, paddingVertical: 12, borderRadius: 14, borderWidth: 1, marginBottom: 10,
  },
  searchInput: { flex: 1, fontSize: 15, fontWeight: '400' },
  countBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  countText: { fontSize: 13, fontWeight: '500' },
  reloadBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reloadText: { fontSize: 13, fontWeight: '600' },
  contactCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 12, borderRadius: 14, borderWidth: 1, marginBottom: 8,
  },
  avatar: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 16, fontWeight: '800' },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 15, fontWeight: '700', marginBottom: 3 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 1 },
  contactSub: { fontSize: 12, fontWeight: '400', flex: 1 },
  copyBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  loadingText: { fontSize: 14, fontWeight: '500', marginTop: 8 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginTop: 8 },
  emptyText: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
  retryBtn: { marginTop: 12, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14 },
  retryText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
