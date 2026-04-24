import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Movie, movies, searchMovies } from '@/data/movies';
import { useActiveProfile } from '@/data/profiles';
import { addRecentSearch, clearRecentSearches, removeRecentSearch, useRecentSearches } from '@/data/search-history';

const chips = ['Netflix Series', 'Toi pham', 'Hanh dong', 'Bi an', 'Gia tuong', 'Drama', 'Gay can'];
const sortModes = ['Phu hop', 'Moi nhat', 'Dang xem'];

export default function SearchScreen() {
  const params = useLocalSearchParams<{ query?: string; genre?: string }>();
  const activeProfile = useActiveProfile();
  const recentSearches = useRecentSearches();
  const initialQuery =
    params.query ?? (params.genre === 'series' ? 'Netflix Series' : params.genre === 'movie' ? 'Toi pham' : '');
  const [query, setQuery] = useState(initialQuery);
  const [activeChip, setActiveChip] = useState(initialQuery);
  const [sortMode, setSortMode] = useState(sortModes[0]);
  const [adultOnly, setAdultOnly] = useState(false);
  const results = useMemo(() => {
    const next = searchMovies(query || activeChip).filter((movie) => {
      if (activeProfile.kids && movie.rating === '18+') {
        return false;
      }

      return adultOnly ? movie.rating === '18+' : true;
    });

    if (sortMode === 'Moi nhat') {
      return [...next].sort((a, b) => Number(b.year) - Number(a.year));
    }

    if (sortMode === 'Dang xem') {
      return [...next].sort((a, b) => b.progress - a.progress);
    }

    return next;
  }, [activeChip, activeProfile.kids, adultOnly, query, sortMode]);
  const topSearches = movies.filter((movie) => movie.rank && (!activeProfile.kids || movie.rating !== '18+')).slice(0, 5);

  function chooseChip(chip: string) {
    addRecentSearch(chip);
    setActiveChip(chip);
    setQuery(chip);
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.searchBar}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <MaterialIcons name="search" size={22} color="#9f9f9f" />
          <TextInput
            value={query}
            onChangeText={(value) => {
              setQuery(value);
              setActiveChip('');
            }}
            placeholder="Tim phim, the loai, dien vien"
            placeholderTextColor="#8f8f8f"
            autoFocus
            style={styles.input}
          />
          {query.length > 0 && (
            <Pressable
              onPress={() => {
                setQuery('');
                setActiveChip('');
              }}
              hitSlop={10}>
              <MaterialIcons name="close" size={22} color="#fff" />
            </Pressable>
          )}
        </View>
      </SafeAreaView>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
              {chips.map((chip) => (
                <Pressable
                  key={chip}
                  style={[styles.chip, activeChip === chip && styles.chipActive]}
                  onPress={() => chooseChip(chip)}>
                  <Text style={[styles.chipText, activeChip === chip && styles.chipTextActive]}>{chip}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <View style={styles.sortRow}>
              {sortModes.map((mode) => (
                <Pressable
                  key={mode}
                  style={[styles.sortButton, sortMode === mode && styles.sortButtonActive]}
                  onPress={() => setSortMode(mode)}>
                  <Text style={[styles.sortText, sortMode === mode && styles.sortTextActive]}>{mode}</Text>
                </Pressable>
              ))}
              <Pressable
                disabled={activeProfile.kids}
                style={[styles.sortButton, adultOnly && styles.sortButtonActive, activeProfile.kids && styles.sortButtonDisabled]}
                onPress={() => setAdultOnly((value) => !value)}>
                <Text style={[styles.sortText, adultOnly && styles.sortTextActive, activeProfile.kids && styles.sortTextDisabled]}>
                  18+
                </Text>
              </Pressable>
            </View>
            {activeProfile.kids && (
              <View style={styles.kidsNotice}>
                <MaterialIcons name="child-care" size={18} color="#fbbf24" />
                <Text style={styles.kidsNoticeText}>Kids profile dang an noi dung 18+</Text>
              </View>
            )}

            {!query && !activeChip && (
              <>
              {recentSearches.length > 0 && (
                <View style={styles.recentBlock}>
                  <View style={styles.recentHeader}>
                    <Text style={styles.headingCompact}>Tim gan day</Text>
                    <Pressable onPress={clearRecentSearches}>
                      <Text style={styles.clearText}>Xoa tat ca</Text>
                    </Pressable>
                  </View>
                  {recentSearches.map((item) => (
                    <View key={item} style={styles.recentRow}>
                      <Pressable
                        style={styles.recentMain}
                        onPress={() => {
                          setQuery(item);
                          setActiveChip(item);
                        }}>
                        <MaterialIcons name="history" size={21} color="#aaa" />
                        <Text style={styles.recentText}>{item}</Text>
                      </Pressable>
                      <Pressable onPress={() => removeRecentSearch(item)} hitSlop={8}>
                        <MaterialIcons name="close" size={19} color="#aaa" />
                      </Pressable>
                    </View>
                  ))}
                </View>
              )}
              <View style={styles.topBlock}>
                <Text style={styles.heading}>Tim kiem hang dau</Text>
                {topSearches.map((movie) => (
                  <SearchRow key={movie.id} movie={movie} compact />
                ))}
              </View>
              </>
            )}

            <Text style={styles.heading}>{query || activeChip ? 'Ket qua' : 'Tat ca noi dung'}</Text>
          </>
        }
        renderItem={({ item }) => <SearchRow movie={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Khong tim thay ket qua</Text>
            <Text style={styles.emptyText}>Thu ten phim, the loai hoac dien vien khac.</Text>
          </View>
        }
      />
    </View>
  );
}

function SearchRow({ movie, compact = false }: { movie: Movie; compact?: boolean }) {
  return (
    <Pressable
      style={[styles.row, compact && styles.compactRow]}
      onPress={() => {
        addRecentSearch(movie.title);
        router.push({ pathname: '/movie/[id]', params: { id: movie.id } });
      }}>
      <Image source={{ uri: movie.backdrop }} style={styles.thumbnail} contentFit="cover" />
      <View style={styles.rowText}>
        <View style={styles.rowTitleLine}>
          <Text numberOfLines={1} style={styles.movieTitle}>
            {movie.title}
          </Text>
          {movie.rank && <Text style={styles.rank}>{movie.rank}</Text>}
        </View>
        <Text numberOfLines={1} style={styles.movieMeta}>
          {movie.match} - {movie.year} - {movie.rating}
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(movie.progress * 100)}%` }]} />
        </View>
      </View>
      <Pressable
        onPress={() => router.push({ pathname: '/player/[id]', params: { id: movie.id } })}
        style={styles.playIcon}>
        <MaterialIcons name="play-arrow" size={24} color="#fff" />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#050505' },
  safeArea: { paddingHorizontal: 12, paddingVertical: 10 },
  searchBar: {
    alignItems: 'center',
    backgroundColor: '#202020',
    borderRadius: 4,
    flexDirection: 'row',
    gap: 10,
    height: 44,
    paddingHorizontal: 12,
  },
  input: { color: '#fff', flex: 1, fontSize: 15, fontWeight: '700' },
  list: { paddingBottom: 28 },
  chipRow: { gap: 9, paddingHorizontal: 14, paddingVertical: 8 },
  chip: {
    borderColor: '#4b4b4b',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: '#fff', borderColor: '#fff' },
  chipText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  chipTextActive: { color: '#050505' },
  sortRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 14, paddingVertical: 8 },
  sortButton: { backgroundColor: '#1d1d1d', borderRadius: 4, paddingHorizontal: 11, paddingVertical: 7 },
  sortButtonActive: { backgroundColor: '#fff' },
  sortButtonDisabled: { opacity: 0.35 },
  sortText: { color: '#dcdcdc', fontSize: 12, fontWeight: '800' },
  sortTextActive: { color: '#050505' },
  sortTextDisabled: { color: '#aaa' },
  kidsNotice: {
    alignItems: 'center',
    backgroundColor: '#1d1608',
    borderRadius: 4,
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 14,
    marginTop: 6,
    padding: 10,
  },
  kidsNoticeText: { color: '#f5d58a', fontSize: 12, fontWeight: '800' },
  topBlock: { marginTop: 8 },
  heading: { color: '#fff', fontSize: 20, fontWeight: '900', marginBottom: 12, marginTop: 14, paddingHorizontal: 14 },
  headingCompact: { color: '#fff', fontSize: 18, fontWeight: '900' },
  recentBlock: { marginTop: 10, paddingHorizontal: 14 },
  recentHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  clearText: { color: '#aaa', fontSize: 12, fontWeight: '800' },
  recentRow: {
    alignItems: 'center',
    borderBottomColor: '#1d1d1d',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 42,
  },
  recentMain: { alignItems: 'center', flexDirection: 'row', flex: 1, gap: 10 },
  recentText: { color: '#d8d8d8', fontSize: 14, fontWeight: '800' },
  row: { alignItems: 'center', flexDirection: 'row', gap: 12, marginBottom: 12, paddingHorizontal: 14 },
  compactRow: { marginBottom: 9 },
  thumbnail: { aspectRatio: 1.78, backgroundColor: '#1f1f1f', borderRadius: 4, width: 128 },
  rowText: { flex: 1 },
  rowTitleLine: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  movieTitle: { color: '#fff', flex: 1, fontSize: 15, fontWeight: '900' },
  rank: { color: '#e50914', fontSize: 11, fontWeight: '900' },
  movieMeta: { color: '#999', fontSize: 12, fontWeight: '700', marginTop: 4 },
  progressTrack: { backgroundColor: '#3a3a3a', borderRadius: 2, height: 3, marginTop: 8, overflow: 'hidden', width: '72%' },
  progressFill: { backgroundColor: '#e50914', height: 3 },
  playIcon: {
    alignItems: 'center',
    borderColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  empty: { alignItems: 'center', paddingHorizontal: 30, paddingTop: 70 },
  emptyTitle: { color: '#fff', fontSize: 18, fontWeight: '900' },
  emptyText: { color: '#9f9f9f', fontSize: 14, marginTop: 8, textAlign: 'center' },
});
