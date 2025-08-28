import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from './theme';

export const EventModal = ({ visible, date, onCancel, onSave }) => {
  const [title, setTitle] = useState('');
  useEffect(() => {
    if (visible) setTitle('');
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>添加事件</Text>
          <Text style={styles.subtitle}>
            {date ? `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日` : ''}
          </Text>
          <TextInput
            style={styles.input}
            placeholder="事件标题"
            value={title}
            onChangeText={setTitle}
            autoFocus
          />
          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={onCancel}>
              <Text style={styles.btnText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.save, !title.trim() && styles.disabled]}
              onPress={() => title.trim() && onSave(title.trim())}
              disabled={!title.trim()}
            >
              <Text style={[styles.btnText, styles.saveText]}>保存</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.fg,
  },
  subtitle: {
    marginTop: 2,
    color: theme.colors.muted,
  },
  input: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  row: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius,
    marginLeft: 8,
  },
  cancel: {
    backgroundColor: theme.colors.accent,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  save: {
    backgroundColor: theme.colors.primary,
  },
  disabled: {
    opacity: 0.6,
  },
  btnText: {
    color: theme.colors.fg,
  },
  saveText: {
    color: theme.colors.primaryFg,
    fontWeight: '700',
  },
});
