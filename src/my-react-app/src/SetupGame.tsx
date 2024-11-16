import React from 'react';
import { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

interface SetupGameProps {
  onStart: (rows: number, cols: number) => void;
}

const SetupGame: React.FC<SetupGameProps> = ({ onStart }) => {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);

  return (
    <Box display="flex" flexDirection="column" gap={2} alignItems="center">
      <TextField label="Sorok száma" type="number" value={rows} onChange={(e) => setRows(Number(e.target.value))} />
      <TextField label="Oszlopok száma" type="number" value={cols} onChange={(e) => setCols(Number(e.target.value))} />
      <Button variant="contained" onClick={() => onStart(rows, cols)}>
        Játék indítása
      </Button>
    </Box>
  );
};

export default SetupGame;
