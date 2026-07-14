import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../../src/theme';
import { usePlayerStore } from '../../src/stores/playerStore';

const ARTIST = {
  name: 'Naomi',
  bio: 'Crafting cinematic soundscapes that bridge the gap between human emotion and orchestral grandeur.',
  monthlyListeners: '2,458,920',
  heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUp_lSblvuJmhsYRStqQ0dDW6vKN0luCg6hBlalfJMXg4PeyC9MZQgOAC--Cfb_6ZfPqGOeN16z0JCdOzW87nmEb49Wl2BIol4BiRWucn9biJQLbS-dydaHxMcjFfHnp99NKXBxyNoDUpglQvDv8XgYF43CpydAZmwyIAxqrNaGghCbxCYaOOfsxcdqO7NPXatMT0YzzfaZu6VPhZxf47u2bgYYawHr-PDQ6KQSjkxvOtLjxW1z3bSESOvDO_iguX0ytlyjw2vA1qN',
};

const POPULAR_SONGS = [
  { id: '1', title: 'True Colors', album: 'Skin - 2024', duration: '04:12', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOprp-8qTO3Fclg57i4CbGrzYOE7jrKzTdjT-1bXTCYI9MCvkEPO4eV_bTC2TRGzbaWyYdaXAtFPwvvjV6ytgQmdoWAMVWt2S1G59AotsSSbEjf2xevDln6q3hDJoucFG_ekF9vPnmOwBjlBpE4BBX3iXEZO8D-96f8f_Wf01vKOIUM1W-HeiadbbHL1p4AK6hqS4miQDJl_utBD3JtI9SO-YTn7wZUIePGrUM_7t7QvVajOKUNTIhV_kbasFcSGtbTrkDG7oXUDFm' },
  { id: '2', title: 'Beneath the Surface', album: 'Echoes of Time - 2023', duration: '03:58', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR3Z3sdSpOI_AYNjGCga-INad7WEC5wPrtdIiWZ2OkhunTFzoa8ccn7lh6RuqeYvHxKS_34iFcM1vh6VsssTas8fl8OGwwRjeYSOQLqhDwg1eGBHSBOQcMMTfJUdqaIG2fMPdhVmdf1LVBF0DR_5YSZgBDrgiaVADlEqzzzzTg7gc3jDi0J2ErHjrXgJccFgCQHErirLiprIi0mLB8hynYuHpUuoYkWRK7f23EsvWEGAZA_-128mUWHZexWVvLbfOPcQKIQJsKEn4P' },
  { id: '3', title: 'Starlight Symphony', album: 'The Infinite - 2025', duration: '05:22', artwork: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNpMnfSyibTMRl-JrM0DbZQKwSHzkZzT03pd4cSvivlXXkLU0QP3dxiPI9UBEv2-bhhuBj4EpBfgOCUlCTTtshFRY65TXBqsgBdMFK8R1RgLSwE1Vmy-JhEWzVYpOrOcuGLYUt_JGgWqnR7zKOBHnr4BREEFammh6orrcD1RB8KOj3Luj3s1WqwKMK0WqMG4MV-MazdMJ27WKswM7dhGLeiD2sWb1SHl0BwA5tSC9W3lxPDFlige8JIDjHC7WAd-EOSEmwKFWqnc2h' },
];

const RELATED_ARTISTS = [
  { id: 'r1', name: 'Olafur Arnalds', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK7eA2a-Bl0FSd14oy3LOgwF69iXsxRwTGCaFaRJwUGXIAkFn_YJJ5iATNgSo-2GLs02sRnoB9D_KHOHb5VZ0Uavi265_pUxUNkhFxBu8e8DoA3oBNxQIXRaaLpB33BkMsHC0tCX8eeQ44crD477UcZQa0z7X8hEUh1NQ3ShYG3yBIOny-md02dACbe9PnH3Gtk-skZ5Lvvxuz7MvjE2rkVhqeI8SblIOGh2brpi2iM6KZa2NXfiJg-n0JeZoLdg8Nt3a3XGDdhrv4' },
  { id: 'r2', name: 'Nils Frahm', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy5bvasPtXj9PDWvDtek6d3nDnr2xVsZNv_pBRKdAOmOTV3NgK968-qjugGCLgUjRXV2j0fjwROqF0Hb6LDcTa1ZPlzy-2mDtho0hGI7crNazS7g6Df_Uht44qjdEtjRc8Xil8d6TUMVPCLjuO2q-8zUL8AuPKnqA-JB7uwyp9mC7BohTRtls10cuoxK2Cj4KDhXKKHUTrWPcbFnvhjhOgG_36OlCBkuMn0fwdSjByb5kOlDDRQlrMJPa7mmRAkO7Y71i6nCvWa01n' },
  { id: 'r3', name: 'Kiasmos', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvzY78-gu4GaVGjHxlY4vfoQZAMCKGCGEXymEjSl_GfdSyzfNJFKYJJRW04PrETgvqNdU426ofFAV6HbOmsjZDXR8UuMg0n5eNx7MPPfOBFfchDThiPZW3Jkx00mGTAYN_qnGJeaDxKSz1fLpyhy2x65-ImQdERDOtpu6AY65uRPXaxTSwGZyDU1CT9kuWLib5GyLzOE1wUds_K9IyfsdnvX27L5JDzJgMOVxC5TFHCZ73IQDTfXBy9M-TLjJVXKSOD2dgq_5IMSuc' },
  { id: 'r4', name: 'Max Richter', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvSCDoTJMl2uQm3geW8d4-iz1VqYZcIGqT0WkqllZf3dpk_lkJzoSCV75lhSFM4r0ILvCmi0GFuEtwfOUg-Z8uqo2Yvnsoim0Y9Eqwpg0Baqc-vB1QtCcz4cbzosmqRSev-IlBIYY9k2UNoLSZEG9PWgjoy64G2oENe5EsYVrk86n3ORd_FhPWkGFvGqgS3qoh9l2pGzSWdEQQQXBm4v5Ry4TR2ZX_6Plgl7Ync3jJ05PdS0gCtiklBDPnm0nDnpcF9gpvqiM' },
];

export default function ArtistScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setTrack, setQueue } = usePlayerStore();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [followed, setFollowed] = useState(false);

  const headerOpacity = scrollY.interpolate({ inputRange: [200, 350], outputRange: [0, 1], extrapolate: 'clamp' });

  const handleBack = () => {
    if (router.canGoBack?.()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handlePlay = (song: typeof POPULAR_SONGS[0]) => {
    const tracks = POPULAR_SONGS.map((s) => ({ id: s.id, title: s.title, artist: ARTIST.name, artwork: s.artwork, duration: 240 }));
    setQueue(tracks);
    setTrack({ id: song.id, title: song.title, artist: ARTIST.name, artwork: song.artwork, duration: 240 });
    router.push('/now-playing');
  };

  return (
    <View style={styles.screen}>
      {/* Sticky header */}
      <Animated.View style={[styles.stickyHeader, { paddingTop: insets.top, opacity: headerOpacity }]}>
        <BlurView intensity={32} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={styles.stickyInner}>
          <Pressable onPress={handleBack} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color={Colors.onSurface} />
          </Pressable>
          <Text style={styles.stickyName}>{ARTIST.name}</Text>
          <Pressable style={styles.followBtn} onPress={() => setFollowed((f) => !f)}>
            <Text style={styles.followText}>{followed ? 'Following' : 'Follow'}</Text>
          </Pressable>
        </View>
      </Animated.View>

      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: ARTIST.heroImage }} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.9)']} style={StyleSheet.absoluteFill} />
          <View style={[styles.heroContent, { paddingBottom: insets.bottom + Spacing.containerPadding }]}>
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
              <Text style={styles.verifiedText}>VERIFIED ARTIST</Text>
            </View>
            <Text style={styles.artistName}>{ARTIST.name}</Text>
            <Text style={styles.artistBio}>{ARTIST.bio}</Text>
            <View style={styles.heroActions}>
              <Pressable style={styles.heroPlayBtn} onPress={() => handlePlay(POPULAR_SONGS[0])}>
                <Ionicons name="play" size={32} color={Colors.onPrimary} />
              </Pressable>
              <View>
                <Text style={styles.listenersCount}>{ARTIST.monthlyListeners}</Text>
                <Text style={styles.listenersLabel}>MONTHLY LISTENERS</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Popular Songs */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Songs</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
          {POPULAR_SONGS.map((song, i) => (
            <Pressable key={song.id} style={styles.trackRow} onPress={() => handlePlay(song)}>
              <Text style={styles.trackNum}>{i + 1}</Text>
              <Image source={{ uri: song.artwork }} style={styles.trackArt} contentFit="cover" />
              <View style={{ flex: 1 }}>
                <Text style={styles.trackTitle}>{song.title}</Text>
                <Text style={styles.trackMeta}>{song.album}</Text>
              </View>
              <Text style={styles.trackDuration}>{song.duration}</Text>
              <Pressable hitSlop={12}>
                <Ionicons name="ellipsis-horizontal" size={20} color={Colors.outline} />
              </Pressable>
            </Pressable>
          ))}
        </View>

        {/* Latest Album */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: Spacing.containerPadding }]}>Latest Album</Text>
          <View style={styles.albumCard}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkwVhucoQsWNT3ejiBdOMJq2h0am0RtscqZsJid_SaggA6AJi_-Ai7B5hP_-L7EXbfou-ttkHCFdS4Ef5ZsWMMWm9MRuGFUDxnDdjMOnD2dL10HzGtxyXX2hNdJeO5WJqlRBcCRNL8XilvYmpOZRnIAmKpyeTdlNmuGTYmduJg53eowi4a7KI2HKhlfd8rZYeNqPDJ2TrWIYIhcUi201vOT3wH2IIdo55CClhgs41WLh1QfURRYt_EgL4tSetbP_7B8jsmS7a8g2Oy' }}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFill} />
            <View style={styles.albumInfo}>
              <Text style={styles.albumNewRelease}>New Release</Text>
              <Text style={styles.albumTitle}>The Infinite</Text>
              <Text style={styles.albumMeta}>12 Tracks • 2025</Text>
            </View>
          </View>
        </View>

        {/* Related Artists */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { marginBottom: Spacing.containerPadding }]}>Related Artists</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.containerPadding }}>
            {RELATED_ARTISTS.map((artist) => (
              <Pressable key={artist.id} style={styles.relatedArtist}>
                <Image source={{ uri: artist.image }} style={styles.relatedArt} contentFit="cover" />
                <Text style={styles.relatedName}>{artist.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  stickyHeader: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
    borderBottomWidth: 1, borderBottomColor: Colors.glassBorder,
  },
  stickyInner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.containerPadding, paddingVertical: 12,
  },
  backBtn: { width: 40, height: 40, borderRadius: Radius.full, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  stickyName: { ...Typography.headlineMd, color: Colors.primary },
  followBtn: { paddingHorizontal: Spacing.containerPadding, paddingVertical: 8, borderRadius: Radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  followText: { ...Typography.labelMd, color: Colors.primary },
  hero: { height: 618, justifyContent: 'flex-end' },
  heroContent: { paddingHorizontal: Spacing.containerPadding },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: Radius.full, marginBottom: 8 },
  verifiedText: { ...Typography.labelSm, color: Colors.primary, letterSpacing: 2 },
  artistName: { ...Typography.displayLgMobile, color: Colors.primary, marginBottom: Spacing.base },
  artistBio: { ...Typography.bodyLg, color: Colors.onSurfaceVariant, marginBottom: Spacing.sectionGap },
  heroActions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.containerPadding },
  heroPlayBtn: { width: 64, height: 64, borderRadius: Radius.full, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  listenersCount: { ...Typography.labelMd, color: Colors.primary },
  listenersLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant, letterSpacing: 1 },
  section: { paddingHorizontal: Spacing.containerPadding, paddingVertical: Spacing.sectionGap },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.containerPadding },
  sectionTitle: { ...Typography.headlineMd, color: Colors.primary },
  viewAll: { ...Typography.labelMd, color: Colors.onSurfaceVariant },
  trackRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base * 2, paddingVertical: Spacing.base * 2 },
  trackNum: { ...Typography.labelMd, color: Colors.outline, width: 24, textAlign: 'center' },
  trackArt: { width: 48, height: 48, borderRadius: Radius.lg },
  trackTitle: { ...Typography.bodyMd, color: Colors.primary, fontWeight: '500' },
  trackMeta: { fontSize: 12, color: Colors.outline },
  trackDuration: { ...Typography.labelMd, color: Colors.outline },
  albumCard: { height: 280, borderRadius: Radius.xl, overflow: 'hidden', justifyContent: 'flex-end' },
  albumInfo: { padding: Spacing.containerPadding },
  albumNewRelease: { ...Typography.labelSm, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  albumTitle: { ...Typography.headlineSm, color: Colors.primary },
  albumMeta: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  relatedArtist: { alignItems: 'center', gap: Spacing.base },
  relatedArt: { width: 128, height: 128, borderRadius: Radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  relatedName: { ...Typography.labelMd, color: Colors.onSurface },
});
