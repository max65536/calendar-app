import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { CalendarHeader } from '../ui/CalendarHeader';
import { MonthGrid } from '../ui/MonthGrid';
import { solarToLunar, formatGanzhi } from '../utils/lunar';

export const CalendarScreen = () => {
  dayjs.locale('zh-cn');
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const lunar = useMemo(() => solarToLunar(selectedDate.toDate()), [selectedDate]);

  const onPrev = () => setCurrentMonth((m) => m.subtract(1, 'month'));
  const onNext = () => setCurrentMonth((m) => m.add(1, 'month'));
  const onToday = () => {
    const now = dayjs();
    setCurrentMonth(now);
    setSelectedDate(now);
  };

  return (
    <View style={styles.container}>
      <CalendarHeader
        currentMonth={currentMonth}
        onPrev={onPrev}
        onNext={onNext}
        onToday={onToday}
      />

      <MonthGrid
        currentMonth={currentMonth}
        selectedDate={selectedDate}
        onSelectDate={(d) => setSelectedDate(dayjs(d))}
      />

      <View style={styles.detail}>
        <Text style={styles.detailTitle}>日期详情</Text>
        <Text style={styles.detailRow}>
          <Text style={styles.label}>阳历：</Text>
          {selectedDate.format('YYYY年M月D日 dddd')}
        </Text>
        <Text style={styles.detailRow}>
          <Text style={styles.label}>农历：</Text>
          {lunar?.lunarText || '安装 solarlunar 后显示'}
        </Text>
        <Text style={styles.detailRow}>
          <Text style={styles.label}>干支：</Text>
          {lunar ? formatGanzhi(lunar) : '安装 solarlunar 后显示'}
        </Text>
        {lunar?.zodiac ? (
          <Text style={styles.detailRow}>
            <Text style={styles.label}>生肖：</Text>
            {lunar.zodiac}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  detail: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#eee',
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  detailRow: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
  },
  label: {
    color: '#666',
  },
});
