import { useMemo, useState } from 'react';
import { Alert, Button, Stack, TextField } from '@mui/material';

export type RegisterValues = {
  name: string;
  email: string;
  password: string;
};

type Props = {
  onSubmit: (values: RegisterValues) => void | Promise<void>;
  loading?: boolean;
  error?: string | null;
  defaults?: Partial<RegisterValues>;
  submitLabel?: string;
  footer?: React.ReactNode;
};

export default function RegisterForm({
  onSubmit,
  loading = false,
  error = null,
  defaults = {},
  submitLabel = 'Create account',
  footer,
}: Props) {
  const [name, setName] = useState(defaults.name ?? '');
  const [email, setEmail] = useState(defaults.email ?? '');
  const [password, setPassword] = useState(defaults.password ?? '');
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
  });

  const errors = useMemo(() => {
    const e: Partial<Record<keyof RegisterValues, string>> = {};
    if (!name) e.name = 'Name is required';
    if (!email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'At least 6 characters';
    return e;
  }, [name, email, password]);

  const hasErrors = Object.keys(errors).length > 0;

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (hasErrors) return;
    await onSubmit({ name, email, password });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
          error={touched.name && !!errors.name}
          helperText={touched.name ? errors.name : ' '}
          required
          disabled={loading}
        />

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={touched.email && !!errors.email}
          helperText={touched.email ? errors.email : ' '}
          required
          disabled={loading}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={touched.password && !!errors.password}
          helperText={touched.password ? errors.password : ' '}
          required
          disabled={loading}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loading || hasErrors}
        >
          {submitLabel}
        </Button>

        {footer}
      </Stack>
    </form>
  );
}
