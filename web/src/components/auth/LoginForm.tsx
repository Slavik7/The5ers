import { useMemo, useState } from 'react';
import { Alert, Button, Stack, TextField } from '@mui/material';

export type LoginValues = {
  email: string;
  password: string;
};

type Props = {
  onSubmit: (values: LoginValues) => void | Promise<void>;
  loading?: boolean;
  error?: string | null;
  defaults?: Partial<LoginValues>;
  submitLabel?: string;
  footer?: React.ReactNode;
};

export default function LoginForm({
  onSubmit,
  loading = false,
  error = null,
  defaults = {},
  submitLabel = 'Login',
  footer,
}: Props) {
  const [email, setEmail] = useState(defaults.email ?? '');
  const [password, setPassword] = useState(defaults.password ?? '');
  const [touched, setTouched] = useState({ email: false, password: false });

  const errors = useMemo(() => {
    const e: Partial<Record<keyof LoginValues, string>> = {};
    if (!email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    return e;
  }, [email, password]);

  const hasErrors = Object.keys(errors).length > 0;

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setTouched({ email: true, password: true });
    if (hasErrors) return;
    await onSubmit({ email, password });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}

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
