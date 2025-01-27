import React, { useState } from 'react';
import { Box, TextField, Button, Grid, Menu, MenuItem, IconButton } from '@mui/material';
import { FilterList } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

interface FilterBarProps {
  onFilter: (filters: { name?: string; startPlace?: string; maxPrice?: number }) => void;
}

function FilterBar({ onFilter }: FilterBarProps) {
  const { t } = useTranslation();
  const [filters, setFilters] = useState({
    name: '',
    startPlace: '',
    maxPrice: '',
  });

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilter = () => {
    onFilter({
      name: filters.name || undefined,
      startPlace: filters.startPlace || undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
    });
    handleMenuClose();
  };

  return (
    <Box>
      <IconButton
        color="primary"
        onClick={handleMenuOpen}
        aria-controls={isMenuOpen ? 'filter-menu' : undefined}
        aria-haspopup="true"
        style={{ marginLeft: '50%', color: 'white' }}
      >
        <FilterList />
      </IconButton>
      <Menu id="filter-menu" anchorEl={anchorEl} open={isMenuOpen} onClose={handleMenuClose} keepMounted>
        <MenuItem disableRipple>
          <Grid container spacing={2} style={{ padding: '10px' }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={t('tourName')}
                name="name"
                value={filters.name}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={t('from')}
                name="startPlace"
                value={filters.startPlace}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={t('maxPrice')}
                name="maxPrice"
                type="number"
                value={filters.maxPrice}
                onChange={handleInputChange}
              />
            </Grid>
          </Grid>
        </MenuItem>
        <MenuItem disableRipple>
          <Box textAlign="center" width="100%">
            <Button variant="contained" color="primary" onClick={handleFilter}>
              {t('applyFilter')}
            </Button>
          </Box>
        </MenuItem>
      </Menu>
    </Box>
  );
}

export default FilterBar;
