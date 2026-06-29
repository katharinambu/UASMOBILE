import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing } from '../../constants/Colors';
import { mahasiswaData, pengumuman, jadwalKuliah } from '../../constants/Data';

const { width } = Dimensions.get('window');

function HeaderCard() {
  const today = new Date();
  const dateStr = today.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <View style={styles.headerCard}>
      <View style={styles.headerCircle1} />
      <View style={styles.headerCircle2} />
      <View style={styles.headerTop}>
        <View>
          <Text style={styles.helloText}>Selamat Datang,</Text>
          <Text style={styles.nameText}>{mahasiswaData.nama} 👋</Text>
          <Text style={styles.dateText}>{dateStr}</Text>
        </View>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarEmoji}>👨‍🎓</Text>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mahasiswaData.ipk}</Text>
          <Text style={styles.statLabel}>IPK</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>Sem {mahasiswaData.semester}</Text>
          <Text style={styles.statLabel}>Semester</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{jadwalKuliah.length}</Text>
          <Text style={styles.statLabel}>Mata Kuliah</Text>
        </View>
      </View>
    </View>
  );
}

function MenuGrid() {
  const menus = [
    { icon: '📅', label: 'Jadwal\nKuliah', color: '#4C6FFF', bg: '#EEF1FF', onPress: () => router.push('/(tabs)/jadwal') },
    { icon: '📊', label: 'Nilai\nAkademik', color: '#FF6B35', bg: '#FFF0EB', onPress: () => router.push('/(tabs)/nilai') },
    { icon: '📋', label: 'KRS\nOnline', color: '#00B8A9', bg: '#E6FAF9', onPress: () => {} },
    { icon: '💰', label: 'Tagihan\nSPP', color: '#F6B93B', bg: '#FEF7E0', onPress: () => {} },
    { icon: '📚', label: 'E-Library', color: '#6C5CE7', bg: '#F0EEFF', onPress: () => {} },
    { icon: '📞', label: 'Kontak\nAkademik', color: '#E84393', bg: '#FDEEF7', onPress: () => {} },
    { icon: '🗺️', label: 'Peta\nKampus', color: '#00B894', bg: '#E6F9F5', onPress: () => {} },
    { icon: '⚙️', label: 'Pengaturan', color: '#636E72', bg: '#F0F1F2', onPress: () => router.push('/(tabs)/profil') },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Menu Layanan</Text>
      <View style={styles.menuGrid}>
        {menus.map((menu, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.menuItem, { backgroundColor: menu.bg }]}
            onPress={menu.onPress}
            activeOpacity={0.75}
          >
            <Text style={styles.menuIcon}>{menu.icon}</Text>
            <Text style={[styles.menuLabel, { color: menu.color }]}>{menu.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function JadwalHariIni() {
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
  const todaySchedule = jadwalKuliah.filter(j => j.hari === today);
  const displaySchedule = todaySchedule.length > 0 ? todaySchedule : jadwalKuliah.slice(0, 2);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Jadwal Hari Ini</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/jadwal')}>
          <Text style={styles.seeAll}>Lihat Semua →</Text>
        </TouchableOpacity>
      </View>
      {displaySchedule.map((item) => (
        <View key={item.id} style={styles.jadwalCard}>
          <View style={styles.jadwalTimeBar} />
          <View style={styles.jadwalContent}>
            <Text style={styles.jadwalMK}>{item.mataKuliah}</Text>
            <Text style={styles.jadwalDetail}>🕐 {item.jam} · 📍 {item.ruang}</Text>
            <Text style={styles.jadwalDosen}>👩‍🏫 {item.dosen}</Text>
          </View>
          <View style={styles.jadwalSks}>
            <Text style={styles.jadwalSksValue}>{item.sks}</Text>
            <Text style={styles.jadwalSksLabel}>SKS</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function Pengumuman() {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>📢 Pengumuman</Text>
      </View>
      {pengumuman.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.pengumumanCard}
          onPress={() => router.push({ pathname: '/detail/[id]', params: { id: item.id } })}
          activeOpacity={0.8}
        >
          <View style={styles.pengumumanHeader}>
            <View style={[styles.badge, item.penting && styles.badgePenting]}>
              <Text style={styles.badgeText}>{item.penting ? '🔴 Penting' : item.kategori}</Text>
            </View>
            <Text style={styles.pengumumanTanggal}>{item.tanggal}</Text>
          </View>
          <Text style={styles.pengumumanJudul}>{item.judul}</Text>
          <Text style={styles.pengumumanIsi} numberOfLines={2}>{item.isi}</Text>
          <Text style={styles.readMore}>Baca selengkapnya →</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <HeaderCard />
      <MenuGrid />
      <JadwalHariIni />
      <Pengumuman />
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerCard: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  headerCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: -60,
    right: -40,
  },
  headerCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(244,162,97,0.15)',
    bottom: -20,
    left: -20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  helloText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
  },
  nameText: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  dateText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginTop: 4,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarEmoji: {
    fontSize: 30,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    padding: 14,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 14,
  },
  seeAll: {
    color: Colors.primaryLight,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 14,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  menuItem: {
    width: (width - 40 - 36) / 4,
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  menuIcon: {
    fontSize: 26,
    marginBottom: 4,
  },
  menuLabel: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 14,
  },
  jadwalCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 14,
    marginBottom: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  jadwalTimeBar: {
    width: 5,
    backgroundColor: Colors.primaryLight,
  },
  jadwalContent: {
    flex: 1,
    padding: 12,
  },
  jadwalMK: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  jadwalDetail: {
    fontSize: 12,
    color: Colors.textLight,
    marginBottom: 2,
  },
  jadwalDosen: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  jadwalSks: {
    backgroundColor: `${Colors.primary}10`,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 50,
  },
  jadwalSksValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  jadwalSksLabel: {
    fontSize: 10,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  pengumumanCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  pengumumanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: `${Colors.info}15`,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgePenting: {
    backgroundColor: `${Colors.danger}15`,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.text,
  },
  pengumumanTanggal: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  pengumumanJudul: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
    lineHeight: 20,
  },
  pengumumanIsi: {
    fontSize: 12,
    color: Colors.textLight,
    lineHeight: 18,
    marginBottom: 8,
  },
  readMore: {
    fontSize: 12,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
});
