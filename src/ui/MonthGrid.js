import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import dayjs from 'dayjs';
import { solarToLunar } from '../utils/lunar';

const WEEK_LABELS = ['一', '二', '三', '四', '五', '六', '日'];

export const MonthGrid = ({ currentMonth, selectedDate, onSelectDate, onLongPressDate, hasEvent }) => {
  const days = useMemo(() => buildMonthDays(currentMonth), [currentMonth]);

  return (
    <View style={styles.container}>
      <View style={styles.weekHeaderRow}>
        {WEEK_LABELS.map((w) => (
          <View key={w} style={styles.weekHeaderCell}>
            <Text style={styles.weekHeaderText}>{w}</Text>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {days.map((d) => (
          <DayCell
            key={d.toString()}
            date={d}
            isCurrentMonth={d.month() === currentMonth.month()}
            isToday={d.isSame(dayjs(), 'day')}
            isSelected={d.isSame(selectedDate, 'day')}
            isWeekend={[5,6].includes((d.day()+6)%7)}
            hasEvent={hasEvent ? hasEvent(d.toDate()) : false}
            onPress={() => onSelectDate(d.toDate())}
            onLongPress={() => onLongPressDate && onLongPressDate(d.toDate())}
          />
        ))}
      </View>
    </View>
  );
};

const DayCell = ({ date, isCurrentMonth, isToday, isSelected, isWeekend, hasEvent, onPress, onLongPress }) => {
  const lunar = useMemo(() => solarToLunar(date.toDate()), [date]);
  const lunarLabel = pickSubLabel(lunar);
  const topLabel = date.date();
  const firstOfLunarMonth = lunar?.lunarDay === 1;
  const lunarTop = firstOfLunarMonth ? lunar?.lunarMonthChinese : lunarLabel;

  return (
    <TouchableOpacity style={[styles.cell, !isCurrentMonth && styles.dimCell]} onPress={onPress} onLongPress={onLongPress} delayLongPress={250}>
      <View style={styles.cellInner}>
        <Text style={[styles.gregorian, isWeekend && styles.weekend, isToday && styles.today, isSelected && styles.selectedText]}>
          {topLabel}
        </Text>
        <Text style={[styles.lunar, isSelected && styles.selectedText]} numberOfLines={1}>
          {lunarTop || ' '}
        </Text>
        {hasEvent ? <View style={styles.dot} /> : null}
      </View>
      {isSelected && <View style={styles.selectedOverlay} />}
    </TouchableOpacity>
  );
};

function buildMonthDays(month) {
  const startOfMonth = month.startOf('month');
  const endOfMonth = month.endOf('month');
  // Monday-first index: 0..6
  const startWeekday = (startOfMonth.day() + 6) % 7;
  const days = [];
  const firstCellDate = startOfMonth.subtract(startWeekday, 'day');
  for (let i = 0; i < 42; i += 1) {
    days.push(firstCellDate.add(i, 'day'));
  }
  return days;
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  weekHeaderRow: {
    flexDirection: 'row',
    marginTop: 4,
    marginBottom: 6,
  },
  weekHeaderCell: {
    width: `${100 / 7}%`,
    alignItems: 'center',
  },
  weekHeaderText: {
    color: '#6b7280',
    fontSize: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    position: 'relative',
    width: `${100 / 7}%`,
    height: 52,
    paddingVertical: 6,
    paddingHorizontal: 6,
  },
  dimCell: {
    opacity: 0.4,
  },
  cellInner: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 6,
    justifyContent: 'space-between',
  },
  gregorian: {
    fontSize: 14,
    color: '#111827',
  },
  weekend: {
    color: '#b45309',
  },
  lunar: {
    fontSize: 10,
    color: '#6b7280',
  },
  dot: {
    position: 'absolute',
    bottom: 4,
    right: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
  },
  today: {
    color: '#2563eb',
    fontWeight: '700',
  },
  selectedOverlay: {
    position: 'absolute',
    inset: 4,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2563eb',
  },
  selectedText: {
    color: '#111827',
  },
});

export default MonthGrid;

function pickSubLabel(lunar) {
  if (!lunar) return '';
  // Prefer 节气 / 公历节日 / 农历节日 label
  const term = lunar.term && lunar.term.trim();
  const fest = lunar.festival && lunar.festival.trim();
  const lunarDay = lunar.lunarDayChinese;
  if (term) return term;
  if (fest) return fest;
  return lunarDay || '';
}
