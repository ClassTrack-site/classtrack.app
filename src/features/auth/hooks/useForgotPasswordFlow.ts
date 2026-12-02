import { useState } from 'react';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { authService } from '../services/auth.service';

export function useForgotPasswordFlow() {
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleRequestCode = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setError('Ingresa tu correo electrónico institucional.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const res = await authService.forgotPassword(cleanEmail);
      setInfoMsg(res.message || 'Enviamos un código de 6 dígitos a tu correo (vigencia: 5 minutos).');
      setStep('reset');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo enviar el código de recuperación.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async () => {
    const cleanCode = code.trim();
    if (cleanCode.length < 6) {
      setError('Ingresa el código de 6 dígitos recibido.');
      return;
    }
    if (newPassword.length < 8) {
      setError('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const res = await authService.resetPassword({
        email: email.trim().toLowerCase(),
        code: cleanCode,
        newPassword,
      });
      setInfoMsg(res.message || 'Contraseña restablecida exitosamente.');
      setStep('done');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Código inválido o expirado.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    setStep,
    email,
    setEmail,
    code,
    setCode,
    newPassword,
    setNewPassword,
    isSubmitting,
    error,
    infoMsg,
    handleRequestCode,
    handleResetPassword,
  };
}
