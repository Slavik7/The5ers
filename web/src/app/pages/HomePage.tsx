import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <Box maxWidth={640} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" mb={1}>
          Welcome to The5ers Stocks
        </Typography>
        <Stack direction="row" spacing={2} mt={2}>
          <Button component={Link} to="/login">
            Login
          </Button>
          <Button component={Link} to="/register" variant="soft">
            Register
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
