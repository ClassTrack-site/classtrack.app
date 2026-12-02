import { useState } from 'react';
import { authService } from '@/features/auth';
import { getApiErrorMessage } from '@/shared/types/api.types';

export function useChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const reset = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setError(null);
    setSuccessMsg(null);
  };

  const handleSubmit = async () => {
    if (!currentPassword || !newPassword) {
      setError('Completa tu contraseña actual y la nueva.');
      return;
    }
    if (newPassword.length < 8) {
      setError('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('La confirmación no coincide con la nueva contraseña.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const res = await authService.changePassword({ currentPassword, newPassword });
      setSuccessMsg(res.message || 'Contraseña actualizada correctamente.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible actualizar la contraseña.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isSubmitting,
    error,
    successMsg,
    reset,
    handleSubmit,
  };
}
