import React from 'react';
import { Card, CardActionArea, CardContent, Typography } from '@mui/material';
import './TourCard.css';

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
    <Card className="tour-card">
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
