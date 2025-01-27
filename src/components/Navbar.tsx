import React, { useState, useEffect, useCallback } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Button,
  Box,
  Select,
  MenuItem,
  SelectChangeEvent,
  ListItemIcon,
  Badge,
  IconButton,
  Menu,
  MenuItem as MuiMenuItem,
  ListItemText,
  Divider,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Link, useLocation } from 'react-router-dom';
import { styled } from '@mui/system';
import Flag from 'react-world-flags';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { hasRole } from '../util/utilFunctions';
import { useTheme } from '../context/ThemeContext';
import { useUnreadNotifications, useMarkNotificationsAsRead } from '../hooks/useNotifications';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: '#f3f3f3',
  marginLeft: theme.spacing(2),
  padding: '0 10px',
  width: 'auto',
}));

function Navbar({ onSearch = () => {} }: { onSearch?: (query: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('en');
  const { theme, setTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const { data: notifications } = useUnreadNotifications(user?.id || 0);
  const markAsReadMutation = useMarkNotificationsAsRead();

  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(menuAnchor);

  const queryClient = useQueryClient();

  const handleMarkAsRead = () => {
    if (notifications?.length) {
      markAsReadMutation.mutate(
        notifications.map((n) => n.id),
        {
          onSuccess: () => {
            queryClient.invalidateQueries({
              queryKey: ['notifications', 'unread', user?.id],
            });
          },
        },
      );
    }
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setSearchQuery(value);

      if (onSearch && location.pathname === '/') {
        onSearch(value);
      }
    },
    [onSearch, location.pathname],
  );

  const handleLanguageChange = (event: SelectChangeEvent<string>) => {
    const selectedLanguage = event.target.value;
    setLanguage(selectedLanguage);
    i18n.changeLanguage(selectedLanguage);
    localStorage.setItem('locale', selectedLanguage);
  };

  const handleThemeChange = (event: SelectChangeEvent<string>) => {
    const selectedTheme = event.target.value;
    setTheme(selectedTheme);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('locale') || 'en';
    setLanguage(savedLanguage);
    i18n.changeLanguage(savedLanguage);
  }, [i18n]);

  return (
    <AppBar position="static" sx={{ backgroundColor: '#4c6691', marginBottom: '30px' }}>
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          style={{ textDecoration: 'none', color: 'inherit', marginRight: '16px' }}
        >
          {isAuthenticated ? `${user?.username}` : t('guest')}
        </Typography>
        <Button color="inherit" component={Link} to="/" style={{ marginRight: '16px' }}>
          {t('homepage')}
        </Button>
        {isAuthenticated && hasRole(user, 'ADMIN') && (
          <Button color="inherit" component={Link} to="/tours/new" style={{ marginRight: '16px' }}>
            {t('addTour')}
          </Button>
        )}
        <Box sx={{ flexGrow: 1 }} />
        {location.pathname === '/' && (
          <Search>
            <InputBase
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={handleSearchChange}
              style={{ width: 200 }}
            />
          </Search>
        )}
        <Select
          value={language}
          onChange={handleLanguageChange}
          style={{ color: 'white', marginLeft: '12px', marginRight: '16px', minWidth: '150px' }}
        >
          <MenuItem value="en">
            <ListItemIcon>
              <Flag code="GB" style={{ width: 24, height: 16 }} />
            </ListItemIcon>
            English
          </MenuItem>
          <MenuItem value="hu">
            <ListItemIcon>
              <Flag code="HU" style={{ width: 24, height: 16 }} />
            </ListItemIcon>
            Magyar
          </MenuItem>
          <MenuItem value="ro">
            <ListItemIcon>
              <Flag code="RO" style={{ width: 24, height: 16 }} />
            </ListItemIcon>
            Română
          </MenuItem>
        </Select>
        <Select
          value={theme}
          onChange={handleThemeChange}
          style={{ color: 'white', marginLeft: '12px', minWidth: '150px' }}
        >
          <MenuItem value="light">Light</MenuItem>
          <MenuItem value="dark">Dark</MenuItem>
          <MenuItem value="blue">Blue</MenuItem>
        </Select>
        {isAuthenticated && (
          <>
            <IconButton color="inherit" onClick={handleMenuOpen} style={{ marginLeft: '12px' }}>
              <Badge badgeContent={notifications?.length || 0} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={isMenuOpen}
              onClose={handleMenuClose}
              PaperProps={{
                style: {
                  width: 'auto',
                  maxWidth: 400,
                  overflow: 'hidden',
                },
              }}
            >
              {notifications && notifications.length > 0 ? (
                notifications.map((n) => (
                  <MuiMenuItem key={n.id}>
                    <ListItemText
                      primary={
                        <Typography
                          noWrap
                          sx={{
                            textOverflow: 'ellipsis',
                            overflow: 'hidden',
                            maxWidth: '100%',
                          }}
                        >
                          {n.message}
                        </Typography>
                      }
                      secondary={new Date(n.createdAt).toLocaleString()}
                    />
                  </MuiMenuItem>
                ))
              ) : (
                <MuiMenuItem>
                  <Typography variant="body2">{t('noNotifications')}</Typography>
                </MuiMenuItem>
              )}
              <Divider />
              <MuiMenuItem onClick={handleMarkAsRead}>
                <Typography variant="body2" color="primary">
                  {t('markAllAsRead')}
                </Typography>
              </MuiMenuItem>
            </Menu>
          </>
        )}
        {isAuthenticated ? (
          <Button color="inherit" onClick={logout} style={{ marginLeft: '10px' }}>
            {t('logout')}
          </Button>
        ) : (
          <Button color="inherit" component={Link} to="/login">
            {t('login')}
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
