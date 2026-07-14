import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GlassContainer } from './GlassContainer';
import { Colors, Radius, Spacing, Typography } from '../theme';
import { usePlayerStore } from '../stores/playerStore';

export function MiniPlayer() {
  const { currentTrack, isPlaying, progress, togglePlay } = usePlayerStore();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const miniPlayerBottom = 56 + Spacing.base + insets.bottom;

  if (!currentTrack) return null;

  return (
    <Pressable onPress={() => router.push('/now-playing')} style={[styles.wrapper, { bottom: miniPlayerBottom }]}> 
      <GlassContainer style={styles.glass}>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
        </View>
        <View style={styles.inner}>
          <Image source={{ uri: currentTrack.artwork }} style={styles.art} contentFit="cover" />
          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={1}>{currentTrack.title}</Text>
            <Text style={styles.artist} numberOfLines={1}>{currentTrack.artist}</Text>
          </View>
          <Pressable onPress={(e) => { e.stopPropagation(); togglePlay(); }} style={styles.playBtn} hitSlop={8}>
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={20} color={Colors.onPrimary} />
          </Pressable>
        </View>
      </GlassContainer>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 80,
    left: Spacing.gutter,
    right: Spacing.gutter,
    borderRadius: Radius.full,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    zIndex: 10,
    elevation: 10,
  },
  glass: { width: '100%' },
  progressBg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  progressFill: { height: 2, backgroundColor: Colors.primary },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.gutter,
    paddingVertical: 10,
    gap: 12,
  },
  art: { width: 40, height: 40, borderRadius: Radius.md },
  info: { flex: 1 },
  title: { ...Typography.labelMd, color: Colors.primary },
  artist: { ...Typography.labelSm, color: Colors.outline },
  playBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
