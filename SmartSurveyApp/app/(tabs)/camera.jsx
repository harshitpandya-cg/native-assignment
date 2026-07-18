import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Alert, ActivityIndicator, Image, ScrollView,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import { useSurvey } from '@/components/SurveyContext';
import AppHeader from '@/components/AppHeader';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const { photos, addPhoto, deletePhoto } = useSurvey();
  const [mode, setMode] = useState('gallery'); // 'gallery' | 'camera' | 'preview'
  const [capturedUri, setCapturedUri] = useState(null);
  const [capturedTime, setCapturedTime] = useState(null);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [facing, setFacing] = useState('back');
  const cameraRef = useRef(null);

  const theme = AppColors.dark;

  const openCamera = async () => {
    setCameraLoading(true);
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        setCameraLoading(false);
        Alert.alert('Permission Required', 'Camera access is needed to take photos.', [
          { text: 'OK' },
        ]);
        return;
      }
    }
    // Small delay to show loading state
    await new Promise(r => setTimeout(r, 700));
    setCameraLoading(false);
    setMode('camera');
  };

  const capturePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      setCapturedUri(photo.uri);
      setCapturedTime(new Date());
      setMode('preview');
    } catch {
      Alert.alert('Error', 'Failed to capture photo. Please try again.');
    }
  };

  const savePhoto = () => {
    if (!capturedUri) return;
    addPhoto({ uri: capturedUri, capturedAt: capturedTime });
    Alert.alert('✅ Photo Saved', 'Your photo has been saved to the gallery.', [
      { text: 'View Gallery', onPress: () => setMode('gallery') },
      { text: 'Take Another', onPress: () => setMode('camera') },
    ]);
  };

  const retakePhoto = () => {
    setCapturedUri(null);
    setCapturedTime(null);
    setMode('camera');
  };

  const confirmDelete = (uri) => {
    Alert.alert(
      '🗑 Delete Photo',
      'Are you sure you want to permanently delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deletePhoto(uri) },
      ]
    );
  };

  const formatTime = (date) => {
    if (!date) return '';
    return date.toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
  };

  // ---- Camera View ----
  if (mode === 'camera') {
    return (
      <View style={styles.cameraContainer}>
        <CameraView style={StyleSheet.absoluteFill} facing={facing} ref={cameraRef}>
          {/* Top bar */}
          <View style={styles.cameraTopBar}>
            <TouchableOpacity
              onPress={() => setMode('gallery')}
              style={styles.cameraIconBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="close" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.cameraTitle}>Camera</Text>
            <TouchableOpacity
              onPress={() => setFacing(f => f === 'back' ? 'front' : 'back')}
              style={styles.cameraIconBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="camera-reverse-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Capture grid overlay */}
          <View style={styles.gridOverlay} pointerEvents="none">
            <View style={styles.gridLine} />
            <View style={[styles.gridLine, styles.gridLineH]} />
          </View>

          {/* Bottom controls */}
          <View style={styles.cameraBottomBar}>
            <View style={styles.captureRow}>
              <TouchableOpacity onPress={() => setMode('gallery')} style={styles.sideBtn} activeOpacity={0.8}>
                <Ionicons name="images-outline" size={26} color="#fff" />
                <Text style={styles.sideBtnText}>Gallery</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={capturePhoto} style={styles.captureBtn} activeOpacity={0.85}>
                <View style={styles.captureBtnInner} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setFacing(f => f === 'back' ? 'front' : 'back')}
                style={styles.sideBtn}
                activeOpacity={0.8}
              >
                <Ionicons name="repeat-outline" size={26} color="#fff" />
                <Text style={styles.sideBtnText}>Flip</Text>
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </View>
    );
  }

  // ---- Preview View ----
  if (mode === 'preview' && capturedUri) {
    return (
      <View style={[styles.screen, { backgroundColor: '#000' }]}>
        <View style={styles.previewTopBar}>
          <TouchableOpacity onPress={retakePhoto} style={styles.cameraIconBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.cameraTitle}>Preview</Text>
          <View style={{ width: 40 }} />
        </View>

        <Image source={{ uri: capturedUri }} style={styles.previewImage} resizeMode="contain" />

        {/* Capture time badge */}
        <View style={styles.timeBadge}>
          <Ionicons name="time-outline" size={14} color="#fff" />
          <Text style={styles.timeBadgeText}>Captured: {formatTime(capturedTime)}</Text>
        </View>

        {/* Action buttons */}
        <View style={styles.previewActions}>
          <TouchableOpacity onPress={retakePhoto} style={[styles.previewBtn, { backgroundColor: AppColors.dark.card }]} activeOpacity={0.8}>
            <Ionicons name="camera-reverse-outline" size={20} color={AppColors.dark.text} />
            <Text style={[styles.previewBtnText, { color: AppColors.dark.text }]}>Retake</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={savePhoto} style={[styles.previewBtn, { backgroundColor: AppColors.primary }]} activeOpacity={0.8}>
            <Ionicons name="checkmark-circle" size={20} color="#fff" />
            <Text style={[styles.previewBtnText, { color: '#fff' }]}>Save Photo</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ---- Gallery View (default) ----
  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AppHeader title="Camera" subtitle="Capture & Manage Photos" showMenu />

      <ScrollView contentContainerStyle={styles.galleryContent} showsVerticalScrollIndicator={false}>

        {/* Open Camera Button */}
        <TouchableOpacity
          onPress={openCamera}
          disabled={cameraLoading}
          style={[styles.openCameraBtn, { backgroundColor: AppColors.primary, opacity: cameraLoading ? 0.7 : 1 }]}
          activeOpacity={0.85}
        >
          {cameraLoading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color="#fff" size="small" />
              <Text style={styles.openCamText}>Opening Camera...</Text>
            </View>
          ) : (
            <View style={styles.loadingRow}>
              <Ionicons name="camera" size={22} color="#fff" />
              <Text style={styles.openCamText}>Open Camera</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Permission Status */}
        {permission && !permission.granted && (
          <View style={[styles.permissionBanner, { backgroundColor: AppColors.warning + '20', borderColor: AppColors.warning }]}>
            <Ionicons name="warning-outline" size={18} color={AppColors.warning} />
            <Text style={[styles.permissionText, { color: AppColors.warning }]}>
              Camera permission not granted. Tap "Open Camera" to request.
            </Text>
          </View>
        )}

        {/* Gallery */}
        <View style={styles.galleryHeader}>
          <Text style={[styles.galleryTitle, { color: theme.text }]}>Captured Photos</Text>
          <View style={[styles.countBadge, { backgroundColor: AppColors.primary + '20' }]}>
            <Text style={[styles.countText, { color: AppColors.primary }]}>{photos.length}</Text>
          </View>
        </View>

        {photos.length === 0 ? (
          <View style={[styles.emptyState, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Ionicons name="images-outline" size={56} color={theme.textMuted} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Photos Yet</Text>
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              Open the camera and capture your first site photo.
            </Text>
          </View>
        ) : (
          <View style={styles.photoGrid}>
            {photos.map((photo, index) => (
              <View key={photo.uri + index} style={[styles.photoCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                <Image source={{ uri: photo.uri }} style={styles.photoThumb} resizeMode="cover" />
                <View style={styles.photoInfo}>
                  <View style={styles.photoTimeRow}>
                    <Ionicons name="time-outline" size={12} color={theme.textMuted} />
                    <Text style={[styles.photoTime, { color: theme.textMuted }]}>
                      {formatTime(photo.capturedAt)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => confirmDelete(photo.uri)}
                    style={[styles.deletePhotoBtn, { backgroundColor: AppColors.danger + '18' }]}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trash-outline" size={16} color={AppColors.danger} />
                    <Text style={[styles.deleteBtnText, { color: AppColors.danger }]}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  cameraContainer: { flex: 1, backgroundColor: '#000' },
  cameraTopBar: {
    position: 'absolute', top: 50, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, zIndex: 10,
  },
  cameraTitle: { color: '#fff', fontSize: 18, fontWeight: '700', letterSpacing: 0.2 },
  cameraIconBtn: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center', justifyContent: 'center',
  },
  gridOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  gridLine: { position: 'absolute', width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
  gridLineH: { width: 1, height: '100%' },
  cameraBottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingBottom: 40, paddingTop: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  captureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 30 },
  sideBtn: { alignItems: 'center', gap: 4 },
  sideBtnText: { color: '#fff', fontSize: 11, fontWeight: '500' },
  captureBtn: {
    width: 76, height: 76, borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderWidth: 3, borderColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
  },
  captureBtnInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#fff' },

  // Preview
  previewTopBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 55, paddingBottom: 12, paddingHorizontal: 16,
    backgroundColor: '#000',
  },
  previewImage: { flex: 1, width: '100%' },
  timeBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 14, paddingVertical: 8,
    margin: 16, borderRadius: 20, alignSelf: 'center',
  },
  timeBadgeText: { color: '#fff', fontSize: 12, fontWeight: '500' },
  previewActions: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingBottom: 36 },
  previewBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 14 },
  previewBtnText: { fontSize: 15, fontWeight: '700' },

  // Gallery
  galleryContent: { padding: 16 },
  openCameraBtn: {
    borderRadius: 16, paddingVertical: 16, marginBottom: 14,
    shadowColor: AppColors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.45, elevation: 6,
  },
  loadingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  openCamText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },
  permissionBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12,
    borderRadius: 12, borderWidth: 1, marginBottom: 14,
  },
  permissionText: { flex: 1, fontSize: 13, fontWeight: '500', lineHeight: 18 },
  galleryHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  galleryTitle: { fontSize: 16, fontWeight: '800' },
  countBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  countText: { fontSize: 13, fontWeight: '700' },
  emptyState: { borderRadius: 18, padding: 40, alignItems: 'center', gap: 8, borderWidth: 1 },
  emptyTitle: { fontSize: 16, fontWeight: '700', marginTop: 4 },
  emptyText: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
  photoGrid: { gap: 12 },
  photoCard: { borderRadius: 16, overflow: 'hidden', borderWidth: 1 },
  photoThumb: { width: '100%', height: 200 },
  photoInfo: { padding: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  photoTimeRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 },
  photoTime: { fontSize: 11, fontWeight: '500', flex: 1 },
  deletePhotoBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  deleteBtnText: { fontSize: 13, fontWeight: '600' },
});
