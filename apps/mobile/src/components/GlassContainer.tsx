import { BlurView } from 'expo-blur';
import React from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
}

export function GlassContainer({ children, style, intensity = 32 }: Props) {
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.webGlass, style]}>
        {children}
      </View>
    );
  }
  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.native, style]}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  webGlass: {
    backgroundColor: 'rgba(20,20,20,0.85)',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  native: {
    backgroundColor: Colors.glass,
  },
});
