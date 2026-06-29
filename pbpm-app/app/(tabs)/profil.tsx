import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { mahasiswaData } from '../../constants/Data';

const { width } = Dimensions.get('window');

function ProfileCard() {
  return (
    <View style={styles.profileCard}>
      <View style={styles.profileBg} />
      <View style={styles.profileAvatarRing}>
        <View style={styles.profileAvatar}>
          <Text style={{ fontSize: 44 }}>👨‍🎓</Text>
        </View>
      </View>
      <Text style={styles.profileName}>{mahasiswaData.nama}</Text>
      <Text style={styles.profileNpm}>NPM: {mahasiswaData.npm}</Text>
      <View style={styles.prodiChip}>
        <Text style={styles.prodiChipText}>🏛️ {mahasiswaData.prodi}</Text>
      </View>

      <View style={styles.profileStats}>
        {[
          { label: 'IPK', value: mahasiswaData.ipk },
          { label: 'Semester', value: mahasiswaData.semester },
          { label: 'Angkatan', value: mahasiswaData.angkatan },
        ].map((stat, i) => (
          <React.Fragment key={i}>
            {i > 0 && <View style={styles.profileStatDivider} />}
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>{stat.value}</Text>
              <Text style={styles.profileStatLabel}>{stat.label}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

function InfoSection() {
  const infos = [
    { icon: '🎓', label: 'Fakultas', value: mahasiswaData.fakultas },
    { icon: '📚', label: 'Program Studi', value: mahasiswaData.prodi },
    { icon: '📧', label: 'Email Kampus', value: mahasiswaData.email },
    { icon: '📅', label: 'Angkatan', value: mahasiswaData.angkatan },
    { icon: '📖', label: 'Semester Aktif', value: `Semester ${mahasiswaData.semester}` },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Informasi Mahasiswa</Text>
      <View style={styles.infoCard}>
        {infos.map((info, i) => (
          <View key={i} style={[styles.infoRow, i < infos.length - 1 && styles.infoRowBorder]}>
            <Text style={styles.infoIcon}>{info.icon}</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>{info.label}</Text>
              <Text style={styles.infoValue}>{info.value}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

function SettingsSection() {
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(false);

  const settings = [
    {
      type: 'toggle',
      icon: '🔔',
      label: 'Notifikasi',
      desc: 'Terima pengumuman dan jadwal',
      value: notifEnabled,
      onChange: setNotifEnabled,
    },
    {
      type: 'toggle',
      icon: '🌙',
      label: 'Mode Gelap',
      desc: 'Tampilan tema gelap',
      value: darkMode,
      onChange: setDarkMode,
    },
    {
      type: 'toggle',
      icon: '👆',
      label: 'Biometrik',
      desc: 'Login dengan sidik jari',
      value: biometric,
      onChange: setBiometric,
    },
  ];

  const menuItems = [
    { icon: '🔑', label: 'Ganti Password', desc: 'Perbarui kata sandi akun' },
    { icon: '❓', label: 'Bantuan & FAQ', desc: 'Panduan penggunaan aplikasi' },
    { icon: 'ℹ️', label: 'Tentang Aplikasi', desc: 'Versi 1.0.0 · SiMahasiswa' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Pengaturan</Text>
      <View style={styles.infoCard}>
        {settings.map((item, i) => (
          <View key={i} style={[styles.infoRow, i < settings.length - 1 && styles.infoRowBorder]}>
            <Text style={styles.infoIcon}>{item.icon}</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValueMuted}>{item.desc}</Text>
            </View>
            <Switch
              value={item.value}
              onValueChange={item.onChange}
              trackColor={{ false: Colors.border, true: `${Colors.primary}60` }}
              thumbColor={item.value ? Colors.primary : '#f4f3f4'}
            />
          </View>
        ))}
      </View>

      <View style={[styles.infoCard, { marginTop: 12 }]}>
        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.infoRow, i < menuItems.length - 1 && styles.infoRowBorder]}
            activeOpacity={0.7}
          >
            <Text style={styles.infoIcon}>{item.icon}</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValueMuted}>{item.desc}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function ProfilScreen() {
  const handleLogout = () => {
    Alert.alert(
      'Konfirmasi Logout',
      'Apakah Anda yakin ingin keluar dari aplikasi?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => router.replace('/login'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>👤 Profil Saya</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <ProfileCard />
        <InfoSection />
        <SettingsSection />

        {/* Logout Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
            <Text style={styles.logoutText}>🚪 Keluar dari Akun</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>SiMahasiswa v1.0.0</Text>
          <Text style={styles.appInfoText}>Universitas Nusantara © 2024</Text>
          <Text style={styles.appInfoText}>Dikembangkan untuk tugas PBPM 16</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: 54,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: '800',
  },
  profileCard: {
    margin: 20,
    marginTop: 20,
    backgroundColor: Colors.white,
    borderRadius: 24,
    alignItems: 'center',
    paddingBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  profileBg: {
    width: '100%',
    height: 80,
    backgroundColor: Colors.primary,
  },
  profileAvatarRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -45,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${Colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  profileNpm: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 10,
  },
  prodiChip: {
    backgroundColor: `${Colors.primary}10`,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  prodiChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  profileStats: {
    flexDirection: 'row',
    width: '90%',
    backgroundColor: Colors.background,
    borderRadius: 14,
    padding: 14,
  },
  profileStat: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  profileStatLabel: {
    fontSize: 11,
    color: Colors.textLight,
    marginTop: 2,
  },
  profileStatDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 4,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  infoRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoIcon: {
    fontSize: 22,
    width: 30,
    textAlign: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  infoValueMuted: {
    fontSize: 13,
    color: Colors.textLight,
  },
  chevron: {
    fontSize: 22,
    color: Colors.textMuted,
  },
  logoutBtn: {
    backgroundColor: `${Colors.danger}10`,
    borderWidth: 1.5,
    borderColor: `${Colors.danger}40`,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  logoutText: {
    color: Colors.danger,
    fontSize: 15,
    fontWeight: '700',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 16,
    gap: 4,
  },
  appInfoText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
});
