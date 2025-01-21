import React, { useState, useCallback } from 'react';
import { AppBar, Toolbar, Typography, InputBase, Button, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { styled } from '@mui/system';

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
  const location = useLocation();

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

  return (
    <AppBar position="static" sx={{ backgroundColor: '#4c6691', marginBottom: '30px' }}>
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          style={{ textDecoration: 'none', color: 'inherit', marginRight: '16px' }}
        >
          Tours App
        </Typography>
        <Button color="inherit" component={Link} to="/" style={{ marginRight: '16px' }}>
          Homepage
        </Button>
        <Button color="inherit" component={Link} to="/tours/new" style={{ marginRight: '16px' }}>
          Add Tour
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        {location.pathname === '/' && (
          <Search>
            <InputBase
              placeholder="Search tours..."
              value={searchQuery}
              onChange={handleSearchChange}
              style={{ width: 200 }}
            />
          </Search>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
