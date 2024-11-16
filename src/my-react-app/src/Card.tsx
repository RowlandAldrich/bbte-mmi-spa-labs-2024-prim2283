import React from 'react';
import { Card as MUICard, CardMedia } from '@mui/material';

interface CardProps {
  imageURL: string;
  isFlipped: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = ({ imageURL, isFlipped, onClick }) => {
  return (
    <MUICard onClick={onClick} sx={{ width: 100, height: 140, cursor: 'pointer' }}>
      {isFlipped ? (
        <CardMedia component="img" image={imageURL} alt="card image" />
      ) : (
        <div style={{ width: '100%', height: '100%', backgroundColor: '#ccc' }} />
      )}
    </MUICard>
  );
};

export default Card;
