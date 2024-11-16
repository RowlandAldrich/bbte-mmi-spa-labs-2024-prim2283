import React, { useState, useEffect } from 'react';
import { Button, Box, Typography, Grid2 } from '@mui/material';
import Card from './Card';

interface GameBoardProps {
  rows: number;
  cols: number;
  onReset: () => void;
}

function GameBoard({ rows, cols, onReset }: GameBoardProps) {
  const [cards, setCards] = useState<{ id: number; url: string; isFlipped: boolean }[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [tries, setTries] = useState(0);

  function shuffleArray(array: { id: number; url: string; isFlipped: boolean }[]) {
    return array.sort(() => Math.random() - 0.5);
  }

  useEffect(() => {
    const totalCards = rows * cols;
    const ids = Array.from({ length: totalCards / 2 }, () => Math.floor(Math.random() * 100));
    const cardSet = ids.flatMap((id) => [
      { id, url: `https://picsum.photos/id/${id}/100/140`, isFlipped: false },
      { id, url: `https://picsum.photos/id/${id}/100/140`, isFlipped: false },
    ]);

    setCards(shuffleArray(cardSet));
  }, [rows, cols]);

  function checkMatch(firstIndex: number, secondIndex: number) {
    if (cards[firstIndex].id === cards[secondIndex].id) {
      setMatchedPairs((prev) => prev + 1);
      setFlippedCards([]);
    } else {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card, idx) => (idx === firstIndex || idx === secondIndex ? { ...card, isFlipped: false } : card)),
        );
        setFlippedCards([]);
      }, 1000);
    }
  }

  const handleCardClick = (index: number) => {
    if (flippedCards.length === 2 || cards[index].isFlipped) {
      return;
    }

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    setFlippedCards((prev) => [...prev, index]);

    if (flippedCards.length === 1) {
      setTries((prev) => prev + 1);
      checkMatch(index, flippedCards[0]);
    }
  };

  return (
    <Box textAlign="center">
      <Grid2 container spacing={2} justifyContent="center">
        {cards.map((card, index) => (
          <Grid2 key={card.id}>
            <Card imageURL={card.url} isFlipped={card.isFlipped} onClick={() => handleCardClick(index)} />
          </Grid2>
        ))}
      </Grid2>
      <Typography variant="h6">Talált párok: {matchedPairs}</Typography>
      <Typography variant="h6">Lépések száma: {tries}</Typography>
      <Button variant="contained" onClick={onReset} sx={{ marginTop: 2 }}>
        Új játék
      </Button>
    </Box>
  );
}

export default GameBoard;
