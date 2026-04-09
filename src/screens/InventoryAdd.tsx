import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

type Props = {
  surveyId: number;
  onClose: () => void;
  onSave: (item: {name: string; qty: number; uom: number; code: string}) => void;
};

export default function InventoryAddScreen({surveyId, onClose, onSave}: Props) {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [qty, setQty] = useState(0);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      qty,
      uom: 0,
      code: code.trim(),
    });
    onClose();
  };

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.sheet}>

        <View style={styles.handle} />

        <Text style={styles.sheetTitle}>Барааны мэдээлэл</Text>

        <Text style={styles.label}>Бар кодоор хайх</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            value={code}
            onChangeText={setCode}
            placeholder="4659835"
            placeholderTextColor="#C4CAD8"
            keyboardType="numeric"
          />
        </View>

        <Text style={styles.label}>Барааны нэр</Text>
        <View style={styles.inputWrapperFilled}>
          <TextInput
            style={styles.inputFilled}
            value={name}
            onChangeText={setName}
            placeholder="Барааны нэр"
            placeholderTextColor="#C4CAD8"
          />
        </View>

        <Text style={styles.label}>Тоолсон тоо</Text>
        <View style={styles.counterRow}>
          <TouchableOpacity
            style={styles.counterBtn}
            onPress={() => setQty(prev => Math.max(0, prev - 1))}>
            <MaterialIcons name="remove" size={24} color="#6E97F2" />
          </TouchableOpacity>

          <TextInput
            style={styles.counterValue}
            value={String(qty)}
            onChangeText={text => {
              const num = parseInt(text, 10);
              setQty(isNaN(num) ? 0 : Math.max(0, num));
            }}
            keyboardType="numeric"
            textAlign="center"
            selectTextOnFocus
          />

          <TouchableOpacity
            style={styles.counterBtn}
            onPress={() => setQty(prev => prev + 1)}>
            <MaterialIcons name="add" size={24} color="#6E97F2" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>ХАДГАЛАХ</Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 36,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E3EC',
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111B37',
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    color: '#A4ABBF',
    marginBottom: 8,
  },
  inputWrapper: {
    backgroundColor: '#F5F6FA',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  input: {
    fontSize: 15,
    color: '#111B37',
    padding: 0,
  },
  inputWrapperFilled: {
    backgroundColor: '#F5F6FA',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  inputFilled: {
    fontSize: 15,
    color: '#111B37',
    padding: 0,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    marginBottom: 180,
    gap: 32,
  },
  counterBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#6E97F2',
    minWidth: 60,
    textAlign: 'center',
    padding: 0,
  },
  saveBtn: {
    backgroundColor: '#6E97F2',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
});