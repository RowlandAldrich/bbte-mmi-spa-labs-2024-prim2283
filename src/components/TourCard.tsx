import React from 'react';
import { Card, CardActionArea, CardContent, Typography } from '@mui/material';
import './TourCard.css';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  return (
    <Card className="tour-card">
      <CardActionArea onClick={onClick} data-id={id}>
        <CardContent>
          <Typography variant="h6" component="div">
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>{t('price')}:</strong> {price} RON
          </Typography>
          {detailed && (
            <>
              <Typography variant="body2" color="text.secondary">
                <strong>{t('from')}:</strong> {startPlace} <br />
                <strong>{t('to')}:</strong> {endPlace} <br />
                <strong>{t('startTime')}:</strong> {startTime}
              </Typography>
            </>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default TourCard;
