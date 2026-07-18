import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput,
  TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';
import { useRouter } from 'expo-router';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

const PRIORITIES = [
  { key: 'HIGH',   label: 'High',   icon: 'alert-circle',    color: AppColors.danger  },
  { key: 'MEDIUM', label: 'Medium', icon: 'time',            color: AppColors.warning },
  { key: 'LOW',    label: 'Low',    icon: 'checkmark-circle', color: AppColors.success },
];

export default function CreateSurveyScreen() {
  const { addSurvey } = useSurvey();
  const router = useRouter();
  const theme = AppColors.dark;

  const [siteName, setSiteName]       = useState('');
  const [clientName, setClientName]   = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority]       = useState('MEDIUM');
  const [date, setDate]               = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation]       = useState('');
  const [errors, setErrors]           = useState({});
  const [locationLoading, setLocationLoading] = useState(false);
  const [submitting, setSubmitting]   = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!siteName.trim())    newErrors.siteName    = 'Site name is required.';
    if (!clientName.trim())  newErrors.clientName  = 'Client name is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    if (!date.trim())        newErrors.date        = 'Date is required.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) newErrors.date = 'Date must be YYYY-MM-DD format.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearError = (field) => {
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const fetchLocation = async () => {
    setLocationLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location access was denied.');
        return;
      }
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const [addr] = await Location.reverseGeocodeAsync({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      if (addr) {
        setLocation([addr.street, addr.city, addr.region, addr.country].filter(Boolean).join(', '));
      } else {
        setLocation(`${loc.coords.latitude.toFixed(5)}, ${loc.coords.longitude.toFixed(5)}`);
      }
    } catch {
      Alert.alert('Error', 'Could not fetch location.');
    } finally {
      setLocationLoading(false);
    }
  };

  const pickFromContacts = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status !== 'granted') { Alert.alert('Permission Denied', 'Contacts access denied.'); return; }
      const { data } = await Contacts.getContactsAsync({ fields: [Contacts.Fields.Name], pageSize: 50 });
      if (!data.length) { Alert.alert('No Contacts', 'No contacts found on this device.'); return; }
      Alert.alert(
        'Pick a Client',
        'Select a contact:',
        [
          ...data.slice(0, 10).map(c => ({ text: c.name || 'Unknown', onPress: () => setClientName(c.name || '') })),
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    } catch {
      Alert.alert('Error', 'Could not access contacts.');
    }
  };

  const handleSubmit = async () => {
    if (!validate()) { Alert.alert('Validation Error', 'Please fix the highlighted fields.'); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 600));
    const newId = addSurvey({ siteName, clientName, description, priority, date, location });
    setSubmitting(false);
    Alert.alert('✅ Survey Created', `"${siteName}" added successfully!`, [
      { text: 'View Survey', onPress: () => router.push(`/survey-preview?id=${newId}`) },
      { text: 'Create Another', onPress: resetForm },
    ]);
  };

  const resetForm = () => {
    setSiteName(''); setClientName(''); setDescription('');
    setPriority('MEDIUM'); setDate(new Date().toISOString().split('T')[0]);
    setLocation(''); setErrors({});
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Create Survey" subtitle="Field Inspection Form" showMenu />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

        <View style={[styles.formCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.formCardHeader}>
            <View style={[styles.headerIcon, { backgroundColor: AppColors.primary + '20' }]}>
              <Ionicons name="clipboard" size={20} color={AppColors.primary} />
            </View>
            <Text style={[styles.formCardTitle, { color: theme.text }]}>Survey Information</Text>
          </View>

          {/* Site Name */}
          <Field label="Site Name" icon="business-outline" required error={errors.siteName}>
            <TextInput
              value={siteName} onChangeText={t => { setSiteName(t); clearError('siteName'); }}
              placeholder="e.g. Downtown Construction Block A"
              placeholderTextColor={theme.placeholder}
              style={[styles.input, { backgroundColor: theme.inputBg, borderColor: errors.siteName ? AppColors.danger : theme.inputBorder, color: theme.text }]}
            />
          </Field>

          {/* Client Name */}
          <Field label="Client Name" icon="person-outline" required error={errors.clientName}>
            <View style={styles.inputRow}>
              <TextInput
                value={clientName} onChangeText={t => { setClientName(t); clearError('clientName'); }}
                placeholder="e.g. Sharma Builders Ltd."
                placeholderTextColor={theme.placeholder}
                style={[styles.input, { flex: 1, backgroundColor: theme.inputBg, borderColor: errors.clientName ? AppColors.danger : theme.inputBorder, color: theme.text }]}
              />
              <TouchableOpacity onPress={pickFromContacts} style={[styles.iconBtn, { backgroundColor: AppColors.warning + '20' }]} activeOpacity={0.7}>
                <Ionicons name="people-outline" size={18} color={AppColors.warning} />
              </TouchableOpacity>
            </View>
          </Field>

          {/* Description */}
          <Field label="Description" icon="document-text-outline" required error={errors.description}>
            <TextInput
              value={description} onChangeText={t => { setDescription(t); clearError('description'); }}
              placeholder="Describe the site inspection in detail..."
              placeholderTextColor={theme.placeholder}
              style={[styles.textArea, { backgroundColor: theme.inputBg, borderColor: errors.description ? AppColors.danger : theme.inputBorder, color: theme.text }]}
              multiline numberOfLines={4} textAlignVertical="top"
            />
          </Field>

          {/* Priority */}
          <Field label="Priority" icon="flag-outline">
            <View style={styles.priorityRow}>
              {PRIORITIES.map(p => (
                <TouchableOpacity
                  key={p.key}
                  onPress={() => setPriority(p.key)}
                  style={[styles.priorityBtn, {
                    backgroundColor: priority === p.key ? p.color + '25' : theme.inputBg,
                    borderColor: priority === p.key ? p.color : theme.inputBorder,
                  }]}
                  activeOpacity={0.7}
                >
                  <Ionicons name={p.icon} size={16} color={priority === p.key ? p.color : theme.textMuted} />
                  <Text style={[styles.priorityLabel, { color: priority === p.key ? p.color : theme.textMuted }, priority === p.key && { fontWeight: '700' }]}>
                    {p.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Field>

          {/* Date */}
          <Field label="Inspection Date" icon="calendar-outline" required error={errors.date}>
            <TextInput
              value={date} onChangeText={t => { setDate(t); clearError('date'); }}
              placeholder="YYYY-MM-DD" placeholderTextColor={theme.placeholder}
              keyboardType="numeric"
              style={[styles.input, { backgroundColor: theme.inputBg, borderColor: errors.date ? AppColors.danger : theme.inputBorder, color: theme.text }]}
            />
          </Field>

          {/* Location */}
          <Field label="Location (optional)" icon="location-outline">
            <View style={styles.locationRow}>
              <TextInput
                value={location} onChangeText={setLocation}
                placeholder="Tap 📍 to auto-detect..."
                placeholderTextColor={theme.placeholder}
                style={[styles.locationInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                multiline
              />
              <TouchableOpacity
                onPress={fetchLocation} disabled={locationLoading}
                style={[styles.locationBtn, { backgroundColor: AppColors.primary }]} activeOpacity={0.8}
              >
                {locationLoading
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <Ionicons name="locate" size={20} color="#fff" />}
              </TouchableOpacity>
            </View>
          </Field>
        </View>

        {/* Submit */}
        <TouchableOpacity
          onPress={handleSubmit} disabled={submitting}
          style={[styles.submitBtn, { backgroundColor: AppColors.primary, opacity: submitting ? 0.7 : 1 }]}
          activeOpacity={0.85}
        >
          {submitting
            ? <ActivityIndicator color="#fff" size="small" />
            : <>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.submitText}>Submit Survey</Text>
              </>}
        </TouchableOpacity>

        <TouchableOpacity onPress={resetForm} style={styles.resetBtn} activeOpacity={0.7}>
          <Ionicons name="refresh-outline" size={16} color={AppColors.dark.textMuted} />
          <Text style={[styles.resetText, { color: AppColors.dark.textMuted }]}>Reset Form</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function Field({ label, icon, required, error, children }) {
  const theme = AppColors.dark;
  return (
    <View style={styles.fieldWrapper}>
      <View style={styles.labelRow}>
        <Ionicons name={icon} size={14} color={AppColors.primary} />
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {label}{required && <Text style={{ color: AppColors.danger }}> *</Text>}
        </Text>
      </View>
      {children}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollView: { flex: 1 },
  content: { padding: 16 },
  formCard: {
    borderRadius: 20, padding: 18, borderWidth: 1, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, elevation: 3,
  },
  formCardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  headerIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  formCardTitle: { fontSize: 16, fontWeight: '700' },
  fieldWrapper: { marginBottom: 16 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  label: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  input: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, fontWeight: '500' },
  inputRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  iconBtn: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  textArea: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, minHeight: 100, lineHeight: 20 },
  errorText: { color: AppColors.danger, fontSize: 12, marginTop: 4, fontWeight: '500' },
  priorityRow: { flexDirection: 'row', gap: 10 },
  priorityBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingVertical: 12, borderRadius: 12, borderWidth: 1.5 },
  priorityLabel: { fontSize: 13, fontWeight: '600' },
  locationRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  locationInput: { flex: 1, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, minHeight: 52, lineHeight: 18 },
  locationBtn: {
    width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.4, elevation: 4,
  },
  submitBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    borderRadius: 16, paddingVertical: 16, marginBottom: 12,
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.45, elevation: 6,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
  resetBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12 },
  resetText: { fontSize: 13, fontWeight: '500' },
});
