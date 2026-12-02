import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import { spacing } from '@/theme';

interface AttendanceRemarkSheetProps {
  visible: boolean;
  studentName: string;
  initialRemark: string;
  onClose: () => void;
  onSave: (remark: string) => void;
}

export const AttendanceRemarkSheet: React.FC<AttendanceRemarkSheetProps> = ({
  visible,
  studentName,
  initialRemark,
  onClose,
  onSave,
}) => {
  const [text, setText] = useState(initialRemark);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Observación de asistencia"
      subtitle={studentName}
    >
      <Input
        label="Nota o novedad"
        value={text}
        onChangeText={setText}
        multiline
        numberOfLines={3}
        placeholder="Ej: Llegó 10 minutos tarde, soporte médico presentado..."
      />

      <View style={styles.actions}>
        <Button variant="secondary" style={styles.flex} onPress={onClose}>
          Cancelar
        </Button>
        <Button
          style={styles.flex}
          onPress={() => {
            onSave(text);
            onClose();
          }}
        >
          Aplicar nota
        </Button>
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flex: {
    flex: 1,
  },
});
