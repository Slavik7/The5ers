import { Box, Paper, Typography, Alert } from '@mui/material';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { registerThunk } from '../../store/authSlice';
import RegisterForm from '../../components/auth/RegisterForm';

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const status = useAppSelector((s) => s.auth.status);
  const [err, setErr] = useState<string | null>(null);

  return (
    <Box maxWidth={420} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2}>
          Create account
        </Typography>
        {err && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {err}
          </Alert>
        )}
        <RegisterForm
          onSubmit={async (v) => {
            setErr(null);
            try {
              await dispatch(registerThunk(v)).unwrap();
              nav('/portfolio');
            } catch (e: any) {
              setErr(e.message ?? 'Registration failed');
            }
          }}
          loading={status === 'loading'}
        />
        <Typography variant="body2" sx={{ mt: 2 }}>
          Have an account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}
