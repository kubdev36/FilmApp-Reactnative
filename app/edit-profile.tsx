import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { avatarColors, avatarIcons, getProfileById, updateProfile, useProfiles } from '@/data/profiles';

export default function EditProfileScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  useProfiles();
  const profile = getProfileById(id);
  const [name, setName] = useState(profile.name);
  const [color, setColor] = useState(profile.color);
  const [icon, setIcon] = useState(profile.icon);
  const [kids, setKids] = useState(profile.kids);

  function saveProfile() {
    updateProfile(profile.id, { name: name.trim() || profile.name, color, icon, kids });
    router.back();
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <MaterialIcons name="close" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Sua ho so</Text>
        <Pressable onPress={saveProfile} style={styles.saveButton}>
          <Text style={styles.saveText}>Luu</Text>
        </Pressable>
      </SafeAreaView>

      <View style={styles.body}>
        <View style={[styles.avatarPreview, { backgroundColor: color }]}>
          <MaterialIcons name={icon} size={52} color="#fff" />
        </View>

        <Text style={styles.label}>Ten ho so</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} placeholderTextColor="#777" />

        <Text style={styles.label}>Mau avatar</Text>
        <View style={styles.swatchRow}>
          {avatarColors.map((item) => (
            <Pressable
              key={item}
              style={[styles.swatch, { backgroundColor: item }, color === item && styles.swatchActive]}
              onPress={() => setColor(item)}
            />
          ))}
        </View>

        <Text style={styles.label}>Bieu tuong</Text>
        <View style={styles.iconGrid}>
          {avatarIcons.map((item) => (
            <Pressable
              key={item}
              style={[styles.iconChoice, icon === item && styles.iconChoiceActive]}
              onPress={() => setIcon(item)}>
              <MaterialIcons name={item} size={26} color="#fff" />
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.kidsRow} onPress={() => setKids((value) => !value)}>
          <View>
            <Text style={styles.kidsTitle}>Kids profile</Text>
            <Text style={styles.kidsSubtitle}>An noi dung 18+ va uu tien noi dung gia dinh</Text>
          </View>
          <View style={[styles.toggle, kids && styles.toggleActive]}>
            <View style={[styles.toggleKnob, kids && styles.toggleKnobActive]} />
          </View>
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
  iconButton: { alignItems: 'center', height: 42, justifyContent: 'center', width: 42 },
  title: { color: '#fff', fontSize: 21, fontWeight: '900' },
  saveButton: { paddingHorizontal: 12, paddingVertical: 8 },
  saveText: { color: '#fff', fontSize: 14, fontWeight: '900' },
  body: { padding: 20 },
  avatarPreview: {
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    height: 118,
    justifyContent: 'center',
    marginBottom: 26,
    width: 118,
  },
  label: { color: '#aaa', fontSize: 12, fontWeight: '900', marginBottom: 8, marginTop: 16 },
  input: {
    backgroundColor: '#1d1d1d',
    borderColor: '#333',
    borderRadius: 6,
    borderWidth: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    height: 48,
    paddingHorizontal: 12,
  },
  swatchRow: { flexDirection: 'row', gap: 12 },
  swatch: { borderRadius: 18, height: 36, width: 36 },
  swatchActive: { borderColor: '#fff', borderWidth: 3 },
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  iconChoice: {
    alignItems: 'center',
    backgroundColor: '#1d1d1d',
    borderColor: '#333',
    borderRadius: 8,
    borderWidth: 1,
    height: 48,
    justifyContent: 'center',
    width: 54,
  },
  iconChoiceActive: { backgroundColor: '#333', borderColor: '#fff' },
  kidsRow: {
    alignItems: 'center',
    backgroundColor: '#151515',
    borderColor: '#2a2a2a',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    padding: 14,
  },
  kidsTitle: { color: '#fff', fontSize: 15, fontWeight: '900' },
  kidsSubtitle: { color: '#999', fontSize: 12, fontWeight: '700', marginTop: 3, maxWidth: 250 },
  toggle: { backgroundColor: '#3b3b3b', borderRadius: 12, height: 24, justifyContent: 'center', paddingHorizontal: 3, width: 44 },
  toggleActive: { backgroundColor: '#e50914' },
  toggleKnob: { backgroundColor: '#fff', borderRadius: 9, height: 18, width: 18 },
  toggleKnobActive: { alignSelf: 'flex-end' },
});
