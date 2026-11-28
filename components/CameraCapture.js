import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView } from 'expo-camera';
import { COLORS } from '../constants/theme';

// Cámara a pantalla completa para fotografiar un comprobante.
// onCapture(uri): se llama con la ruta de la foto  ·  onCancel(): cierra la cámara
export default function CameraCapture({ onCapture, onCancel }) {
  const cameraRef = useRef(null);

  const handleCapture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      onCapture(photo.uri);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} facing='back' />
      <View style={styles.controls}>
        <TouchableOpacity style={styles.captureBtn} onPress={handleCapture}>
          <Text style={styles.captureText}>Capturar comprobante</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
  },
  captureBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  captureText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  cancelBtn: {
    backgroundColor: COLORS.danger,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  cancelText: { color: '#fff', fontSize: 14 },
});
