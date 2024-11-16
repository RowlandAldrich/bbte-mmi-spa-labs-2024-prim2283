import React from 'react';
import { useState } from 'react';
import './App.css';
import SetupGame from './SetupGame';
import GameBoard from './GameBoard';

const App = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(4);

  const startGame = (newRows: number, newCols: number) => {
    setRows(newRows);
    setCols(newCols);
    setGameStarted(true);
  };

  return (
    <div>
      {gameStarted ? (
        <GameBoard rows={rows} cols={cols} onReset={() => setGameStarted(false)} />
      ) : (
        <SetupGame onStart={startGame} />
      )}
    </div>
  );
};

export default App;
