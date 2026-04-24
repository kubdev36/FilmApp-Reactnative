import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { setActiveProfile, useProfiles } from '@/data/profiles';

export default function ProfilesScreen() {
  const { activeProfile, profiles } = useProfiles();

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.logo}>NETFLIX</Text>
        <Pressable style={styles.iconButton} onPress={() => router.push({ pathname: '/edit-profile', params: { id: activeProfile.id } })}>
          <MaterialIcons name="edit" size={22} color="#fff" />
        </Pressable>
      </SafeAreaView>

      <View style={styles.body}>
        <Text style={styles.brandMark}>N</Text>
        <Text style={styles.title}>Ai dang xem?</Text>
        <Text style={styles.subtitle}>Chon ho so de tiep tuc trai nghiem cua ban</Text>
        <FlatList
          data={profiles}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <Pressable
              style={styles.profile}
              onPress={() => {
                setActiveProfile(item.id);
                router.replace('/');
              }}>
              <View style={styles.profileCard}>
                <View style={[styles.avatar, { backgroundColor: item.color }, activeProfile.id === item.id && styles.activeAvatar]}>
                  <MaterialIcons name={item.icon} size={42} color="#fff" />
                </View>
                <Pressable
                  style={styles.editBadge}
                  onPress={() => router.push({ pathname: '/edit-profile', params: { id: item.id } })}>
                  <MaterialIcons name="edit" size={13} color="#fff" />
                </Pressable>
              </View>
              <Text style={styles.profileName}>{item.name}</Text>
              {item.kids && <Text style={styles.kidsLabel}>Kids</Text>}
            </Pressable>
          )}
        />

        <Pressable style={styles.manageButton} onPress={() => router.push({ pathname: '/edit-profile', params: { id: activeProfile.id } })}>
          <MaterialIcons name="edit" size={18} color="#fff" />
          <Text style={styles.manageText}>Quan ly ho so</Text>
        </Pressable>
      </View>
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
  iconButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  logo: { color: '#e50914', fontSize: 25, fontWeight: '900' },
  body: { alignItems: 'center', flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  brandMark: { color: '#e50914', fontSize: 58, fontWeight: '900', marginBottom: 8 },
  title: { color: '#fff', fontSize: 28, fontWeight: '900' },
  subtitle: { color: '#8f8f8f', fontSize: 13, fontWeight: '700', marginBottom: 30, marginTop: 8, textAlign: 'center' },
  grid: { gap: 26 },
  row: { gap: 34 },
  profile: { alignItems: 'center', marginBottom: 24, width: 116 },
  profileCard: {
    backgroundColor: '#141414',
    borderColor: '#2a2a2a',
    borderRadius: 12,
    borderWidth: 1,
    padding: 8,
  },
  avatar: { alignItems: 'center', borderRadius: 8, height: 104, justifyContent: 'center', width: 104 },
  activeAvatar: { borderColor: '#fff', borderWidth: 3 },
  editBadge: {
    alignItems: 'center',
    backgroundColor: '#303030',
    borderColor: '#050505',
    borderRadius: 14,
    borderWidth: 2,
    bottom: 2,
    height: 28,
    justifyContent: 'center',
    position: 'absolute',
    right: 2,
    width: 28,
  },
  profileName: { color: '#d8d8d8', fontSize: 15, fontWeight: '800', marginTop: 10 },
  kidsLabel: { color: '#fbbf24', fontSize: 11, fontWeight: '900', marginTop: 3 },
  manageButton: {
    alignItems: 'center',
    borderColor: '#777',
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    marginTop: 18,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  manageText: { color: '#fff', fontSize: 13, fontWeight: '900' },
});
