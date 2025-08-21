import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useAppSelector } from '../../store/hooks';

function AuthSplash() {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      height="60vh"
    >
      <CircularProgress />
    </Box>
  );
}

export default function RequireAuth() {
  const { token, user, bootstrapped, status } = useAppSelector((s) => s.auth);
  const location = useLocation();

  // No token at all → go to login
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // We have a token but auth bootstrap (meThunk) hasn’t finished → show splash
  if (!bootstrapped || status === 'loading') {
    return <AuthSplash />;
  }

  // Bootstrapped and still no user → token invalid/expired
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Auth OK → render the protected branch
  return <Outlet />;
}
