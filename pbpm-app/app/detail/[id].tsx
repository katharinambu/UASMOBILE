import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { pengumuman } from '../../constants/Data';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = pengumuman.find(p => p.id === id);

  if (!item) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>← Kembali</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail</Text>
        </View>
        <View style={styles.notFound}>
          <Text style={{ fontSize: 60 }}>😕</Text>
          <Text style={styles.notFoundText}>Data tidak ditemukan</Text>
        </View>
      </View>
    );
  }

  const categoryColor: Record<string, string> = {
    'Akademik': Colors.primary,
    'KKN': Colors.success,
    'Event': Colors.secondary,
  };

  const color = item.penting ? Colors.danger : (categoryColor[item.kategori] || Colors.info);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: color }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pengumuman</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Card */}
        <View style={styles.card}>
          {/* Category & Date */}
          <View style={styles.metaRow}>
            <View style={[styles.catBadge, { backgroundColor: `${color}20` }]}>
              <Text style={[styles.catText, { color }]}>
                {item.penting ? '🔴 Penting' : `📌 ${item.kategori}`}
              </Text>
            </View>
            <Text style={styles.dateText}>📅 {item.tanggal}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{item.judul}</Text>

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: color }]} />

          {/* Body */}
          <Text style={styles.body}>{item.isi}</Text>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxTitle}>ℹ️ Informasi Tambahan</Text>
            <View style={styles.infoBoxRow}>
              <Text style={styles.infoBoxLabel}>Kategori:</Text>
              <Text style={styles.infoBoxValue}>{item.kategori}</Text>
            </View>
            <View style={styles.infoBoxRow}>
              <Text style={styles.infoBoxLabel}>Tanggal Rilis:</Text>
              <Text style={styles.infoBoxValue}>{item.tanggal}</Text>
            </View>
            <View style={styles.infoBoxRow}>
              <Text style={styles.infoBoxLabel}>Status:</Text>
              <Text style={[styles.infoBoxValue, { color: item.penting ? Colors.danger : Colors.success }]}>
                {item.penting ? '🔴 Penting' : '🟢 Informasi Umum'}
              </Text>
            </View>
          </View>
        </View>

        {/* Related Announcements */}
        <View style={styles.related}>
          <Text style={styles.relatedTitle}>Pengumuman Lainnya</Text>
          {pengumuman.filter(p => p.id !== id).map(p => (
            <TouchableOpacity
              key={p.id}
              style={styles.relatedCard}
              onPress={() => router.setParams({ id: p.id })}
              activeOpacity={0.8}
            >
              <View style={[styles.relatedDot, { backgroundColor: p.penting ? Colors.danger : Colors.info }]} />
              <View style={styles.relatedContent}>
                <Text style={styles.relatedTitle2} numberOfLines={2}>{p.judul}</Text>
                <Text style={styles.relatedDate}>{p.tanggal}</Text>
              </View>
              <Text style={{ color: Colors.textMuted, fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          ))}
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
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    paddingVertical: 4,
    paddingRight: 8,
  },
  backText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  card: {
    margin: 20,
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  catBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  catText: {
    fontSize: 12,
    fontWeight: '700',
  },
  dateText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    lineHeight: 28,
    marginBottom: 16,
  },
  divider: {
    height: 3,
    borderRadius: 2,
    marginBottom: 16,
    width: 48,
  },
  body: {
    fontSize: 15,
    color: Colors.textLight,
    lineHeight: 24,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: Colors.background,
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  infoBoxTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  infoBoxRow: {
    flexDirection: 'row',
    gap: 8,
  },
  infoBoxLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    width: 110,
  },
  infoBoxValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  related: {
    paddingHorizontal: 20,
  },
  relatedTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  relatedCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  relatedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
  },
  relatedContent: {
    flex: 1,
  },
  relatedTitle2: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
    lineHeight: 18,
  },
  relatedDate: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 16,
    color: Colors.textLight,
  },
});
