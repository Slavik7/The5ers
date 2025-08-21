import { Box, Paper, Typography, Alert } from '@mui/material';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginThunk } from '../../store/authSlice';
import LoginForm from '../../components/auth/LoginForm';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const status = useAppSelector((s) => s.auth.status);
  const [err, setErr] = useState<string | null>(null);

  return (
    <Box maxWidth={420} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={2}>
          Login
        </Typography>
        {err && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {err}
          </Alert>
        )}
        <LoginForm
          onSubmit={async (v) => {
            setErr(null);
            try {
              await dispatch(loginThunk(v)).unwrap();
              nav('/portfolio');
            } catch (e: any) {
              setErr(e.message ?? 'Login failed');
            }
          }}
          loading={status === 'loading'}
        />
        <Typography variant="body2" sx={{ mt: 2 }}>
          No account? <Link to="/register">Register</Link>
        </Typography>
      </Paper>
    </Box>
  );
}
