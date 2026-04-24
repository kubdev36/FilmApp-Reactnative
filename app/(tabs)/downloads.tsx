import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { removeDownload, toggleSmartDownloads, toggleWifiOnly, useLibrary } from '@/data/library';
import { Movie, movies } from '@/data/movies';

export default function DownloadsScreen() {
  const library = useLibrary();
  const downloadedMovies = useMemo(
    () => movies.filter((movie) => library.downloads.includes(movie.id)),
    [library.downloads]
  );
  const usedStorage = downloadedMovies.length * 0.84;
  const storagePercent = Math.min(88, Math.round((downloadedMovies.length / 8) * 100));

  return (
    <View style={styles.screen}>
      <AppHeader title="Tai xuong" subtitle={`${downloadedMovies.length} noi dung kha dung ngoai tuyen`} categories />

      <View style={styles.settings}>
        <SettingRow
          icon="auto-awesome"
          title="Smart Downloads"
          subtitle="Tu dong tai tap tiep theo va xoa tap da xem"
          active={library.smartDownloads}
          onPress={toggleSmartDownloads}
        />
        <SettingRow
          icon="wifi"
          title="Chi tai khi co Wi-Fi"
          subtitle="Tiet kiem du lieu di dong"
          active={library.wifiOnly}
          onPress={toggleWifiOnly}
        />
      </View>

      <View style={styles.storageCard}>
        <View style={styles.storageHeader}>
          <Text style={styles.storageTitle}>Dung luong thiet bi</Text>
          <Text style={styles.storageMeta}>{usedStorage.toFixed(1)} GB da dung</Text>
        </View>
        <View style={styles.storageTrack}>
          <View style={[styles.storageFill, { width: `${storagePercent}%` }]} />
        </View>
        <View style={styles.storageLegend}>
          <Text style={styles.legendText}>Netflix</Text>
          <Text style={styles.legendText}>Con trong</Text>
        </View>
      </View>

      {downloadedMovies.length === 0 ? (
        <View style={styles.empty}>
          <MaterialIcons name="file-download-off" size={56} color="#777" />
          <Text style={styles.emptyTitle}>Chua co noi dung tai xuong</Text>
          <Text style={styles.emptyText}>Tai phim hoac tap phim de xem khi khong co ket noi.</Text>
          <Pressable style={styles.findButton} onPress={() => router.push('/search')}>
            <Text style={styles.findButtonText}>Tim noi dung de tai</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={downloadedMovies}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item, index }) => <DownloadRow movie={item} index={index} />}
        />
      )}
    </View>
  );
}

function SettingRow({
  icon,
  title,
  subtitle,
  active,
  onPress,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  title: string;
  subtitle: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.settingRow} onPress={onPress}>
      <View style={styles.settingIcon}>
        <MaterialIcons name={icon} size={22} color="#fff" />
      </View>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text numberOfLines={1} style={styles.settingSubtitle}>
          {subtitle}
        </Text>
      </View>
      <View style={[styles.toggle, active && styles.toggleActive]}>
        <View style={[styles.toggleKnob, active && styles.toggleKnobActive]} />
      </View>
    </Pressable>
  );
}

function DownloadRow({ movie, index }: { movie: Movie; index: number }) {
  const progress = index % 2 === 0 ? 1 : 0.72;

  return (
    <Pressable
      style={styles.downloadRow}
      onPress={() => router.push({ pathname: '/movie/[id]', params: { id: movie.id } })}>
      <Image source={{ uri: movie.backdrop }} style={styles.thumbnail} contentFit="cover" />
      <View style={styles.downloadInfo}>
        <Text numberOfLines={1} style={styles.movieTitle}>
          {movie.title}
        </Text>
        <Text style={styles.downloadMeta}>{progress === 1 ? 'Da tai xuong' : 'Dang tai'} - {movie.rating} - HD</Text>
        <View style={styles.downloadTrack}>
          <View style={[styles.downloadFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
        <Text style={styles.sizeText}>{(0.65 + index * 0.11).toFixed(1)} GB</Text>
      </View>
      <View style={styles.rowActions}>
        <Pressable
          style={styles.playIcon}
          onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id } })}>
          <MaterialIcons name="play-arrow" size={21} color="#fff" />
        </Pressable>
        <Pressable style={styles.deleteIcon} onPress={() => removeDownload(movie.id)}>
          <MaterialIcons name="delete-outline" size={21} color="#fff" />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#050505' },
  settings: { gap: 10, paddingHorizontal: 14, paddingTop: 10 },
  settingRow: {
    alignItems: 'center',
    backgroundColor: '#151515',
    borderColor: '#252525',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    minHeight: 70,
    padding: 12,
  },
  settingIcon: {
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  settingText: { flex: 1 },
  settingTitle: { color: '#fff', fontSize: 15, fontWeight: '900' },
  settingSubtitle: { color: '#969696', fontSize: 12, fontWeight: '700', marginTop: 3 },
  toggle: {
    backgroundColor: '#3b3b3b',
    borderRadius: 12,
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 3,
    width: 44,
  },
  toggleActive: { backgroundColor: '#e50914' },
  toggleKnob: { backgroundColor: '#fff', borderRadius: 9, height: 18, width: 18 },
  toggleKnobActive: { alignSelf: 'flex-end' },
  storageCard: {
    backgroundColor: '#111',
    borderColor: '#252525',
    borderRadius: 8,
    borderWidth: 1,
    margin: 14,
    padding: 14,
  },
  storageHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  storageTitle: { color: '#fff', fontSize: 15, fontWeight: '900' },
  storageMeta: { color: '#aaa', fontSize: 12, fontWeight: '800' },
  storageTrack: { backgroundColor: '#333', borderRadius: 3, height: 6, marginTop: 14, overflow: 'hidden' },
  storageFill: { backgroundColor: '#e50914', height: 6 },
  storageLegend: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 9 },
  legendText: { color: '#8f8f8f', fontSize: 11, fontWeight: '800' },
  list: { paddingHorizontal: 14, paddingBottom: 30 },
  downloadRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  thumbnail: { aspectRatio: 1.55, backgroundColor: '#202020', borderRadius: 5, width: 118 },
  downloadInfo: { flex: 1 },
  movieTitle: { color: '#fff', fontSize: 16, fontWeight: '900' },
  downloadMeta: { color: '#aaa', fontSize: 12, fontWeight: '700', marginTop: 4 },
  downloadTrack: { backgroundColor: '#333', borderRadius: 2, height: 4, marginTop: 9, overflow: 'hidden' },
  downloadFill: { backgroundColor: '#46d369', height: 4 },
  sizeText: { color: '#777', fontSize: 11, fontWeight: '800', marginTop: 5 },
  rowActions: { alignItems: 'center', gap: 8 },
  playIcon: {
    alignItems: 'center',
    backgroundColor: '#2d2d2d',
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  deleteIcon: {
    alignItems: 'center',
    backgroundColor: '#1f1f1f',
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  empty: { alignItems: 'center', flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  emptyTitle: { color: '#fff', fontSize: 21, fontWeight: '900', marginTop: 14 },
  emptyText: { color: '#aaa', fontSize: 14, lineHeight: 20, marginTop: 8, textAlign: 'center' },
  findButton: { backgroundColor: '#fff', borderRadius: 5, marginTop: 20, paddingHorizontal: 18, paddingVertical: 11 },
  findButtonText: { color: '#050505', fontSize: 14, fontWeight: '900' },
});
