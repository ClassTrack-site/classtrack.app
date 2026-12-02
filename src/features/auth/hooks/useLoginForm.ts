import { useState } from 'react';
import { getApiErrorMessage } from '@/shared/types/api.types';
import { useAuth } from '@/shared/hooks/useAuth';

export function useLoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError('Ingresa tu correo electrónico y contraseña.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await login({ email: cleanEmail, password });
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Credenciales inválidas. Verifica tus datos.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    isSubmitting,
    error,
    handleSubmit,
  };
}
