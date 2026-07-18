import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert, ActivityIndicator,
} from 'react-native';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

export default function LocationScreen() {
  const { setLastLocation } = useSurvey();
  const [coords, setCoords] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const theme = AppColors.dark;

  const fetchLocation = async () => {
    setLoading(true);
    setCopied(false);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location access is needed to get GPS coordinates.');
        return;
      }
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      setCoords(loc.coords);
      const coordStr = `Lat: ${loc.coords.latitude.toFixed(6)}, Lng: ${loc.coords.longitude.toFixed(6)}`;
      setLastLocation(coordStr);

      const [addr] = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
      setAddress(addr);
    } catch {
      Alert.alert('Error', 'Unable to fetch location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyCoords = async () => {
    if (!coords) return;
    const text = `Lat: ${coords.latitude.toFixed(6)}, Lng: ${coords.longitude.toFixed(6)}`;
    await Clipboard.setStringAsync(text);
    setCopied(true);
    Alert.alert('📋 Copied!', `Coordinates copied:\n${text}`);
    setTimeout(() => setCopied(false), 3000);
  };

  const copyFullAddress = async () => {
    if (!address) return;
    const parts = [address.street, address.city, address.region, address.postalCode, address.country].filter(Boolean);
    const text = parts.join(', ');
    await Clipboard.setStringAsync(text);
    Alert.alert('📋 Copied!', 'Full address copied to clipboard.');
  };

  const MetricCard = ({ icon, label, value, color }) => (
    <View style={[styles.metricCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <View style={[styles.metricIcon, { backgroundColor: (color || AppColors.primary) + '20' }]}>
        <Ionicons name={icon} size={20} color={color || AppColors.primary} />
      </View>
      <Text style={[styles.metricValue, { color: theme.text }]}>{value ?? '—'}</Text>
      <Text style={[styles.metricLabel, { color: theme.textMuted }]}>{label}</Text>
    </View>
  );

  const formatAlt = (v) => v != null ? `${v.toFixed(1)} m` : null;
  const formatSpeed = (v) => v != null ? `${(v * 3.6).toFixed(1)} km/h` : null;
  const formatAccuracy = (v) => v != null ? `±${v.toFixed(0)} m` : null;

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Location" subtitle="GPS & Coordinates" showMenu />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Fetch Button */}
        <TouchableOpacity
          onPress={fetchLocation}
          disabled={loading}
          style={[styles.fetchBtn, { backgroundColor: AppColors.primary, opacity: loading ? 0.7 : 1 }]}
          activeOpacity={0.85}
        >
          {loading ? (
            <View style={styles.row}>
              <ActivityIndicator color="#fff" size="small" />
              <Text style={styles.fetchBtnText}>Fetching Location...</Text>
            </View>
          ) : (
            <View style={styles.row}>
              <Ionicons name="navigate" size={20} color="#fff" />
              <Text style={styles.fetchBtnText}>Get My Location</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Coordinates Card */}
        {coords ? (
          <>
            <View style={[styles.coordsCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <View style={styles.coordsHeader}>
                <View style={[styles.coordsIcon, { backgroundColor: AppColors.primary + '20' }]}>
                  <Ionicons name="location" size={22} color={AppColors.primary} />
                </View>
                <View style={styles.coordsTitleArea}>
                  <Text style={[styles.coordsTitle, { color: theme.text }]}>GPS Coordinates</Text>
                  <Text style={[styles.coordsSub, { color: theme.textMuted }]}>Live position data</Text>
                </View>
                <TouchableOpacity
                  onPress={copyCoords}
                  style={[styles.copyBtn, { backgroundColor: copied ? AppColors.success + '20' : AppColors.primary + '18' }]}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={copied ? 'checkmark' : 'copy-outline'}
                    size={18}
                    color={copied ? AppColors.success : AppColors.primary}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.coordsRow}>
                <View style={[styles.coordBox, { backgroundColor: theme.background }]}>
                  <Text style={[styles.coordLabel, { color: theme.textMuted }]}>LATITUDE</Text>
                  <Text style={[styles.coordValue, { color: AppColors.primary }]}>
                    {coords.latitude.toFixed(6)}°
                  </Text>
                </View>
                <View style={[styles.coordBox, { backgroundColor: theme.background }]}>
                  <Text style={[styles.coordLabel, { color: theme.textMuted }]}>LONGITUDE</Text>
                  <Text style={[styles.coordValue, { color: AppColors.secondary }]}>
                    {coords.longitude.toFixed(6)}°
                  </Text>
                </View>
              </View>
            </View>

            {/* Metrics Grid */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Location Metrics</Text>
            <View style={styles.metricsGrid}>
              <MetricCard icon="speedometer-outline" label="Accuracy"  value={formatAccuracy(coords.accuracy)} color={AppColors.primary} />
              <MetricCard icon="arrow-up-outline"   label="Altitude"  value={formatAlt(coords.altitude)}      color={AppColors.secondary} />
              <MetricCard icon="bicycle-outline"    label="Speed"     value={formatSpeed(coords.speed)}        color={AppColors.warning} />
              <MetricCard icon="compass-outline"    label="Heading"   value={coords.heading != null ? `${coords.heading.toFixed(1)}°` : null} color={AppColors.danger} />
            </View>

            {/* Address Card */}
            {address ? (
              <>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Reverse Geocode</Text>
                <View style={[styles.addressCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                  <AddressRow icon="home-outline"    label="Street"  value={address.street} />
                  <AddressRow icon="business-outline" label="City"   value={address.city} />
                  <AddressRow icon="map-outline"      label="State"  value={address.region} />
                  <AddressRow icon="mail-outline"     label="PIN"    value={address.postalCode} />
                  <AddressRow icon="earth-outline"    label="Country" value={address.country} />

                  <TouchableOpacity
                    onPress={copyFullAddress}
                    style={[styles.copyAddrBtn, { backgroundColor: AppColors.secondary + '18' }]}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="copy-outline" size={16} color={AppColors.secondary} />
                    <Text style={[styles.copyAddrText, { color: AppColors.secondary }]}>Copy Full Address</Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : null}
          </>
        ) : (
          <View style={[styles.emptyState, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Ionicons name="navigate-circle-outline" size={64} color={theme.textMuted} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Location Yet</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              Tap "Get My Location" to fetch your GPS coordinates and address.
            </Text>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function AddressRow({ icon, label, value }) {
  const theme = AppColors.dark;
  if (!value) return null;
  return (
    <View style={styles.addressRow}>
      <Ionicons name={icon} size={14} color={AppColors.primary} />
      <Text style={[styles.addrLabel, { color: theme.textMuted }]}>{label}:</Text>
      <Text style={[styles.addrValue, { color: theme.text }]} numberOfLines={1}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  fetchBtn: {
    borderRadius: 16, paddingVertical: 16, marginBottom: 16,
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.45, elevation: 6,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  fetchBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  coordsCard: {
    borderRadius: 18, padding: 16, borderWidth: 1, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, elevation: 3,
  },
  coordsHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  coordsIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  coordsTitleArea: { flex: 1 },
  coordsTitle: { fontSize: 15, fontWeight: '700' },
  coordsSub: { fontSize: 12, marginTop: 2 },
  copyBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  coordsRow: { flexDirection: 'row', gap: 10 },
  coordBox: { flex: 1, borderRadius: 12, padding: 12 },
  coordLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
  coordValue: { fontSize: 18, fontWeight: '800', letterSpacing: 0.3 },
  sectionTitle: { fontSize: 15, fontWeight: '800', marginBottom: 10, letterSpacing: 0.2 },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  metricCard: { width: '47%', borderRadius: 14, padding: 14, borderWidth: 1, alignItems: 'center', gap: 6 },
  metricIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  metricValue: { fontSize: 16, fontWeight: '800' },
  metricLabel: { fontSize: 11, fontWeight: '500', letterSpacing: 0.3 },
  addressCard: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 16 },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 },
  addrLabel: { fontSize: 12, fontWeight: '600', width: 52 },
  addrValue: { fontSize: 13, fontWeight: '500', flex: 1 },
  copyAddrBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'center', paddingVertical: 10, borderRadius: 12, marginTop: 8 },
  copyAddrText: { fontSize: 13, fontWeight: '700' },
  emptyState: { borderRadius: 18, padding: 40, alignItems: 'center', gap: 8, borderWidth: 1 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginTop: 4 },
  emptyText: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
});
