import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import { jadwalKuliah } from '../../constants/Data';

const { width } = Dimensions.get('window');
const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at"];
const dayColors: Record<string, string> = {
  'Senin': '#4C6FFF',
  'Selasa': '#FF6B35',
  'Rabu': '#00B8A9',
  'Kamis': '#6C5CE7',
  "Jum'at": '#E84393',
};

export default function JadwalScreen() {
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
  const [selectedDay, setSelectedDay] = useState(
    days.includes(today) ? today : 'Senin'
  );

  const filtered = jadwalKuliah.filter(j => j.hari === selectedDay);
  const totalSKS = filtered.reduce((sum, j) => sum + j.sks, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📅 Jadwal Kuliah</Text>
        <Text style={styles.headerSub}>Semester Ganjil 2024/2025</Text>
      </View>

      {/* Day Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.daySelector}
        contentContainerStyle={styles.daySelectorContent}
      >
        {days.map((day) => {
          const isActive = selectedDay === day;
          const count = jadwalKuliah.filter(j => j.hari === day).length;
          return (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayBtn,
                isActive && { backgroundColor: dayColors[day] || Colors.primary },
              ]}
              onPress={() => setSelectedDay(day)}
              activeOpacity={0.8}
            >
              <Text style={[styles.dayBtnText, isActive && styles.dayBtnTextActive]}>
                {day}
              </Text>
              {count > 0 && (
                <View style={[styles.dayBadge, isActive && styles.dayBadgeActive]}>
                  <Text style={[styles.dayBadgeText, isActive && { color: dayColors[day] || Colors.primary }]}>
                    {count}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary */}
        {filtered.length > 0 && (
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{filtered.length}</Text>
              <Text style={styles.summaryLabel}>Mata Kuliah</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totalSKS}</Text>
              <Text style={styles.summaryLabel}>Total SKS</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{filtered[0]?.jam.split(' - ')[0]}</Text>
              <Text style={styles.summaryLabel}>Mulai</Text>
            </View>
          </View>
        )}

        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🏖️</Text>
            <Text style={styles.emptyTitle}>Tidak Ada Kuliah</Text>
            <Text style={styles.emptyText}>Hari {selectedDay} tidak ada jadwal kuliah. Gunakan waktu ini dengan baik!</Text>
          </View>
        ) : (
          filtered.map((item, index) => (
            <View key={item.id} style={styles.scheduleCard}>
              <View style={[styles.numberBadge, { backgroundColor: dayColors[selectedDay] || Colors.primary }]}>
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.cardHeader}>
                  <View style={[styles.kodeBadge, { borderColor: dayColors[selectedDay] || Colors.primary }]}>
                    <Text style={[styles.kodeText, { color: dayColors[selectedDay] || Colors.primary }]}>
                      {item.kode}
                    </Text>
                  </View>
                  <View style={styles.sksBadge}>
                    <Text style={styles.sksText}>{item.sks} SKS</Text>
                  </View>
                </View>

                <Text style={styles.mataKuliah}>{item.mataKuliah}</Text>

                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>🕐</Text>
                  <Text style={styles.infoText}>{item.jam}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📍</Text>
                  <Text style={styles.infoText}>{item.ruang}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>👩‍🏫</Text>
                  <Text style={styles.infoText}>{item.dosen}</Text>
                </View>
              </View>
            </View>
          ))
        )}
        <View style={{ height: 32 }} />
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
  headerSub: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 13,
    marginTop: 4,
  },
  daySelector: {
    backgroundColor: Colors.white,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  daySelectorContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  dayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.background,
    gap: 6,
  },
  dayBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textLight,
  },
  dayBtnTextActive: {
    color: Colors.white,
  },
  dayBadge: {
    backgroundColor: Colors.primary + '20',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayBadgeActive: {
    backgroundColor: Colors.white,
  },
  dayBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.white,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textLight,
    marginTop: 2,
  },
  scheduleCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  numberBadge: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 16,
  },
  numberText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  cardBody: {
    flex: 1,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  kodeBadge: {
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  kodeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  sksBadge: {
    backgroundColor: `${Colors.success}15`,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  sksText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.success,
  },
  mataKuliah: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
    gap: 6,
  },
  infoIcon: {
    fontSize: 13,
    width: 20,
  },
  infoText: {
    fontSize: 12,
    color: Colors.textLight,
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
});
