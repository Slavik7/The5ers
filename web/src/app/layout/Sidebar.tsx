import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Typography,
} from '@mui/material';
import PieChartIcon from '@mui/icons-material/PieChart';
import SearchIcon from '@mui/icons-material/Search';
import { NavLink, useNavigate } from 'react-router-dom';
import { alpha } from '@mui/material/styles';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/authSlice';
import { clearHoldings } from '../../store/holdingSlice';
import { useConfirm } from '../../ui/ConfirmProvider';
import { enqueueToast } from '../../store/toastSlice';
export const SIDEBAR_WIDTH = 240;

const navItems = [
  { to: '/portfolio', label: 'your stocks', icon: <PieChartIcon /> },
  { to: '/stocks-search', label: 'search stocks', icon: <SearchIcon /> },
];

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const nav = useNavigate();
  const confirm = useConfirm();
  const onLogout = async () => {
    const ok = await confirm({
      title: 'Log out?',
      description: 'You will be returned to the login screen.',
      confirmText: 'Log out',
      color: 'error',
    });
    if (!ok) return;
    dispatch(logout());
    dispatch(enqueueToast({ message: 'Logged out', severity: 'info' }));
    nav('/login');
  };
  return (
    <Drawer
      variant="permanent"
      sx={{
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          p: 2,
          // subtle purple tint that matches the theme
          backgroundColor: (t) => alpha(t.palette.primary.main, 0.06),
          backgroundImage: 'none',
          borderRight: (t) =>
            `1px solid ${alpha(t.palette.primary.main, 0.12)}`,
        },
      }}
    >
      <Box display="flex" flexDirection="column" minHeight="100%">
        {/* Header */}
        <Box mb={1}>
          <Typography variant="h6" fontWeight={700}>
            The5ers Stocks
          </Typography>
          <Typography variant="caption" color="text.secondary">
            manage your portfolio
          </Typography>
        </Box>

        <Divider sx={{ my: 1.5 }} />

        {/* NAV */}
        <List
          subheader={
            <ListSubheader
              component="div"
              sx={{
                bgcolor: 'transparent',
                px: 0,
                color: 'text.secondary',
                fontWeight: 600,
              }}
            ></ListSubheader>
          }
          sx={{ px: 0, display: 'flex', flexDirection: 'column', gap: 1 }}
        >
          {user &&
            navItems.map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                // highlight the active route
                sx={(t) => ({
                  borderRadius: 1.25,
                  border: `1px solid ${alpha(t.palette.primary.main, 0.12)}`,
                  mx: 1,
                  '&.active': {
                    backgroundColor: alpha(t.palette.primary.main, 0.1),
                  },
                })}
              >
                <ListItemIcon sx={{ minWidth: 36, color: 'primary.main' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  slotProps={{
                    primary: {
                      sx: { textTransform: 'capitalize', fontWeight: 600 },
                    },
                  }}
                  primary={item.label}
                />
              </ListItemButton>
            ))}
        </List>

        {/* Spacer */}
        <Box flex={1} />

        <Divider sx={{ my: 2 }} />

        {/* Bottom actions */}
        {!user ? (
          <Box display="flex" flexDirection="column" gap={1}>
            <Button
              fullWidth
              variant="contained"
              to="/login"
              component={NavLink}
            >
              Login
            </Button>
            <Button
              fullWidth
              variant="outlined"
              to="/register"
              component={NavLink}
            >
              Register
            </Button>
          </Box>
        ) : (
          <Box display="flex" flexDirection="column" gap={1}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                onLogout();
              }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
