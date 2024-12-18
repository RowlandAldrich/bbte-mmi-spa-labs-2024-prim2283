import React from 'react';
import { Card, CardActionArea, CardContent, Typography } from '@mui/material';

interface TourCardProps {
  id: number;
  name: string;
  startPlace?: string;
  endPlace?: string;
  startTime?: string;
  price: number;
  detailed?: boolean;
  onClick: () => void;
}

function TourCard({
  id,
  name,
  startPlace = '',
  endPlace = '',
  startTime = '',
  price,
  detailed = false,
  onClick,
}: TourCardProps) {
  return (
    <Card
      sx={{
        margin: '8px 0',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        transition: '0.3s ease',
        '&:hover': {
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        },
      }}
    >
      <CardActionArea onClick={onClick} data-id={id}>
        <CardContent>
          <Typography variant="h6" component="div">
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>Price:</strong> {price} RON
          </Typography>
          {detailed && (
            <>
              <Typography variant="body2" color="text.secondary">
                <strong>From:</strong> {startPlace} <br />
                <strong>To:</strong> {endPlace} <br />
                <strong>Start Time:</strong> {startTime}
              </Typography>
            </>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default TourCard;
