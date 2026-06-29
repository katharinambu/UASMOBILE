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
import { nilaiMataKuliah, mahasiswaData } from '../../constants/Data';

const { width } = Dimensions.get('window');

const nilaiColor: Record<string, string> = {
  'A': '#2ECC71',
  'A-': '#27AE60',
  'B+': '#3498DB',
  'B': '#2980B9',
  'B-': '#1ABC9C',
  'C+': '#F39C12',
  'C': '#E67E22',
  'D': '#E74C3C',
  'E': '#C0392B',
};

function IPKGauge({ ipk }: { ipk: number }) {
  const max = 4.0;
  const percentage = (ipk / max) * 100;
  let grade = 'Baik';
  let gradeColor = Colors.success;
  if (ipk >= 3.5) { grade = 'Sangat Memuaskan'; gradeColor = '#2ECC71'; }
  else if (ipk >= 3.0) { grade = 'Memuaskan'; gradeColor = '#3498DB'; }
  else if (ipk >= 2.5) { grade = 'Cukup'; gradeColor = '#F39C12'; }

  return (
    <View style={styles.gaugeCard}>
      <View style={styles.gaugeCircleOuter}>
        <View style={styles.gaugeCircleInner}>
          <Text style={styles.gaugeValue}>{ipk.toFixed(2)}</Text>
          <Text style={styles.gaugeLabel}>IPK</Text>
        </View>
      </View>
      <View style={styles.gaugeInfo}>
        <Text style={styles.gaugeTitle}>Indeks Prestasi Kumulatif</Text>
        <View style={[styles.gradeChip, { backgroundColor: `${gradeColor}20` }]}>
          <Text style={[styles.gradeChipText, { color: gradeColor }]}>⭐ {grade}</Text>
        </View>
        {/* Progress Bar */}
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${percentage}%` as any, backgroundColor: gradeColor }]} />
        </View>
        <Text style={styles.progressLabel}>{ipk.toFixed(2)} / {max.toFixed(2)} SKS Terkumulasi</Text>
      </View>
    </View>
  );
}

export default function NilaiScreen() {
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);
  const semesters = [...new Set(nilaiMataKuliah.map(n => n.semester))].sort();

  const filtered = selectedSemester
    ? nilaiMataKuliah.filter(n => n.semester === selectedSemester)
    : nilaiMataKuliah;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📊 Nilai Akademik</Text>
        <Text style={styles.headerSub}>Rekap Hasil Studi</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* IPK Card */}
        <View style={styles.section}>
          <IPKGauge ipk={parseFloat(mahasiswaData.ipk)} />
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          {[
            { label: 'Total MK', value: nilaiMataKuliah.length, emoji: '📚' },
            { label: 'Total SKS', value: nilaiMataKuliah.reduce((s, n) => s + n.sks, 0), emoji: '📋' },
            { label: 'Nilai A', value: nilaiMataKuliah.filter(n => n.nilai === 'A').length, emoji: '🏆' },
          ].map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statEmoji}>{stat.emoji}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Semester Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Riwayat Nilai</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity
                style={[styles.filterBtn, !selectedSemester && styles.filterBtnActive]}
                onPress={() => setSelectedSemester(null)}
              >
                <Text style={[styles.filterBtnText, !selectedSemester && styles.filterBtnTextActive]}>
                  Semua
                </Text>
              </TouchableOpacity>
              {semesters.map(sem => (
                <TouchableOpacity
                  key={sem}
                  style={[styles.filterBtn, selectedSemester === sem && styles.filterBtnActive]}
                  onPress={() => setSelectedSemester(sem)}
                >
                  <Text style={[styles.filterBtnText, selectedSemester === sem && styles.filterBtnTextActive]}>
                    Sem {sem}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Nilai Table */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableHead, { flex: 3 }]}>Mata Kuliah</Text>
              <Text style={[styles.tableHead, { flex: 1, textAlign: 'center' }]}>SKS</Text>
              <Text style={[styles.tableHead, { flex: 1, textAlign: 'center' }]}>Nilai</Text>
              <Text style={[styles.tableHead, { flex: 1, textAlign: 'center' }]}>Bobot</Text>
            </View>
            {filtered.map((item, i) => (
              <View key={item.id} style={[styles.tableRow, i % 2 === 0 && styles.tableRowAlt]}>
                <View style={{ flex: 3 }}>
                  <Text style={styles.mkName}>{item.mataKuliah}</Text>
                  <Text style={styles.mkKode}>{item.kode} · Sem {item.semester}</Text>
                </View>
                <Text style={[styles.tableCell, { flex: 1, textAlign: 'center' }]}>{item.sks}</Text>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <View style={[styles.nilaiChip, { backgroundColor: `${nilaiColor[item.nilai] || '#666'}20` }]}>
                    <Text style={[styles.nilaiText, { color: nilaiColor[item.nilai] || '#666' }]}>
                      {item.nilai}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.tableCell, { flex: 1, textAlign: 'center', fontWeight: '700' }]}>
                  {item.bobot.toFixed(1)}
                </Text>
              </View>
            ))}
          </View>
        </View>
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
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 14,
  },
  gaugeCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  gaugeCircleOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: `${Colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeCircleInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeValue: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '900',
  },
  gaugeLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
  },
  gaugeInfo: {
    flex: 1,
  },
  gaugeTitle: {
    fontSize: 12,
    color: Colors.textLight,
    marginBottom: 6,
  },
  gradeChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },
  gradeChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressBg: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  statEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textLight,
    marginTop: 2,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  filterBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textLight,
  },
  filterBtnTextActive: {
    color: Colors.white,
  },
  table: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  tableHead: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '700',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  tableRowAlt: {
    backgroundColor: `${Colors.primary}05`,
  },
  mkName: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  mkKode: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  tableCell: {
    fontSize: 13,
    color: Colors.text,
  },
  nilaiChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  nilaiText: {
    fontSize: 12,
    fontWeight: '800',
  },
});
