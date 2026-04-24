import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { isDownloaded, useLibrary } from '@/data/library';
import { Movie, movies } from '@/data/movies';
import { removeFromWatchlist, useWatchlistIds } from '@/data/watchlist';

const filters = ['Tat ca', 'Series', 'Dang xem', 'Da tai'];

export default function MyListScreen() {
  const watchlistIds = useWatchlistIds();
  useLibrary();
  const [filter, setFilter] = useState(filters[0]);
  const savedMovies = useMemo(() => movies.filter((movie) => watchlistIds.includes(movie.id)), [watchlistIds]);
  const filteredMovies = savedMovies.filter((movie) => {
    if (filter === 'Series') {
      return movie.labels.includes('Netflix Series');
    }
    if (filter === 'Dang xem') {
      return movie.progress > 0.2;
    }
    if (filter === 'Da tai') {
      return isDownloaded(movie.id);
    }
    return true;
  });

  return (
    <View style={styles.screen}>
      <AppHeader title="Danh sach cua toi" subtitle={`${savedMovies.length} phim da luu`} categories />

      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable key={item} style={[styles.filter, filter === item && styles.filterActive]} onPress={() => setFilter(item)}>
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {filteredMovies.length === 0 ? (
        <View style={styles.empty}>
          <MaterialIcons name="add-circle-outline" size={54} color="#777" />
          <Text style={styles.emptyTitle}>Chua co phim nao</Text>
          <Text style={styles.emptyText}>Bam Danh sach tren phim bat ky de luu vao day.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredMovies}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <SavedMovie movie={item} />}
        />
      )}
    </View>
  );
}

function SavedMovie({ movie }: { movie: Movie }) {
  return (
    <Pressable
      style={styles.row}
      onPress={() => router.push({ pathname: '/movie/[id]', params: { id: movie.id } })}>
      <Image source={{ uri: movie.image }} style={styles.poster} contentFit="cover" />
      <View style={styles.rowBody}>
        <Text numberOfLines={1} style={styles.cardTitle}>
          {movie.title}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          {movie.match} - {movie.duration} - {movie.rating}
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(movie.progress * 100)}%` }]} />
        </View>
        <View style={styles.actions}>
          <Pressable
            style={styles.actionButton}
            onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id } })}>
            <MaterialIcons name="play-arrow" size={19} color="#050505" />
            <Text style={styles.actionButtonText}>Phat</Text>
          </Pressable>
          <Pressable style={styles.iconButton} onPress={() => removeFromWatchlist(movie.id)}>
            <MaterialIcons name="close" size={20} color="#fff" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#050505' },
  filterRow: { flexDirection: 'row', gap: 9, paddingHorizontal: 16, paddingVertical: 8 },
  filter: {
    borderColor: '#4b4b4b',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  filterActive: { backgroundColor: '#fff', borderColor: '#fff' },
  filterText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  filterTextActive: { color: '#050505' },
  list: { padding: 14, paddingBottom: 28 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  poster: { aspectRatio: 0.68, backgroundColor: '#1c1c1c', borderRadius: 5, width: 92 },
  rowBody: { flex: 1, justifyContent: 'center' },
  cardTitle: { color: '#fff', fontSize: 17, fontWeight: '900' },
  meta: { color: '#aaa', fontSize: 12, fontWeight: '700', marginTop: 5 },
  progressTrack: { backgroundColor: '#3a3a3a', borderRadius: 2, height: 3, marginTop: 11, overflow: 'hidden', width: '82%' },
  progressFill: { backgroundColor: '#e50914', height: 3 },
  actions: { alignItems: 'center', flexDirection: 'row', gap: 12, marginTop: 14 },
  actionButton: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 4,
    flexDirection: 'row',
    gap: 4,
    height: 34,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  actionButtonText: { color: '#050505', fontSize: 13, fontWeight: '900' },
  iconButton: {
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  empty: { alignItems: 'center', flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  emptyTitle: { color: '#fff', fontSize: 22, fontWeight: '900', marginTop: 14 },
  emptyText: { color: '#a7a7a7', fontSize: 14, lineHeight: 20, marginTop: 8, textAlign: 'center' },
});
