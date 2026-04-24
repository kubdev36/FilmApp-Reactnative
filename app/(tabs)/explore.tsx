import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { isReminderSet, toggleReminder, useLibrary } from '@/data/library';
import { upcomingMovies } from '@/data/movies';

export default function ExploreScreen() {
  useLibrary();

  return (
    <View style={styles.screen}>
      <AppHeader title="Moi & hot" subtitle="Thong bao, trailer va phim sap ra mat" categories />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.filterRow}>
          <Pressable style={[styles.filter, styles.filterActive]}>
            <Text style={styles.filterActiveText}>Sap ra mat</Text>
          </Pressable>
          <Pressable style={styles.filter} onPress={() => router.push('/search?query=top')}>
            <Text style={styles.filterText}>Top 10</Text>
          </Pressable>
          <Pressable style={styles.filter} onPress={() => router.push('/search')}>
            <Text style={styles.filterText}>Dang xem</Text>
          </Pressable>
        </View>

        <FlatList
          scrollEnabled={false}
          data={upcomingMovies}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const reminded = isReminderSet(item.id);

            return (
              <View style={styles.card}>
                <Pressable onPress={() => router.push({ pathname: '/movie/[id]', params: { id: item.id } })}>
                  <Image source={{ uri: item.backdrop }} style={styles.cover} contentFit="cover" />
                  <View style={styles.playBadge}>
                    <MaterialIcons name="play-arrow" size={30} color="#fff" />
                  </View>
                </Pressable>
                <View style={styles.cardBody}>
                  <Text style={styles.label}>{item.rank ?? 'Sap co tren Netflix'}</Text>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text numberOfLines={2} style={styles.overview}>
                    {item.overview}
                  </Text>
                  <View style={styles.actions}>
                    <Pressable style={styles.iconButton} onPress={() => toggleReminder(item.id)}>
                      <MaterialIcons name={reminded ? 'notifications-active' : 'notifications-none'} size={21} color="#fff" />
                      <Text style={styles.actionText}>{reminded ? 'Da nhac' : 'Nhac toi'}</Text>
                    </Pressable>
                    <Pressable
                      style={styles.iconButton}
                      onPress={() => router.push({ pathname: '/movie/[id]', params: { id: item.id } })}>
                      <MaterialIcons name="info-outline" size={21} color="#fff" />
                      <Text style={styles.actionText}>Thong tin</Text>
                    </Pressable>
                    <Pressable
                      style={styles.iconButton}
                      onPress={() => router.push({ pathname: '/player/[id]', params: { id: item.id } })}>
                      <MaterialIcons name="play-circle-outline" size={21} color="#fff" />
                      <Text style={styles.actionText}>Trailer</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#050505',
  },
  content: {
    paddingBottom: 28,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  filter: {
    borderColor: '#4a4a4a',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  filterActive: {
    backgroundColor: '#fff',
    borderColor: '#fff',
  },
  filterText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  filterActiveText: {
    color: '#050505',
    fontSize: 13,
    fontWeight: '800',
  },
  card: {
    marginTop: 20,
  },
  cover: {
    aspectRatio: 1.78,
    backgroundColor: '#1f1f1f',
    width: '100%',
  },
  playBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderColor: '#fff',
    borderRadius: 25,
    borderWidth: 1,
    height: 50,
    justifyContent: 'center',
    left: '50%',
    marginLeft: -25,
    marginTop: -25,
    position: 'absolute',
    top: '50%',
    width: 50,
  },
  cardBody: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  label: {
    color: '#e50914',
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 4,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
  },
  overview: {
    color: '#cfcfcf',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 14,
  },
  iconButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    color: '#d7d7d7',
    fontSize: 12,
    fontWeight: '700',
  },
});
