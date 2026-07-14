import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../src/theme';
import { usePlayerStore } from '../src/stores/playerStore';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function NowPlayingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentTrack, isPlaying, progress, shuffle, repeat, favoriteTrackIds, togglePlay, toggleShuffle, cycleRepeat, next, prev, toggleFavorite } = usePlayerStore();
  const rotation = useRef(new Animated.Value(0)).current;
  const rotationAnim = useRef<Animated.CompositeAnimation | null>(null);

  const handleBack = () => {
    if (router.canGoBack?.()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  useEffect(() => {
    if (isPlaying) {
      rotationAnim.current = Animated.loop(
        Animated.timing(rotation, { toValue: 1, duration: 8000, useNativeDriver: true })
      );
      rotationAnim.current.start();
    } else {
      rotationAnim.current?.stop();
    }
  }, [isPlaying]);

  const spin = rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  if (!currentTrack) return null;

  const elapsed = currentTrack.duration * progress;
  const isFavorite = favoriteTrackIds.includes(currentTrack.id);

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Image source={{ uri: currentTrack.artwork }} style={styles.bgArt} contentFit="cover" blurRadius={60} />
      <View style={styles.bgOverlay} />

      <View style={styles.header}>
        <Pressable onPress={handleBack} hitSlop={12}>
          <Ionicons name="chevron-down" size={32} color={Colors.onSurface} />
        </Pressable>
        <View style={styles.dragHandle} />
        <Pressable onPress={() => router.push('/library')} hitSlop={12}>
          <Ionicons name="library" size={24} color={Colors.onSurface} />
        </Pressable>
      </View>

      <View style={styles.trackInfo}>
        <View style={{ flex: 1 }}>
          <Text style={styles.trackTitle}>{currentTrack.title}</Text>
          <Text style={styles.trackArtist}>{currentTrack.artist}</Text>
        </View>
        <Pressable hitSlop={12} onPress={() => toggleFavorite(currentTrack.id)}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={28} color={isFavorite ? Colors.primary : Colors.onSurfaceVariant} />
        </Pressable>
      </View>

      <View style={styles.artworkContainer}>
        <View style={[styles.ring, { width: '100%', height: '100%' }]} />
        <View style={[styles.ring, { width: '85%', height: '85%' }]} />
        <View style={[styles.ring, { width: '70%', height: '70%', borderColor: 'rgba(255,255,255,0.2)' }]} />

        <Animated.View style={[styles.artworkWrapper, { transform: [{ rotate: spin }] }]}>
          <Image source={{ uri: currentTrack.artwork }} style={styles.artwork} contentFit="cover" />
        </Animated.View>

        <BlurView intensity={16} tint="dark" style={styles.timeChip}>
          <Text style={styles.timeText}>{formatTime(currentTrack.duration)}</Text>
        </BlurView>
      </View>

      <View style={styles.controls}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <View style={styles.timeRow}>
          <Text style={styles.timeLabel}>{formatTime(elapsed)}</Text>
          <Text style={styles.timeLabel}>{formatTime(currentTrack.duration)}</Text>
        </View>

        <View style={styles.playbackRow}>
          <Pressable onPress={toggleShuffle} hitSlop={12}>
            <Ionicons name="shuffle" size={24} color={shuffle ? Colors.primary : Colors.onSurfaceVariant} />
          </Pressable>
          <View style={styles.mainControls}>
            <Pressable onPress={prev} hitSlop={12}>
              <Ionicons name="play-skip-back" size={36} color={Colors.primary} />
            </Pressable>
            <Pressable style={styles.playBtn} onPress={togglePlay}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={44} color={Colors.onPrimary} />
            </Pressable>
            <Pressable onPress={next} hitSlop={12}>
              <Ionicons name="play-skip-forward" size={36} color={Colors.primary} />
            </Pressable>
          </View>
          <Pressable onPress={cycleRepeat} hitSlop={12}>
            <Ionicons
              name={repeat === 'one' ? 'repeat-outline' : 'repeat'}
              size={24}
              color={repeat !== 'off' ? Colors.primary : Colors.onSurfaceVariant}
            />
          </Pressable>
        </View>

        <View style={styles.utilRow}>
          <Pressable style={styles.utilBtn} onPress={() => router.push('/search')}>
            <Ionicons name="musical-notes-outline" size={22} color={`${Colors.onSurfaceVariant}66`} />
            <Text style={styles.utilLabel}>Discover</Text>
          </Pressable>
          <Pressable style={styles.utilBtn} onPress={() => router.push('/library')}>
            <Ionicons name="list-outline" size={22} color={`${Colors.onSurfaceVariant}66`} />
            <Text style={styles.utilLabel}>Up Next</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  bgArt: { ...StyleSheet.absoluteFillObject, opacity: 0.4 },
  bgOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.containerPadding, paddingVertical: Spacing.base },
  dragHandle: { width: 32, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.2)' },
  trackInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.containerPadding, marginBottom: Spacing.sectionGap },
  trackTitle: { ...Typography.displayLgMobile, color: Colors.primary },
  trackArtist: { ...Typography.bodyLg, color: `${Colors.onSurfaceVariant}cc` },
  artworkContainer: { alignItems: 'center', justifyContent: 'center', flex: 1, position: 'relative' },
  ring: { position: 'absolute', borderRadius: Radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  artworkWrapper: { width: '65%', aspectRatio: 1, borderRadius: Radius.full, overflow: 'hidden', shadowColor: '#a855f7', shadowOpacity: 0.3, shadowRadius: 40, shadowOffset: { width: 0, height: 0 } },
  artwork: { width: '100%', height: '100%' },
  timeChip: { position: 'absolute', bottom: '10%', paddingHorizontal: 16, paddingVertical: 4, borderRadius: Radius.full, overflow: 'hidden' },
  timeText: { ...Typography.labelSm, color: Colors.primary },
  controls: { paddingHorizontal: Spacing.containerPadding, paddingBottom: Spacing.sectionGap },
  progressTrack: { height: 2, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 1, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: 2, backgroundColor: Colors.primary },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.containerPadding },
  timeLabel: { ...Typography.labelSm, color: Colors.outline },
  playbackRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.containerPadding },
  mainControls: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sectionGap },
  playBtn: { width: 80, height: 80, borderRadius: Radius.full, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.primary, shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 0 } },
  utilRow: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.sectionGap * 1.5 },
  utilBtn: { alignItems: 'center', gap: 4 },
  utilLabel: { ...Typography.labelSm, color: `${Colors.onSurfaceVariant}33` },
});
