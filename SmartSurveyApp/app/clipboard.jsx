// @ts-nocheck
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput,
  TouchableOpacity, Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

export default function ClipboardScreen() {
  const { surveys, lastLocation, lastContactNumber } = useSurvey();
  const theme = AppColors.dark;
  const [pastedText, setPastedText] = useState('');
  const latestSurvey = surveys[0];

  const copyText = async (text, label) => {
    if (!text) {
      Alert.alert('Nothing to Copy', `No ${label} available yet.`);
      return;
    }
    await Clipboard.setStringAsync(String(text));
    Alert.alert('📋 Copied!', `${label} copied to clipboard.`);
  };

  const pasteNotes = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) {
      setPastedText(text);
      Alert.alert('📋 Pasted', 'Content pasted from clipboard successfully.');
    } else {
      Alert.alert('Empty', 'Clipboard is empty. Nothing to paste.');
    }
  };

  const clearClipboard = () => {
    Alert.alert('Clear Clipboard', 'Are you sure you want to clear all clipboard data?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await Clipboard.setStringAsync('');
          setPastedText('');
          Alert.alert('✅ Cleared', 'Clipboard data has been cleared.');
        },
      },
    ]);
  };

  const ACTION_ITEMS = [
    {
      icon: 'document-outline',
      label: 'Copy Survey ID',
      subtitle: latestSurvey ? `Latest: ${latestSurvey.id.slice(0, 14)}...` : 'No surveys yet',
      color: AppColors.primary,
      onPress: () => copyText(latestSurvey?.id, 'Survey ID'),
    },
    {
      icon: 'call-outline',
      label: 'Copy Contact Number',
      subtitle: lastContactNumber || 'No contact copied yet',
      color: AppColors.secondary,
      onPress: () => copyText(lastContactNumber, 'Contact Number'),
    },
    {
      icon: 'location-outline',
      label: 'Copy Current Location',
      subtitle: lastLocation || 'Fetch location first',
      color: AppColors.warning,
      onPress: () => copyText(lastLocation, 'Location'),
    },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Clipboard" subtitle="Copy, Paste & Manage" showMenu />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Copy Actions */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Copy Actions</Text>
        {ACTION_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.label}
            onPress={item.onPress}
            style={[styles.actionCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: item.color + '20' }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <View style={styles.actionText}>
              <Text style={[styles.actionLabel, { color: theme.text }]}>{item.label}</Text>
              <Text style={[styles.actionSub, { color: theme.textMuted }]} numberOfLines={1}>
                {item.subtitle}
              </Text>
            </View>
            <Ionicons name="copy-outline" size={18} color={item.color} />
          </TouchableOpacity>
        ))}

        {/* Paste Notes */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Paste Notes</Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <TextInput
            style={[styles.textArea, {
              backgroundColor: theme.background,
              color: theme.text,
              borderColor: theme.inputBorder,
            }]}
            placeholder="Pasted content will appear here..."
            placeholderTextColor={theme.placeholder}
            value={pastedText}
            onChangeText={setPastedText}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
          <View style={styles.pasteRow}>
            <TouchableOpacity
              onPress={pasteNotes}
              style={[styles.pasteBtn, { backgroundColor: AppColors.primary + '18' }]}
              activeOpacity={0.7}
            >
              <Ionicons name="clipboard-outline" size={16} color={AppColors.primary} />
              <Text style={[styles.pasteBtnText, { color: AppColors.primary }]}>Paste from Clipboard</Text>
            </TouchableOpacity>
            {pastedText.length > 0 && (
              <TouchableOpacity
                onPress={() => setPastedText('')}
                style={[styles.clearTextBtn, { backgroundColor: theme.background, borderColor: theme.cardBorder }]}
                activeOpacity={0.7}
              >
                <Ionicons name="close-outline" size={16} color={theme.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Clear Clipboard */}
        <TouchableOpacity
          onPress={clearClipboard}
          style={[styles.clearBtn, { backgroundColor: AppColors.danger + '18', borderColor: AppColors.danger + '30' }]}
          activeOpacity={0.8}
        >
          <Ionicons name="trash-outline" size={18} color={AppColors.danger} />
          <Text style={[styles.clearBtnText, { color: AppColors.danger }]}>Clear Clipboard Data</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '800', marginBottom: 10, marginTop: 4 },
  actionCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, elevation: 2,
  },
  actionIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionText: { flex: 1 },
  actionLabel: { fontSize: 14, fontWeight: '700' },
  actionSub: { fontSize: 12, marginTop: 2 },
  card: { borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 14 },
  textArea: {
    borderWidth: 1, borderRadius: 10, padding: 12,
    fontSize: 14, minHeight: 100, marginBottom: 10,
  },
  pasteRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pasteBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingVertical: 10, borderRadius: 10, justifyContent: 'center',
  },
  pasteBtnText: { fontSize: 13, fontWeight: '700' },
  clearTextBtn: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1,
  },
  clearBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, borderRadius: 14, paddingVertical: 14, borderWidth: 1,
  },
  clearBtnText: { fontSize: 14, fontWeight: '700' },
});
