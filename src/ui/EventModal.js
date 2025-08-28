import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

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
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 2,
    color: '#6b7280',
  },
  input: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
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
    borderRadius: 8,
    marginLeft: 8,
  },
  cancel: {
    backgroundColor: '#f3f4f6',
  },
  save: {
    backgroundColor: '#dbeafe',
  },
  disabled: {
    opacity: 0.6,
  },
  btnText: {
    color: '#111827',
  },
  saveText: {
    color: '#1d4ed8',
    fontWeight: '700',
  },
});

