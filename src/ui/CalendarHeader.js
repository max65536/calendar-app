import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const CalendarHeader = ({ currentMonth, onPrev, onNext, onToday }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPrev} style={styles.btn}>
        <Text style={styles.btnText}>上月</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{currentMonth.format('YYYY年M月')}</Text>
      <TouchableOpacity onPress={onNext} style={styles.btn}>
        <Text style={styles.btnText}>下月</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onToday} style={styles.today}>
        <Text style={styles.todayText}>今天</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  btn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
  },
  btnText: {
    color: '#111827',
    fontSize: 14,
  },
  today: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  todayText: {
    color: '#2563eb',
    fontWeight: '600',
  },
});

