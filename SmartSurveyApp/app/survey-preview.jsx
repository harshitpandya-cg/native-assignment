// @ts-nocheck
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput,
  TouchableOpacity, Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

const PRIORITY_COLOR = {
  HIGH: AppColors.danger,
  MEDIUM: AppColors.warning,
  LOW: AppColors.success,
};

export default function SurveyPreviewScreen() {
  const { id } = useLocalSearchParams();
  const { surveys, editSurvey } = useSurvey();
  const router = useRouter();
  const theme = AppColors.dark;

  const survey = surveys.find((s) => s.id === id);

  const [editing, setEditing] = useState(false);
  const [notes, setNotes] = useState('');
  const [editData, setEditData] = useState(
    survey ? { ...survey } : {}
  );

  if (!survey) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <AppHeader title="Survey Preview" showBack />
        <View style={styles.notFound}>
          <Ionicons name="alert-circle-outline" size={52} color={theme.textMuted} />
          <Text style={[styles.notFoundText, { color: theme.text }]}>Survey not found.</Text>
        </View>
      </View>
    );
  }

  const pColor = PRIORITY_COLOR[survey.priority] || AppColors.primary;

  const copySurveyId = async () => {
    await Clipboard.setStringAsync(survey.id);
    Alert.alert('📋 Copied', `Survey ID "${survey.id.slice(0, 10)}..." copied.`);
  };

  const pasteNotes = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) {
      setNotes(text);
      Alert.alert('📋 Pasted', 'Content pasted from clipboard.');
    } else {
      Alert.alert('Empty', 'Clipboard is empty. Nothing to paste.');
    }
  };

  const handleSave = () => {
    editSurvey(survey.id, editData);
    setEditing(false);
    Alert.alert('✅ Saved', 'Survey updated successfully.');
  };

  const handleSubmit = () => {
    Alert.alert(
      '✅ Submit Survey',
      `Submit "${survey.siteName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Submit',
          onPress: () => {
            Alert.alert('✅ Submitted!', 'Survey has been submitted successfully.', [
              { text: 'Go to Dashboard', onPress: () => router.push('/') },
            ]);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader
        title="Survey Preview"
        subtitle={editing ? 'Edit Mode' : survey.siteName}
        showBack
        rightAction={
          editing
            ? { icon: 'checkmark-circle-outline', onPress: handleSave }
            : { icon: 'create-outline', onPress: () => setEditing(true) }
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Priority + ID Banner */}
        <View style={[styles.banner, { backgroundColor: pColor + '18', borderColor: pColor + '40' }]}>
          <Ionicons name="flag-outline" size={16} color={pColor} />
          <Text style={[styles.bannerPriority, { color: pColor }]}>{survey.priority} PRIORITY</Text>
          <TouchableOpacity onPress={copySurveyId} style={styles.idBtn} activeOpacity={0.7}>
            <Ionicons name="copy-outline" size={13} color={pColor} />
            <Text style={[styles.idText, { color: pColor }]}>ID: {survey.id.slice(0, 8)}</Text>
          </TouchableOpacity>
        </View>

        {/* Site Details Card */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            <Ionicons name="clipboard-outline" size={15} color={AppColors.primary} /> Site Details
          </Text>

          {editing ? (
            <>
              <EditableField
                label="Site Name"
                value={editData.siteName}
                onChange={(v) => setEditData((p) => ({ ...p, siteName: v }))}
                theme={theme}
              />
              <EditableField
                label="Client Name"
                value={editData.clientName}
                onChange={(v) => setEditData((p) => ({ ...p, clientName: v }))}
                theme={theme}
              />
              <EditableField
                label="Description"
                value={editData.description}
                onChange={(v) => setEditData((p) => ({ ...p, description: v }))}
                theme={theme}
                multiline
              />
              <EditableField
                label="Location"
                value={editData.location}
                onChange={(v) => setEditData((p) => ({ ...p, location: v }))}
                theme={theme}
              />
              <EditableField
                label="Date"
                value={editData.date}
                onChange={(v) => setEditData((p) => ({ ...p, date: v }))}
                theme={theme}
              />
            </>
          ) : (
            <>
              <FieldRow icon="business-outline" label="Site Name" value={survey.siteName} theme={theme} />
              <FieldRow icon="person-outline" label="Client" value={survey.clientName} theme={theme} />
              <FieldRow icon="document-text-outline" label="Description" value={survey.description} theme={theme} />
              <FieldRow icon="location-outline" label="Location" value={survey.location || 'Not specified'} theme={theme} />
              <FieldRow icon="calendar-outline" label="Date" value={survey.date} theme={theme} />
            </>
          )}
        </View>

        {/* Notes (Clipboard) Card */}
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            <Ionicons name="reader-outline" size={15} color={AppColors.primary} /> Notes
          </Text>
          <TextInput
            style={[styles.notesInput, {
              backgroundColor: theme.background,
              color: theme.text,
              borderColor: theme.inputBorder,
            }]}
            placeholder="Add notes or paste from clipboard..."
            placeholderTextColor={theme.placeholder}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <TouchableOpacity
            onPress={pasteNotes}
            style={[styles.pasteBtn, { backgroundColor: AppColors.primary + '18' }]}
            activeOpacity={0.7}
          >
            <Ionicons name="clipboard-outline" size={16} color={AppColors.primary} />
            <Text style={[styles.pasteBtnText, { color: AppColors.primary }]}>Paste from Clipboard</Text>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        {!editing && (
          <>
            <TouchableOpacity
              onPress={() => setEditing(true)}
              style={[styles.editBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              activeOpacity={0.8}
            >
              <Ionicons name="create-outline" size={18} color={AppColors.primary} />
              <Text style={[styles.editBtnText, { color: AppColors.primary }]}>Edit Survey</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSubmit}
              style={[styles.submitBtn, { backgroundColor: AppColors.primary }]}
              activeOpacity={0.85}
            >
              <Ionicons name="send" size={18} color="#fff" />
              <Text style={styles.submitText}>Submit Survey</Text>
            </TouchableOpacity>
          </>
        )}

        {editing && (
          <View style={styles.editActions}>
            <TouchableOpacity
              onPress={() => setEditing(false)}
              style={[styles.cancelBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.cancelBtnText, { color: theme.textMuted }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              style={[styles.saveBtn, { backgroundColor: AppColors.success }]}
              activeOpacity={0.85}
            >
              <Ionicons name="checkmark" size={18} color="#fff" />
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function FieldRow({ icon, label, value, theme }) {
  return (
    <View style={styles.fieldRow}>
      <Ionicons name={icon} size={15} color={AppColors.primary} />
      <View style={styles.fieldContent}>
        <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>{label}</Text>
        <Text style={[styles.fieldValue, { color: theme.text }]}>{value || '—'}</Text>
      </View>
    </View>
  );
}

function EditableField({ label, value, onChange, theme, multiline }) {
  return (
    <View style={styles.editField}>
      <Text style={[styles.editLabel, { color: theme.textMuted }]}>{label}</Text>
      <TextInput
        style={[styles.editInput, {
          backgroundColor: theme.background,
          color: theme.text,
          borderColor: theme.inputBorder,
          minHeight: multiline ? 72 : 44,
        }]}
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 16, fontWeight: '600' },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderRadius: 14, paddingHorizontal: 14,
    paddingVertical: 10, marginBottom: 14,
  },
  bannerPriority: { fontSize: 12, fontWeight: '700', flex: 1 },
  idBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  idText: { fontSize: 11, fontWeight: '600' },
  card: {
    borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, elevation: 3,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 14 },
  fieldRow: { flexDirection: 'row', gap: 10, marginBottom: 10, alignItems: 'flex-start' },
  fieldContent: { flex: 1 },
  fieldLabel: { fontSize: 11, fontWeight: '500', marginBottom: 2, letterSpacing: 0.3 },
  fieldValue: { fontSize: 14, fontWeight: '500', lineHeight: 20 },
  notesInput: {
    borderWidth: 1, borderRadius: 12, padding: 12,
    fontSize: 14, minHeight: 90, marginBottom: 10,
  },
  pasteBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingVertical: 10, borderRadius: 12, justifyContent: 'center',
  },
  pasteBtnText: { fontSize: 13, fontWeight: '700' },
  editBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    borderRadius: 14, paddingVertical: 14, borderWidth: 1, marginBottom: 10,
  },
  editBtnText: { fontSize: 15, fontWeight: '700' },
  submitBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    borderRadius: 16, paddingVertical: 16,
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, elevation: 6,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  editActions: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 14, paddingVertical: 14, borderWidth: 1 },
  cancelBtnText: { fontSize: 15, fontWeight: '600' },
  saveBtn: {
    flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, borderRadius: 14, paddingVertical: 14,
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  editField: { marginBottom: 12 },
  editLabel: { fontSize: 11, fontWeight: '500', marginBottom: 4, letterSpacing: 0.3 },
  editInput: {
    borderWidth: 1, borderRadius: 10, paddingHorizontal: 12,
    paddingVertical: 8, fontSize: 14,
  },
});
