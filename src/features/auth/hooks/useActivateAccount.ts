import { useState } from 'react';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { authService } from '../services/auth.service';

export function useActivateAccount(initialToken = '') {
  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!token.trim()) {
      setError('Ingresa el token de activación recibido en tu correo.');
      return;
    }
    if (password.length < 8) {
      setError('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const res = await authService.activate({ token: token.trim(), password });
      setSuccessMsg(res.message || 'Cuenta activada exitosamente. Ya puedes iniciar sesión.');
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible activar la cuenta. Verifica tu token.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    token,
    setToken,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    isSubmitting,
    error,
    successMsg,
    handleSubmit,
  };
}
