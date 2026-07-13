import { BlurView } from 'expo-blur';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Colors, Radius } from '../theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  radius?: number;
}

export function GlassView({ children, style, intensity = 32, radius = Radius.xl }: Props) {
  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.base, { borderRadius: radius }, style]}>
      <View style={[styles.border, { borderRadius: radius }]}>{children}</View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    backgroundColor: Colors.glass,
  },
  border: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
});
