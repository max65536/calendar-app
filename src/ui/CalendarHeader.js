import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { theme } from './theme';

export const CalendarHeader = ({ currentMonth, onPrev, onNext, onToday }) => {
  return (
    <Card style={styles.container}>
      <View style={styles.row}>
        <Button title="上月" variant="outline" size="sm" onPress={onPrev} />
        <Text style={styles.title}>{currentMonth.format('YYYY年M月')}</Text>
        <Button title="下月" variant="outline" size="sm" onPress={onNext} />
        <Button title="今天" variant="default" size="sm" onPress={onToday} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.fg,
  },
});
