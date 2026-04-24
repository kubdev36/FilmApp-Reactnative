import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { genreNames } from '@/data/movies';

const quickFilters = ['Series', 'Movies', 'New Releases', 'Top 10', 'Downloaded'];

export default function CategoriesScreen() {
  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Danh muc</Text>
        <Pressable onPress={() => router.push('/search')} style={styles.iconButton}>
          <MaterialIcons name="search" size={24} color="#fff" />
        </Pressable>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Loc nhanh</Text>
        <View style={styles.quickGrid}>
          {quickFilters.map((item) => (
            <Pressable key={item} style={styles.quickCard} onPress={() => router.push(`/search?query=${item}`)}>
              <Text style={styles.quickText}>{item}</Text>
              <MaterialIcons name="chevron-right" size={22} color="#fff" />
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Tat ca the loai</Text>
        <View style={styles.genreGrid}>
          {genreNames.map((genre) => (
            <Pressable key={genre} style={styles.genrePill} onPress={() => router.push(`/search?query=${genre}`)}>
              <Text style={styles.genreText}>{genre}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#050505' },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  iconButton: { alignItems: 'center', height: 42, justifyContent: 'center', width: 42 },
  title: { color: '#fff', fontSize: 24, fontWeight: '900' },
  content: { padding: 16, paddingBottom: 34 },
  sectionTitle: { color: '#fff', fontSize: 20, fontWeight: '900', marginBottom: 12, marginTop: 8 },
  quickGrid: { gap: 10 },
  quickCard: {
    alignItems: 'center',
    backgroundColor: '#1d1d1d',
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  quickText: { color: '#fff', fontSize: 16, fontWeight: '900' },
  genreGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  genrePill: {
    backgroundColor: '#181818',
    borderColor: '#3b3b3b',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  genreText: { color: '#e8e8e8', fontSize: 13, fontWeight: '800' },
});
