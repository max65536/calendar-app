import React, { useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, PanResponder, FlatList, TouchableOpacity } from 'react-native';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { CalendarHeader } from '../ui/CalendarHeader';
import { MonthGrid } from '../ui/MonthGrid';
import { solarToLunar, formatGanzhi, formatGanzhiHour } from '../utils/lunar';
import { EventModal } from '../ui/EventModal';
import { Card } from '../ui/components/Card';
import { Badge } from '../ui/components/Badge';
import { theme } from '../ui/theme';

export const CalendarScreen = () => {
  dayjs.locale('zh-cn');
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [events, setEvents] = useState({}); // key: YYYY-MM-DD -> [{ id, title }]
  const [editingDate, setEditingDate] = useState(null);

  const lunar = useMemo(() => solarToLunar(selectedDate.toDate()), [selectedDate]);

  const onPrev = () => setCurrentMonth((m) => m.subtract(1, 'month'));
  const onNext = () => setCurrentMonth((m) => m.add(1, 'month'));
  const onToday = () => {
    const now = dayjs();
    setCurrentMonth(now);
    setSelectedDate(now);
  };

  const dateKey = (d) => dayjs(d).format('YYYY-MM-DD');
  const hasEvent = (d) => !!events[dateKey(d)]?.length;
  const onLongPressDate = (d) => setEditingDate(dayjs(d));
  const onSaveEvent = (title) => {
    if (!editingDate) return;
    const key = dateKey(editingDate);
    setEvents((prev) => {
      const list = prev[key] ? [...prev[key]] : [];
      const id = `${key}-${Date.now()}`;
      list.push({ id, title });
      return { ...prev, [key]: list };
    });
    setEditingDate(null);
  };
  const onDeleteEvent = (id) => {
    const key = dateKey(selectedDate);
    setEvents((prev) => ({
      ...prev,
      [key]: (prev[key] || []).filter((e) => e.id !== id),
    }));
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 20 && Math.abs(g.dy) < 20,
      onPanResponderRelease: (_, g) => {
        if (g.dx < -40) onNext();
        else if (g.dx > 40) onPrev();
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <CalendarHeader
        currentMonth={currentMonth}
        onPrev={onPrev}
        onNext={onNext}
        onToday={onToday}
      />

      <View {...panResponder.panHandlers}>
        <MonthGrid
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          onSelectDate={(d) => setSelectedDate(dayjs(d))}
          onLongPressDate={onLongPressDate}
          hasEvent={hasEvent}
        />
      </View>

      <Card style={styles.detailCard}>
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
        <Text style={styles.detailRow}>
          <Text style={styles.label}>干支时：</Text>
          {lunar ? formatGanzhiHour(selectedDate.toDate(), lunar.gzDay) : '安装 solarlunar 后显示'}
        </Text>
        {lunar?.zodiac ? (
          <Text style={styles.detailRow}>
            <Text style={styles.label}>生肖：</Text>
            {lunar.zodiac}
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
          {lunar?.term ? <Badge>{lunar.term}</Badge> : null}
          {lunar?.festival ? <Badge>{lunar.festival}</Badge> : null}
        </View>

        <Text style={[styles.detailTitle, { marginTop: 12 }]}>事件</Text>
        <EventList
          items={events[dateKey(selectedDate)] || []}
          onDelete={onDeleteEvent}
        />
      </Card>

      <EventModal
        visible={!!editingDate}
        date={editingDate?.toDate?.()}
        onCancel={() => setEditingDate(null)}
        onSave={onSaveEvent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  detailCard: {
    marginHorizontal: 12,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.fg,
    marginBottom: 6,
  },
  detailRow: {
    fontSize: 14,
    color: theme.colors.fg,
    marginTop: 2,
  },
  label: {
    color: theme.colors.muted,
  },
  eventItem: {
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventText: {
    color: theme.colors.fg,
    fontSize: 14,
  },
  eventDel: {
    color: theme.colors.destructive,
    fontSize: 12,
    fontWeight: '700',
  },
});

const EventList = ({ items, onDelete }) => {
  if (!items.length) {
    return <Text style={{ color: '#9ca3af', marginTop: 4 }}>长按日期可添加事件</Text>;
  }
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.eventItem}>
          <Text style={styles.eventText}>• {item.title}</Text>
          <TouchableOpacity onPress={() => onDelete(item.id)}>
            <Text style={styles.eventDel}>删除</Text>
          </TouchableOpacity>
        </View>
      )}
      style={{ marginTop: 4 }}
    />
  );
};
