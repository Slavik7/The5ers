import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar, { SIDEBAR_WIDTH } from './Sidebar';

export default function AppLayout() {
  return (
    <Box display="flex">
      <Sidebar />
      <Box
        component="main"
        sx={{ flexGrow: 1, ml: `${SIDEBAR_WIDTH}px`, py: 2 }}
      >
        <Container maxWidth="lg" sx={{ mx: 'auto' }}>
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}
